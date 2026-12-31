import { writeFileSync } from "node:fs";

const response = await fetch("https://api.github.com/graphql", {
  method: "POST",
  headers: {
    Authorization: "Bearer " + process.env.GH_TOKEN,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    query: `query {
      user(login: "MatheusOtho") {
        repositories(first: 100, privacy: PUBLIC, isFork: false, orderBy: {field: PUSHED_AT, direction: DESC}) {
          nodes { languages(first: 20, orderBy: {field: SIZE, direction: DESC}) { edges { size node { name } } } }
        }
        contributionsCollection {
          contributionCalendar {
            totalContributions
            weeks { contributionDays { weekday contributionCount } }
          }
        }
      }
    }`,
  }),
});
if (!response.ok) throw Error("GitHub HTTP " + response.status);
const { data, errors } = await response.json();
if (errors) throw Error("GitHub did not return a complete calendar");
const { weeks, totalContributions } = data.user.contributionsCollection.contributionCalendar;
const counts = new Map();
for (const repo of data.user.repositories.nodes)
  for (const {size, node} of repo.languages.edges)
    counts.set(node.name, (counts.get(node.name) ?? 0) + size);
const languages = [...counts].sort((a,b) => b[1] - a[1]).slice(0, 3)
  .map(([name]) => name.replaceAll("&", "&amp;").replaceAll("<", "&lt;")).join(" · ");
const cells = [];
const route = [];
for (const [column, week] of weeks.entries()) {
  const days = [...week.contributionDays];
  if (column % 2) days.reverse();
  for (const { weekday, contributionCount: n } of days) {
    const x = 30 + 20 * column;
    const y = 132 + 20 * weekday;
    const color = n === 0 ? "#11221e" : n < 3 ? "#096646" : n < 6 ? "#00ae6a" : "#00ff88";
    cells.push(`<rect x="${x}" y="${y}" width="16" height="16" rx="4" fill="${color}"/>`);
    route.push([x + 8, y + 8].join(","));
  }
}
if (!route.length || !Number.isInteger(totalContributions)) throw Error("Invalid calendar");
writeFileSync("assets/activity.svg", `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1120 300" width="1120" height="300">
<style>path{animation:move 36s linear infinite}@keyframes move{to{stroke-dashoffset:-1100}}@media(prefers-reduced-motion:reduce){path{display:none}}</style>
<rect width="1120" height="300" rx="18" fill="#030706"/>
<g font-family="Arial,sans-serif">
<g fill="#72f9c2" font-size="21"><text x="30" y="40">LAST 12 MONTHS</text><text x="480" y="40">TOP LANGUAGES BY CODE SIZE</text></g>
<g fill="#f0f5f3" font-size="30"><text x="30" y="86">${totalContributions} contributions</text><text x="480" y="86">${languages}</text></g>
</g>
${cells.join("")}
<path d="M${route.join(" L")}" pathLength="1000" stroke="#00e5ff" stroke-linejoin="round" stroke-linecap="round" stroke-width="10" stroke-dasharray="24 1076" fill="none"/>
</svg>`);
