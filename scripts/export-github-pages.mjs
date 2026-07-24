import assert from "node:assert/strict";
import { writeFile } from "node:fs/promises";

const siteUrl = "https://ronyoli.github.io/";
const workerUrl = new URL("../dist/server/index.js", import.meta.url);
workerUrl.searchParams.set("export", Date.now().toString());

const { default: worker } = await import(workerUrl.href);
const response = await worker.fetch(
  new Request(siteUrl, {
    headers: {
      accept: "text/html",
      host: "ronyoli.github.io",
      "x-forwarded-host": "ronyoli.github.io",
      "x-forwarded-proto": "https",
    },
  }),
  {
    ASSETS: {
      fetch: async () => new Response("Not found", { status: 404 }),
    },
  },
  {
    waitUntil() {},
    passThroughOnException() {},
  },
);

assert.equal(response.status, 200, "A página inicial precisa renderizar com status 200");

const html = await response.text();
assert.match(html, /R\. Oliveira — Arquivo de Sistemas/);
assert.match(html, /SISTEMAS QUE/);
assert.match(html, /https:\/\/ronyoli\.github\.io\/og\.png/);

const clientRoot = new URL("../dist/client/", import.meta.url);
await Promise.all([
  writeFile(new URL("index.html", clientRoot), html, "utf8"),
  writeFile(new URL("404.html", clientRoot), html, "utf8"),
  writeFile(new URL(".nojekyll", clientRoot), "", "utf8"),
]);

console.log(`GitHub Pages exportado em ${clientRoot.pathname}`);
