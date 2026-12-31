import assert from "node:assert/strict";
import fs from "node:fs";
import { collect } from "./manifest.mjs";
const dir = fs.mkdtempSync(".fixture-");
const write = (path, body) => fs.writeFileSync(dir + "/" + path, body);
try {
  for (const path of [
    "public/resumes",
    "public/images",
    "public/certificates",
    "content/projects",
  ])
    fs.mkdirSync(dir + "/" + path, { recursive: true });
  fs.copyFileSync("content/data.json", dir + "/content/data.json");
  const read = () => collect(dir);
  const pdf = "%PDF-1.5\n1 0 obj << /Type /Page >> endobj\n%%EOF";
  assert.deepEqual(read().media, []);
  assert.deepEqual(read().projects, []);
  for (const lang of ["pt", "en"]) {
    const path = "resumes/resume-" + lang + ".pdf";
    write("public/" + path, pdf);
    assert.deepEqual(read().media, [path]);
    write("public/" + path, "");
    assert.deepEqual(read().media, []);
  }
  for (const lang of ["pt", "en"])
    write("public/resumes/resume-" + lang + ".pdf", pdf);
  assert.equal(read().media.length, 2);
  write("public/certificates/cisco.pdf", "broken");
  assert.equal(read().media.length, 2);
  write("public/certificates/cisco.pdf", pdf);
  assert.equal(read().media.length, 3);
  write(
    "public/images/profile.webp",
    Buffer.from(
      "UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",
      "base64",
    ),
  );
  assert.equal(read().media.length, 4);
  fs.unlinkSync(dir + "/public/images/profile.webp");
  assert.equal(read().media.length, 3);
  const project = "content/projects/test.mdx";
  const doc =
    "export const project = " +
    JSON.stringify({
      published: true,
      type: "Lab",
      featured: true,
      title: ["Teste", "Test"],
    }) +
    "\n---\n**test**".repeat(10);
  write(project, doc);
  assert.equal(read().projects.length, 1);
  write(project, doc.replace("true", "false"));
  assert.equal(read().projects.length, 0);
  write(project, doc + "<script>");
  assert.equal(read().projects.length, 0);
  write("content/data.json", "{}");
  assert.throws(read);
  console.log("OK · JSON, 0/1/2 CV, WebP, PDF, MDX");
} finally {
  fs.rmSync(dir, { recursive: true, force: true });
}
