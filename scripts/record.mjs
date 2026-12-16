import { chromium } from "playwright";
import { execFileSync } from "node:child_process";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
const dir = await mkdtemp(join(tmpdir(), "nalar-video-"));
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
const products = ["Brain", "Workers", "Vault"];
try {
  for (const hero of [true, false]) {
    const size = { width: 1440, height: 840 };
    const ctx = await browser.newContext({
      viewport: size,
      recordVideo: { dir, size },
    });
    const page = await ctx.newPage();
    await page.goto(process.env.URL || "http://127.0.0.1:3128/", {
      waitUntil: "networkidle",
    });
    await page.locator("figure canvas[data-active]").waitFor({ timeout: 9000 });
    if (hero) {
      // Record a full automatic run, starting from the next question.
      await page
        .locator('#hero-example[data-reset="true"]')
        .waitFor({ timeout: 15000 });
      await page.locator('#hero-example[data-reset="false"]').waitFor();
      await page.waitForTimeout(12000);
    } else {
      await page.evaluate(() =>
        document
          .querySelector("#platform")
          .scrollIntoView({ block: "center", behavior: "instant" }),
      );
      for (const name of products) {
        await page
          .locator('.ss-stage[data-mark="' + name + '"]')
          .waitFor({ timeout: 7500 });
        await page.waitForTimeout(1250);
        await page.screenshot({ path: "docs/previews/" + name + ".png" });
      }
      await page.waitForTimeout(2900);
    }
    const video = page.video();
    await ctx.close();
    const path = hero
      ? "docs/previews/Portraits.mp4"
      : "docs/previews/Nalar.mp4";
    execFileSync("ffmpeg", [
      "-v",
      "error",
      "-y",
      "-sseof",
      hero ? "-12" : "-13.4",
      "-i",
      await video.path(),
      "-an",
      "-c:v",
      "libx264",
      "-preset",
      "fast",
      "-crf",
      "15",
      "-pix_fmt",
      "yuv420p",
      "-movflags",
      "+faststart",
      path,
    ]);
    if (hero)
      execFileSync("ffmpeg", [
        "-v",
        "error",
        "-y",
        "-i",
        path,
        "-vf",
        "select=eq(n\\,45)+eq(n\\,145)+eq(n\\,245),crop=660:718:700:92,scale=370:-1,tile=3x1",
        "-frames:v",
        "1",
        "docs/previews/Illustrations.png",
      ]);
  }
} finally {
  await browser.close();
  await rm(dir, { recursive: true, force: true });
}
