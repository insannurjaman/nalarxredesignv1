import { chromium } from "playwright";
import { mkdirSync } from "fs";
const URL = process.env.URL || "http://127.0.0.1:3128/";
const out = ".test-results/ask";
mkdirSync(out, { recursive: true });
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});

async function shot({ width, dark, reduced, id, name, wait }) {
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
  await page.locator("#ask").scrollIntoViewIfNeeded();
  await page.waitForTimeout(wait);
  const sw = await page.evaluate(() => document.body.scrollWidth);
  await page.locator("#ask").screenshot({ path: `${out}/${name}.png` });
  console.log("wrote", name, "scrollWidth", sw, "vw", width);
  await ctx.close();
}

// Settled states (reduced motion → final answer + sources + approval)
await shot({ width: 1440, name: "1440-light", reduced: true, wait: 700 });
await shot({ width: 1440, dark: true, name: "1440-dark", reduced: true, wait: 700 });
await shot({ width: 390, name: "390-light", reduced: true, wait: 700 });
await shot({ width: 390, dark: true, id: true, name: "390-dark-id", reduced: true, wait: 700 });
await shot({ width: 320, name: "320-light", reduced: true, wait: 700 });
// Motion check: no reduced motion, capture the thinking stage (footer must stay put)
await shot({ width: 1440, name: "1440-mid-1s", reduced: false, wait: 1100 });

await browser.close();
