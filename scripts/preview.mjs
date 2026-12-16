import { chromium } from "playwright";
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
const page = await browser.newPage();
page.on("pageerror", (e) => console.warn(e.message));
page.on("console", (msg) => {
  if (msg.type() === "error") console.warn(msg.text().slice(0, 300));
});
for (const size of process.argv.slice(2).length
  ? process.argv.slice(2)
  : ["1440", "390"]) {
  const width = parseInt(size);
  await page.setViewportSize({ width, height: width < 741 ? 844 : 900 });
  await page.goto(process.env.URL || "http://127.0.0.1:3127", {
    waitUntil: "load",
  });
  if (size.includes("d"))
    await page.getByRole("button", { name: "Dark mode" }).click();
  if (size.includes("i"))
    await page
      .getByRole("button", { name: "EN — Switch to Bahasa Indonesia" })
      .click();
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(1300);
  console.log(
    size,
    await page.evaluate(() => [
      document.body.scrollWidth,
      document.body.scrollHeight,
      document.querySelector("canvas")?.style.opacity,
    ]),
  );
  await page.screenshot({
    path: "/tmp/nalar" + size + ".png",
    fullPage: size.includes("f"),
  });
  await page.evaluate(() => localStorage.clear());
}
await browser.close();
