import { chromium } from "playwright";
import { AxeBuilder } from "@axe-core/playwright";

const base = process.env.BASE_URL ?? "http://localhost:4321";
// Every page in the sitemap plus the ones it leaves out (the legal pages), unless paths are given.
const fromSitemap = async () => {
  const xml = await fetch(`${base}/sitemap.xml`).then((r) => (r.ok ? r.text() : ""));
  const listed = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  return [
    ...new Set([
      ...(listed.length ? listed : ["/"]),
      "/mentions-legales",
      "/conditions-generales",
      "/confidentialite",
      "/nl/juridische-informatie",
      "/nl/algemene-voorwaarden",
      "/nl/privacybeleid",
      "/en/legal-notice",
      "/en/terms",
      "/en/privacy-policy",
    ]),
  ];
};
const paths = process.argv.slice(2).length ? process.argv.slice(2) : await fromSitemap();
const widths = [390, 1440];

const browser = await chromium.launch();
let blocking = 0;
for (const width of widths) {
  const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: "reduce" });
  const page = await context.newPage();
  for (const path of paths) {
    const response = await page.goto(base + path, { waitUntil: "networkidle" });
    if (!response?.ok()) {
      console.log(`${width}px ${path}: HTTP ${response?.status()}`);
      blocking++;
      continue;
    }
    const { violations } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .analyze();
    for (const v of violations) {
      const serious = v.impact === "serious" || v.impact === "critical";
      if (serious) blocking++;
      console.log(`${width}px ${path}: [${v.impact}] ${v.id} (${v.nodes.length}) ${v.help}`);
    }
    if (!violations.length) console.log(`${width}px ${path}: ok`);
  }
  await context.close();
}
await browser.close();
process.exitCode = blocking ? 1 : 0;
