import { chromium } from "playwright";
import { mkdirSync } from "fs";
const URL = process.env.URL || "http://127.0.0.1:3128/";
const out = ".test-results/hero";
mkdirSync(out, { recursive: true });
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
async function shot({
  width,
  dark,
  id,
  name,
  reduced,
  hover,
  tap,
  wait,
  noWebGL,
}) {
  const ctx = await browser.newContext({
    viewport: { width, height: 900 },
    reducedMotion: reduced ? "reduce" : "no-preference",
    deviceScaleFactor: 2,
    hasTouch: !!tap,
  });
  const page = await ctx.newPage();
  if (noWebGL)
    await page.addInitScript(() => {
      const ctx = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (type, ...args) {
        return type === "webgl" ? null : ctx.call(this, type, ...args);
      };
    });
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
  await page.mouse.move(0, 0);
  await page.waitForTimeout(400);
  if (hover) await page.locator("figure [role='img']").hover();
  if (tap)
    await page
      .locator("figure button")
      .filter({ hasText: "Workers" })
      .first()
      .tap();
  await page.waitForTimeout(wait);
  const sw = await page.evaluate(() => document.documentElement.scrollWidth);
  await page.locator("figure").screenshot({ path: `${out}/${name}.png` });
  console.log("wrote", name, "scrollWidth", sw, "vw", width);
  await ctx.close();
}
// Motion: hover the illustration → mid demo (beat 1, particles gathered) + settled
await shot({ width: 1440, name: "1440-hover-mid", hover: true, wait: 700 });
await shot({ width: 1440, name: "1440-hover-settled", hover: true, wait: 3000 });
await shot({ width: 1440, dark: true, name: "1440-dark-settled", hover: true, wait: 3000 });
// Touch/keyboard trigger via feature selector on mobile
await shot({ width: 390, name: "390-tap-settled", tap: true, wait: 2800 });
await shot({ width: 390, dark: true, id: true, name: "390-dark-id-settled", tap: true, wait: 2800 });
await shot({ width: 320, name: "320-tap-settled", tap: true, wait: 2800 });
// Reduced motion: hover → full static panel immediately
await shot({ width: 1440, name: "1440-reduced-static", reduced: true, hover: true, wait: 600 });
// WebGL unavailable: poster art + full static panel on hover
await shot({ width: 1440, name: "1440-nowebgl", noWebGL: true, hover: true, wait: 800 });
await browser.close();
