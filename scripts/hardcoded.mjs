// Refuses business data typed outside src/data: a phone number, an e-mail or opening hours copied into a section
// would stay wrong when site.json changes. Runs on every build, mockups included.
import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";

const facts = JSON.parse(readFileSync("src/data/site.json", "utf8"));
const TEXT = /\.(astro|ts|mjs|js|md|mdx|json|html)$/;
// The legal texts in src/legal are published exactly as the lawyer wrote them, identity included.
const SKIP = [join("src", "data") + "/", join("src", "legal") + "/"];

const digits = (s) => s.replace(/\D/g, "");

// Each number in every way a person may have typed it: what matters is the digits.
function phoneNeedles(e164) {
  if (!e164) return [];
  const national = "0" + digits(e164).slice(2);
  return [digits(e164), national];
}

const exact = [
  facts.email,
  facts.legal?.companyNumber,
  facts.legal?.vatNumber,
  facts.address?.street,
  facts.googleReviewUrl,
  facts.booking,
  ...Object.values(facts.socials ?? {}),
].filter((v) => typeof v === "string" && v.length > 4);
const numbers = [...phoneNeedles(facts.phone), ...phoneNeedles(facts.whatsapp)].map(
  (n) => new RegExp(`(?<!\\d)\\+?${n.split("").join("[\\s./-]?")}(?!\\d)`),
);
// SVG path data is a run of numbers that looks like anything.
const SVG_PATH = /\sd="[^"]*"|\b(?:viewBox|points)="[^"]*"|"[Mm][\d\s.,a-zA-Z-]*"/g;

const PATTERNS = [
  [/(?:\+32|\b0)[\s./-]?[1-9](?:[\s./-]?\d){7,8}\b/, "numéro de téléphone"],
  [/[\w.+-]+@[\w-]+\.[a-z]{2,}/i, "adresse e-mail"],
  [/\bBE\s?0?\d{3}[.\s]?\d{3}[.\s]?\d{3}\b/, "numéro de TVA"],
  [/\b0\d{3}\.\d{3}\.\d{3}\b/, "numéro BCE"],
  [
    /\b\d{1,2}(?:\s|&nbsp;|&#160;)?h(?:\s?\d{2})?(?:\s|&nbsp;)*(?:à|-|–)(?:\s|&nbsp;)*\d{1,2}(?:\s|&nbsp;|&#160;)?h\b/,
    "horaire",
  ],
  [/\b\d{1,2}[:.]\d{2}\s?(?:-|–|à|tot)\s?\d{1,2}[:.]\d{2}\b/, "horaire"],
];

function* files(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* files(path);
    else if (TEXT.test(entry.name)) yield path;
  }
}

const found = [];
for (const file of files("src")) {
  if (SKIP.some((s) => file.startsWith(s))) continue;
  readFileSync(file, "utf8")
    .split("\n")
    .map((line) => line.replace(SVG_PATH, ""))
    .forEach((line, i) => {
      const where = `${relative(".", file)}:${i + 1}`;
      const hit = exact.find((v) => line.includes(v));
      if (hit) return found.push(`${where}  « ${hit} » vient de site.json`);
      if (numbers.some((n) => n.test(line))) return found.push(`${where}  numéro de site.json en dur`);
      for (const [re, what] of PATTERNS) {
        const m = re.exec(line);
        if (m) return found.push(`${where}  ${what} en dur : « ${m[0]} »`);
      }
    });
}

if (found.length) {
  console.error("Des données de l'entreprise sont écrites en dur hors de src/data.");
  console.error(
    "Lis-les depuis site.ts (site.phone, site.email, site.hours…) : une seule valeur, modifiable depuis Foundry.\n",
  );
  for (const line of found) console.error(`  ${line}`);
  process.exit(1);
}
