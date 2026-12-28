// Run after `npm run build`: starts the production server and checks every page and internal link.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";

const port = 3123;
const base = `http://localhost:${port}`;
let server;

before(async () => {
  server = spawn("node", ["node_modules/next/dist/bin/next", "start", "-p", String(port)], { stdio: "ignore" });
  for (let i = 0; i < 100; i++) {
    try { await fetch(`${base}/en`); return; } catch { await new Promise((r) => setTimeout(r, 200)); }
  }
  throw new Error("server did not start");
});
after(() => server.kill());

test("root redirects by browser language", async () => {
  for (const [lang, to] of [["fr-CM,fr;q=0.9", "/fr"], ["en-GB", "/en"]]) {
    const res = await fetch(base, { redirect: "manual", headers: { "accept-language": lang } });
    assert.equal(new URL(res.headers.get("location"), base).pathname, to);
  }
});

test("all sitemap pages and internal links work", async () => {
  const xml = await (await fetch(`${base}/sitemap.xml`)).text();
  const paths = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  assert.ok(paths.length >= 30);
  const links = new Set(paths);
  for (const path of paths) {
    const res = await fetch(base + path);
    assert.equal(res.status, 200, path);
    const html = await res.text();
    assert.ok(html.includes(`<html lang="${path.split("/")[1]}"`), `lang on ${path}`);
    assert.equal((html.match(/<h1/g) ?? []).length, 1, `one h1 on ${path}`);
    assert.match(html, /<meta name="description"/, path);
    for (const m of html.matchAll(/<a [^>]*href="(\/[^"#?]*)/g)) links.add(m[1]);
  }
  for (const link of links) assert.equal((await fetch(base + link)).status, 200, link);
});

test("unknown pages return 404", async () => {
  assert.equal((await fetch(`${base}/en/nothing-here`)).status, 404);
});

test("robots.txt is served", async () => {
  assert.match(await (await fetch(`${base}/robots.txt`)).text(), /User-Agent/i);
});
