import { chromium } from "playwright";
import { mkdirSync } from "fs";
const URL = process.env.URL || "http://127.0.0.1:3127/";
const out = process.env.OUT || ".test-results/pilot";
mkdirSync(out, { recursive: true });
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});

async function shot({ width, dark, id, reduced, name, wait = 700, pick }) {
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
  const pilot = page.locator("#pilot");
  await pilot.scrollIntoViewIfNeeded();
  if (pick !== undefined) await pilot.locator('[role="tab"]').nth(pick).click();
  await page.waitForTimeout(wait);
  const sw = await page.evaluate(() => document.body.scrollWidth);
  await pilot.screenshot({ path: `${out}/${name}.png` });
  console.log("wrote", name, "scrollWidth", sw, "vw", width);
  await ctx.close();
}

// Settled states
await shot({ width: 1440, name: "1440-light", reduced: true });
await shot({ width: 1440, dark: true, name: "1440-dark", reduced: true });
await shot({ width: 768, name: "768-light", reduced: true });
await shot({ width: 390, name: "390-light", reduced: true });
await shot({ width: 390, dark: true, id: true, name: "390-dark-id", reduced: true });
await shot({ width: 320, name: "320-light", reduced: true });
// Other steps, settled
await shot({ width: 1440, name: "1440-step2", reduced: true, pick: 1 });
await shot({ width: 1440, name: "1440-step3", reduced: true, pick: 2 });
await shot({ width: 390, name: "390-step3", reduced: true, pick: 2 });
await shot({ width: 390, dark: true, id: true, name: "390-step2-dark-id", reduced: true, pick: 1 });
// Motion sequence at 1440, from the moment the section enters view
for (const ms of [300, 900, 1800])
  await shot({ width: 1440, name: `1440-motion-${ms}`, reduced: false, wait: ms });

await browser.close();
