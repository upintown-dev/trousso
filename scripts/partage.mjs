// Saves the share images drawn by src/pages/partage/[id].astro into public/og/<id>.jpg.
// Run it against the dev server after changing a card or a price: `astro dev` then `node scripts/partage.mjs`.
import { mkdir, readFile } from "node:fs/promises";
import { chromium } from "playwright";

const base = process.env.BASE_URL ?? "http://localhost:4321";
const source = await readFile(new URL("../src/sections/partage/cartes.ts", import.meta.url), "utf8");
// Every card of cartes.ts, in French ("accueil") and in the other languages ("nl-accueil", "en-accueil").
const baseIds = [...new Set([...source.matchAll(/id: "([a-z]+)"/g)].map((m) => m[1]))];
const services = ["vidage", "travaux", "nettoyage", "jardin"];
const all = [...new Set([...baseIds, ...services])];
const ids = all.flatMap((id) => [id, `nl-${id}`, `en-${id}`]);
const dossier = new URL("../public/og/", import.meta.url);
await mkdir(dossier, { recursive: true });

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const id of ids) {
  const response = await page.goto(`${base}/partage/${id}`, { waitUntil: "networkidle" });
  if (!response?.ok()) throw new Error(`/partage/${id} answered ${response?.status()}`);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: new URL(`${id}.jpg`, dossier).pathname, type: "jpeg", quality: 85 });
  console.log(`public/og/${id}.jpg`);
}
await browser.close();
