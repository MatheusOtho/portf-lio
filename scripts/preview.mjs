import fs from "node:fs";
import http from "node:http";
import ts from "typescript";
import { renderToStaticMarkup } from "react-dom/server";
import { collect } from "./manifest.mjs";
export const missing =
  '<!doctype html><html lang="pt-BR"><meta charset="utf-8"><link rel="stylesheet" href="/style.css"><main><section><h1>404</h1><p>Página não encontrada · <a href="/pt">Início</a></p><p lang="en">Page not found · <a href="/en">Home</a></p></section></main></html>';
export const routes = new Map();
function render() {
  const data = collect();
  fs.writeFileSync("app/data.json", JSON.stringify(data));
  fs.mkdirSync(".preview", { recursive: true });
  const js = ts.transpileModule(fs.readFileSync("app/Portfolio.tsx", "utf8"), {
    compilerOptions: {
      jsx: ts.JsxEmit.ReactJSX,
      module: ts.ModuleKind.ESNext,
      target: ts.ScriptTarget.ES2022,
    },
  }).outputText;
  fs.writeFileSync(
    ".preview/page.mjs",
    js.replace(
      /import data from .*;/,
      () => "const data=" + JSON.stringify(data) + ";",
    ),
  );
}
render();
const { default: Page, titles } = await import("../.preview/page.mjs");
for (const en of [false, true]) {
  const lang = en ? "en" : "pt";
  routes.set(
    "/" + lang,
    '<!doctype html><html lang="' +
      lang +
      '"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Matheus Otho · ' +
      titles[+en] +
      '</title><link rel="icon" href="/mo.svg"><link rel="stylesheet" href="/style.css"><body>' +
      renderToStaticMarkup(Page({ en })) +
      '<script type="module" src="/ui.js"></script></body></html>',
  );
}
if (process.argv[1].endsWith("preview.mjs"))
  http
    .createServer((req, res) => {
      const path = req.url.split("?")[0];
      if (path === "/") {
        res.writeHead(307, {
          location:
            "/" +
            (req.headers.cookie?.match(/lang=(en|pt)/)?.[1] ||
              (req.headers["accept-language"]?.startsWith("en") ? "en" : "pt")),
        });
        return res.end();
      }
      if (routes.has(path)) {
        res.setHeader("content-type", "text/html;charset=utf-8");
        return res.end(routes.get(path));
      }
      const mime = {
        css: "text/css",
        js: "text/javascript",
        svg: "image/svg+xml",
        pdf: "application/pdf",
        webp: "image/webp",
      }[path.split(".").pop()];
      if (
        mime &&
        /^\/[\w/-]+\.\w+$/.test(path) &&
        fs.existsSync("public" + path)
      ) {
        res.setHeader("content-type", mime);
        return fs.createReadStream("public" + path).pipe(res);
      }
      res.writeHead(404, { "content-type": "text/html;charset=utf-8" });
      res.end(missing);
    })
    .listen(4173, "127.0.0.1", () => console.log("http://127.0.0.1:4173/pt"));
