import ts from "typescript";
import { routes } from "./preview.mjs";
import fs from "node:fs";
const read = (p) => fs.readFileSync("public/" + p, "utf8");
const field = ts.transpileModule(fs.readFileSync("app/field.ts", "utf8"), {
  compilerOptions: {
    target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.ESNext,
  },
}).outputText;
const gpu = fs
  .readFileSync("scripts/webgl.js", "utf8")
  .replace(/^import .*$/m, "");
const js =
  read("art.js").replace("export function", "function") +
  "\n" +
  read("ui.js").split("\n").slice(1).join("\n");
const logo =
  "data:image/svg+xml;base64," + Buffer.from(read("mo.svg")).toString("base64");
fs.mkdirSync("reports", { recursive: true });
for (const [route, html] of routes) {
  const output = html
    .replaceAll("/mo.svg", logo)
    .replaceAll('src="/images/', 'src="../public/images/')
    .replaceAll('href="/resumes/', 'href="../public/resumes/')
    .replace(
      '<link rel="stylesheet" href="/style.css">',
      () => "<style>" + read("style.css") + "</style>",
    )
    .replace(
      '<script type="module" src="/ui.js"></script>',
      () =>
        '<script type="module">' + js + "\n" + field + "\n" + gpu + "</script>",
    )
    .replace(/href="\/(pt|en)"/g, 'href="$1.html"');
  fs.writeFileSync("reports" + route + ".html", output);
}
