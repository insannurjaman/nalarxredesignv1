import { chromium } from "playwright";
import { mkdirSync } from "fs";
const URL = process.env.URL || "http://127.0.0.1:3128/";
const out = ".test-results/vault";
mkdirSync(out, { recursive: true });
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
async function shot({ width, dark, id, name, reduced, wait, click }) {
  const ctx = await browser.newContext({
    viewport: { width, height: width < 741 ? 1000 : 1000 },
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
  await page.locator("#enterprise").scrollIntoViewIfNeeded();
  await page.waitForTimeout(wait);
  if (click) {
    await page.locator("#enterprise").getByRole("button", { name: click, exact: true }).click();
    await page.waitForTimeout(500);
  }
  const sw = await page.evaluate(() => document.documentElement.scrollWidth);
  await page.locator("#enterprise").screenshot({ path: `${out}/${name}.png` });
  console.log("wrote", name, "scrollWidth", sw, "vw", width);
  await ctx.close();
}
await shot({ width: 1440, name: "1440-light", reduced: true, wait: 600 });
await shot({ width: 1440, dark: true, name: "1440-dark", reduced: true, wait: 600 });
await shot({ width: 1440, name: "1440-ops", reduced: true, wait: 600, click: "Operations" });
await shot({ width: 390, name: "390-light", reduced: true, wait: 600 });
await shot({ width: 390, dark: true, id: true, name: "390-dark-id", reduced: true, wait: 600 });
await shot({ width: 320, name: "320-light", reduced: true, wait: 600 });
await shot({ width: 1440, name: "1440-reveal", reduced: false, wait: 260 });
await browser.close();
