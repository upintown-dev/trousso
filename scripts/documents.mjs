// Saves the legal pages as PDF in public/documents/, in every language, the files their download link serves.
// Run it after changing src/legal/: `astro dev` then `node scripts/documents.mjs`.
import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";

const base = process.env.BASE_URL ?? "http://localhost:4321";
const documents = {
  "/conditions-generales": "trousso-conditions-generales.pdf",
  "/confidentialite": "trousso-confidentialite.pdf",
  "/nl/algemene-voorwaarden": "trousso-algemene-voorwaarden.pdf",
  "/nl/privacybeleid": "trousso-privacybeleid.pdf",
  "/en/terms": "trousso-terms-and-conditions.pdf",
  "/en/privacy-policy": "trousso-privacy-policy.pdf",
};
const dossier = new URL("../public/documents/", import.meta.url);
await mkdir(dossier, { recursive: true });

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
const page = await browser.newPage({ reducedMotion: "reduce" });
for (const [chemin, fichier] of Object.entries(documents)) {
  const response = await page.goto(base + chemin, { waitUntil: "networkidle" });
  if (!response?.ok()) throw new Error(`${chemin} answered ${response?.status()}`);
  await page.evaluate(() => document.fonts.ready);
  await page.emulateMedia({ media: "print" });
  await page.pdf({
    path: new URL(fichier, dossier).pathname,
    format: "A4",
    margin: { top: "18mm", bottom: "18mm", left: "18mm", right: "18mm" },
    printBackground: true,
    displayHeaderFooter: true,
    headerTemplate: "<span></span>",
    footerTemplate: `<div style="width:100%;font-size:8pt;color:#6b6478;text-align:center"><span class="pageNumber"></span> / <span class="totalPages"></span></div>`,
  });
  console.log(`public/documents/${fichier}`);
}
await browser.close();
