import { chromium } from "playwright";
import { mkdirSync } from "fs";
const URL = process.env.URL || "http://127.0.0.1:3128/";
const out = process.env.OUT || ".test-results/ask";
mkdirSync(out, { recursive: true });
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});

async function shot({ width, dark, reduced, id, name, wait, pick, follow }) {
  const ctx = await browser.newContext({
    viewport: { width, height: width < 741 ? 900 : 1000 },
    reducedMotion: reduced ? "reduce" : "no-preference",
    deviceScaleFactor: 2,
  });
  const page = await ctx.newPage();
  await page.addInitScript(
    (cfg) => {
      try {
        if (cfg.dark) localStorage.setItem("nalar-theme", "dark");
        if (cfg.id) localStorage.setItem("nalar-lang", "id");
      } catch {}
    },
    { dark, id },
  );
  page.on("pageerror", (e) => console.warn("ERR", e.message));
  await page.goto(URL, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  const disclosure = page.locator("details[data-explorer]:has(#ask)");
  if ((await disclosure.getAttribute("open")) === null)
    await disclosure.locator(":scope > summary").click();
  await page.locator("#ask").scrollIntoViewIfNeeded();
  if (pick !== undefined)
    await page.locator("#ask [role='group'] button").nth(pick).click();
  if (follow) await page.locator("#ask [data-chip] button").click();
  await page.waitForTimeout(wait);
  const sw = await page.evaluate(() => document.body.scrollWidth);
  await page.locator("#ask").screenshot({ path: `${out}/${name}.png` });
  console.log("wrote", name, "scrollWidth", sw, "vw", width);
  await ctx.close();
}

// Settled states (reduced motion → final answer, sources and follow-ups)
await shot({ width: 1440, name: "1440-light", reduced: true, wait: 700 });
await shot({ width: 1440, dark: true, name: "1440-dark", reduced: true, wait: 700 });
await shot({ width: 768, name: "768-light", reduced: true, wait: 700 });
await shot({ width: 390, name: "390-light", reduced: true, wait: 700 });
await shot({ width: 390, dark: true, id: true, name: "390-dark-id", reduced: true, wait: 700 });
await shot({ width: 320, name: "320-light", reduced: true, wait: 700 });
// Other scenarios and the follow-up turn, settled
await shot({ width: 1440, name: "1440-sales", reduced: true, wait: 700, pick: 1 });
await shot({ width: 1440, name: "1440-operations", reduced: true, wait: 700, pick: 2 });
await shot({ width: 1440, name: "1440-followup", reduced: true, wait: 700, follow: true });
await shot({ width: 1440, dark: true, name: "1440-followup-dark", reduced: true, wait: 700, pick: 1, follow: true });
await shot({ width: 390, name: "390-operations", reduced: true, wait: 700, pick: 2 });
await shot({ width: 390, dark: true, id: true, name: "390-followup-dark-id", reduced: true, wait: 700, follow: true });
// Motion sequence at 1440, from the moment the section enters view
for (const ms of [700, 1800, 3000, 4200, 6000, 9000])
  await shot({ width: 1440, name: `1440-motion-${ms}`, reduced: false, wait: ms });

await browser.close();
