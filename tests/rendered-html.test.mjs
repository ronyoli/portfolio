import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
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
}

test("server-renders the portfolio experience", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<html lang="pt-BR">/i);
  assert.match(html, /<title>R\. Oliveira — Arquivo de Sistemas<\/title>/i);
  assert.match(html, /SISTEMAS QUE/);
  assert.match(html, /SOBREVIVEM/);
  assert.match(html, /RONALDO DE OLIVEIRA/);
  assert.match(html, /DESENVOLVEDOR FULL-STACK/);
});

test("publishes navigable projects and contact links", async () => {
  const response = await render();
  const html = await response.text();

  assert.match(html, /id="casos"/);
  assert.match(html, /id="arsenal"/);
  assert.match(html, /id="trajetoria"/);
  assert.match(html, /id="contato"/);
  assert.match(html, /https:\/\/github\.com\/ronyoli\/rd_cart_api/);
  assert.match(html, /https:\/\/github\.com\/ronyoli\/Ronyoli/);
  assert.match(html, /https:\/\/github\.com\/ronyoli/);
  assert.match(html, /\/agent-ro-dossier\.png/);
  assert.match(html, /mailto:ronaldo79d@gmail\.com/);
  assert.match(html, /https:\/\/www\.linkedin\.com\/in\/ronaldo-santana-08165a218\//);
  assert.doesNotMatch(html, /codex-preview/i);
});

test("keeps manual scrolling in control after anchor navigation", async () => {
  const stylesheet = await readFile(new URL("../app/globals.css", import.meta.url), "utf8");

  assert.match(stylesheet, /html\s*\{[^}]*scroll-behavior:\s*auto;/s);
  assert.doesNotMatch(stylesheet, /html\s*\{[^}]*scroll-behavior:\s*smooth;/s);
});
