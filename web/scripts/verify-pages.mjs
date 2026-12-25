import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import { test } from "node:test";

const testOrigin = "https://pages.invalid";
const output = new URL("../out/", import.meta.url);
const routes = [
  ["/", "심장"],
  ["/support/", "지원 | 심장"],
  ["/privacy/", "개인정보 처리방침 | 심장"],
];

function readPage(path) {
  return readFile(new URL(`.${path}`, output), "utf8");
}

test("home, support and privacy export as static directory indexes", async () => {
  for (const [route, title] of routes) {
    const html = await readPage(`${route}index.html`);
    assert.ok(html.includes(`<title>${title}</title>`), route);
  }
});

test("legacy .html URLs serve the same pages as the clean URLs", async () => {
  for (const route of ["/privacy", "/support"]) {
    assert.equal(await readPage(`${route}.html`), await readPage(`${route}/index.html`));
  }
});

test("pages link to root URLs and ship their scripts, styles and fonts", async () => {
  const home = await readPage("/index.html");
  assert.match(home, /href="\/support\/"/);
  assert.match(home, /href="\/privacy\/"/);

  for (const [route] of routes) {
    const html = await readPage(`${route}index.html`);
    const assets = [...html.matchAll(/(?:href|src)="([^"]+\.(?:js|css|woff2))"/g)]
      .map(([, path]) => path);

    for (const extension of [".js", ".css", ".woff2"]) {
      assert.ok(assets.some((asset) => asset.endsWith(extension)), `${route}: ${extension}`);
    }

    for (const asset of new Set(assets)) {
      assert.match(asset, /^\/_next\/static\//);
      const file = new URL(`.${asset}`, output);
      assert.ok((await stat(file)).size > 0, asset);

      if (asset.endsWith(".css")) {
        const css = await readFile(file, "utf8");
        for (const [, font] of css.matchAll(/url\(["']?([^)"']+\.woff2)["']?\)/g)) {
          const fontFile = new URL(font, new URL(asset, testOrigin));
          assert.equal(fontFile.origin, testOrigin);
          assert.ok((await stat(new URL(`.${fontFile.pathname}`, output))).size > 0, font);
        }
      }
    }
  }
});
