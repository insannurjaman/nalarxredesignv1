import { chromium } from "playwright";
import { execFileSync } from "node:child_process";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
const dir = await mkdtemp(join(tmpdir(), "nalar-agent-"));
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
try {
  const size = { width: 1440, height: 960 };
  const ctx = await browser.newContext({
    viewport: size,
    recordVideo: { dir, size },
  });
  const page = await ctx.newPage();
  await page.goto("http://127.0.0.1:3128/", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: /EN —/ }).click();
  const items = page.locator("#meet-agents button[aria-pressed]");
  await items
    .first()
    .evaluate((el) =>
      window.scrollTo({
        top: window.scrollY + el.getBoundingClientRect().top - 28,
        behavior: "instant",
      }),
    );
  await page.locator("#meet-agents canvas[data-active]").waitFor();
  const start = Date.now();
  for (let i = 0; i < 12; i++) {
    await items.nth(i).click();
    await page.mouse.move(0, 0);
    await page
      .locator('#worker-example [data-mark="result"]')
      .waitFor({ timeout: 12000 });
    await page.waitForTimeout(550);
    if (i === 0)
      await page.screenshot({ path: "docs/previews/Workers-ID.png" });
    await page.locator("#worker-example summary").click();
    await page.mouse.move(0, 0);
    await page.waitForTimeout(1750);
    if (i === 1)
      await page.screenshot({ path: "docs/previews/Pricing-ID.png" });
  }
  const t = (Date.now() - start) / 1000;
  const v = page.video();
  await ctx.close();
  execFileSync("ffmpeg", [
    "-v",
    "error",
    "-y",
    "-sseof",
    String(-t),
    "-i",
    await v.path(),
    "-an",
    "-c:v",
    "libx264",
    "-preset",
    "fast",
    "-crf",
    "18",
    "-pix_fmt",
    "yuv420p",
    "-movflags",
    "+faststart",
    "docs/previews/Agents.mp4",
  ]);
} finally {
  await browser.close();
  await rm(dir, { recursive: true, force: true });
}
