// Stops a production build while the starter's example business is still in the site.
// A mockup (PUBLIC_PREVIEW=true) builds anyway: it is allowed to show placeholders.
import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { loadEnv } from "vite";

const env = loadEnv(process.env.NODE_ENV ?? "production", process.cwd(), "");
if (env.PUBLIC_PREVIEW === "true") process.exit(0);

// <Provisoire> wraps an invented passage, "[… à confirmer]" an invented figure: both wait for the client.
const MARKERS = [
  /\bFAKE\b/,
  /<Provisoire\b/,
  /\[[^\]\n]*à confirmer\]/,
  /Texte d'exemple/i,
  /Voorbeeldtekst/i,
  /Example text/i,
  /Sample text/i,
  /example\.com/i,
];
const TEXT = /\.(astro|ts|mjs|js|md|mdx|json|css|svg|txt|html)$/;

function* files(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* files(path);
    else if (TEXT.test(entry.name)) yield path;
  }
}

// In the legal texts, any [bracket] still to fill, except the values that come from site.json (its "fake" list covers them).
const LEGAL_BLANK =
  /(?<!TVA )\[(?!(?:forme juridique|adresse|BCE|e-mail|téléphone|responsable|adresse du site|conditions générales, article 13|algemene voorwaarden, artikel 13|terms and conditions, Article 13|www\.autoriteprotectiondonnees\.be|www\.gegevensbeschermingsautoriteit\.be|www\.dataprotectionauthority\.be)\])[^\]\n]+\]/;

const found = [];
for (const root of ["src", "public"]) {
  for (const file of files(root)) {
    if (file.endsWith("site.json")) continue;
    readFileSync(file, "utf8")
      .split("\n")
      .forEach((line, i) => {
        const legal = file.startsWith(join("src", "legal")) && LEGAL_BLANK.test(line);
        if (legal || MARKERS.some((m) => m.test(line)))
          found.push(`${relative(".", file)}:${i + 1}  ${line.trim().slice(0, 100)}`);
      });
  }
}

const facts = JSON.parse(readFileSync("src/data/site.json", "utf8"));
for (const path of facts.fake ?? [])
  found.push(`src/data/site.json  "${path}" est encore une valeur d'exemple (liste "fake")`);

const site = env.SITE_URL ?? "";
if (!site || /example\.com/i.test(site)) found.unshift(`SITE_URL: "${site}" (the client's domain is required)`);

if (found.length) {
  console.error("Production build refused: example content is still in the site.");
  console.error("Replace these values, or build a mockup with PUBLIC_PREVIEW=true.\n");
  for (const line of found) console.error(`  ${line}`);
  process.exit(1);
}
