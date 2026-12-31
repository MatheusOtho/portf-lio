import fs from "node:fs";
import { z } from "zod";
import { marked } from "marked";
const str = z.string().trim().min(1),
  pair = z.tuple([str, str]);
const group = z.tuple([z.number().int().min(0).max(4), str]).rest(str);
const date = z.string().regex(/^\d{4}(-(0[1-9]|1[012]))?$/);
const schema = z.object({
  stack: z.array(z.tuple([pair, group]).rest(group)),
  education: z.array(z.tuple([str, pair, pair, date, date])),
  jobs: z.array(z.tuple([str, pair, date, date.or(z.literal("")), pair])),
  certs: z.array(
    z.tuple([
      str.regex(/^[a-zA-Z0-9-]+$/),
      pair,
      z.iso.date().or(z.literal("")),
      pair,
    ]),
  ),
});
const url = z.url({ protocol: /^https$/ });
const meta = z.object({
  published: z.literal(true),
  title: pair,
  type: z.enum(["Lab", "Case Study"]),
  featured: z.boolean(),
  github: url.optional(),
  link: url.optional(),
  media: str.regex(/^projects\/[\w-]+\.webp$/).optional(),
});
export function valid(path) {
  try {
    const b = fs.readFileSync(path);
    if (path.endsWith(".pdf"))
      return (
        b.subarray(0, 5).toString() === "%PDF-" &&
        b.subarray(-1024).includes("%%EOF") &&
        b.includes("/Page")
      );
    return (
      b.length > 30 &&
      b.toString("ascii", 0, 4) === "RIFF" &&
      b.toString("ascii", 8, 15) === "WEBPVP8" &&
      b.readUInt32LE(4) + 8 === b.length
    );
  } catch {
    return false;
  }
}
export function collect(root = ".") {
  const data = schema.parse(
    JSON.parse(fs.readFileSync(root + "/content/data.json", "utf8")),
  );
  const media = [
    "images/profile.webp",
    "images/fiap.webp",
    "images/unifecaf.webp",
    "resumes/resume-pt.pdf",
    "resumes/resume-en.pdf",
    ...data.certs.flatMap(([issuer]) =>
      ["pdf", "webp"].map(
        (ext) => "certificates/" + issuer.toLowerCase() + "." + ext,
      ),
    ),
  ].filter((p) => valid(root + "/public/" + p));
  const dir = root + "/content/projects/";
  const projects = (fs.existsSync(dir) ? fs.readdirSync(dir) : [])
    .filter((f) => /^[\w-]+\.mdx$/.test(f))
    .flatMap((f) => {
      try {
        const [header, ...parts] = fs
          .readFileSync(dir + f, "utf8")
          .trim()
          .split(/^---\s*$/m);
        const info = meta.parse(
          JSON.parse(header.replace(/^export const project\s*=\s*/, "")),
        );
        if (
          parts.length !== 10 ||
          parts.some((x) => !x.trim() || /[<>{}]|!\[|\]\(/.test(x))
        )
          throw Error();
        if (info.media && !valid(root + "/public/" + info.media))
          delete info.media;
        const html = parts.map((x) => marked.parse(x, { async: false }));
        if (html.some((x) => /<(a|img)\b/i.test(x))) throw Error();
        return [{ ...info, parts: html }];
      } catch {
        console.warn("MDX ignorado", f);
        return [];
      }
    });
  return { ...data, media, projects };
}
if (process.argv[1]?.endsWith("manifest.mjs"))
  fs.writeFileSync("app/data.json", JSON.stringify(collect()));
