// Runs after the Vite builds: puts each page's text into its HTML file in dist/.
import { readFileSync, rmSync, writeFileSync } from "node:fs";
import { pages } from "../.prerender/prerender.js";

const EMPTY = '<div id="root"></div>';
for (const [file, render] of Object.entries(pages)) {
  const path = new URL(`../dist/${file}`, import.meta.url);
  const html = readFileSync(path, "utf8");
  if (!html.includes(EMPTY)) throw new Error(`${file}: no empty root to fill`);
  const body = render();
  if (body.length < 5000) throw new Error(`${file}: only ${body.length} characters rendered`);
  writeFileSync(path, html.replace(EMPTY, () => `<div id="root">${body}</div>`));
  console.log(`${file}: ${body.length} characters of page text and markup`);
}
rmSync(new URL("../.prerender", import.meta.url), { recursive: true });
