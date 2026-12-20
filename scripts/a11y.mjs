import { chromium } from "playwright";
import { AxeBuilder } from "@axe-core/playwright";

const base = process.env.BASE_URL ?? "http://localhost:4321";
const paths = process.argv.slice(2).length ? process.argv.slice(2) : ["/", "/nl", "/en", "/contact"];
const widths = [390, 1440];

const browser = await chromium.launch();
let blocking = 0;
for (const width of widths) {
  const context = await browser.newContext({ viewport: { width, height: 900 } });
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
