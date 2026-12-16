import { chromium } from "playwright";
import { execFileSync } from "node:child_process";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
const dir = await mkdtemp(join(tmpdir(), "nalar-features-"));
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
  const items = page.locator("#features button");
  page.on("pageerror", console.error);
  await page
    .locator("#features")
    .evaluate((el) =>
      el.scrollIntoView({ block: "center", behavior: "instant" }),
    );
  await page.locator("#feature-example canvas[data-active]").waitFor();
  const start = Date.now();
  for (let i = 0; i < 7; i++) {
    await items.nth(i).click();
    await page.mouse.move(0, 0);
    await page.waitForTimeout(3400);
    if (i === 2 || i === 6)
      await page.screenshot({ path: "docs/previews/Features-" + i + ".png" });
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
    "docs/previews/Features.mp4",
  ]);
} finally {
  await browser.close();
  await rm(dir, { recursive: true, force: true });
}
