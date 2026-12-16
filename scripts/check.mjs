import { chromium } from "playwright";
import { AxeBuilder } from "@axe-core/playwright";
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
const browser = await chromium.launch({
  channel: process.env.CHROME_CHANNEL || "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
const url = process.env.URL || "http://127.0.0.1:3128";
const errors = [];
async function checkControls(page) {
  for (const role of ["link", "button"])
    assert.equal(
      await page
        .getByRole(role, {
          name: /^(play|pause|replay|putar|jeda|ulangi)\b/i,
          includeHidden: true,
        })
        .count(),
      0,
    );
}
async function audit(page, label) {
  await checkControls(page);
  const result = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  for (const v of result.violations)
    errors.push([
      label,
      v.id,
      v.nodes.map((n) => [n.target, n.failureSummary]),
    ]);
  console.log("axe", label, result.violations.length);
}
try {
  await mkdir("docs/previews", { recursive: true });
  const context = await browser.newContext({ reducedMotion: "reduce" });
  const page = await context.newPage();
  page.setDefaultTimeout(5000);
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("request", (req) => {
    if (
      req.method() !== "GET" ||
      (!req.url().startsWith(url) && !req.url().startsWith("data:"))
    )
      errors.push(req.url());
  });
  await page.goto(url, { waitUntil: "networkidle" });
  const btn = (name) => page.getByRole("button", { name, exact: true });
  const click = async (name) => btn(name).first().click();
  const betaLink = page.locator("#product a.primary");
  assert.equal(await betaLink.innerText(), "Join the beta waitlist");
  assert.equal(await betaLink.getAttribute("href"), "https://nalarx.com/beta");
  assert.equal(await page.getByRole("dialog").count(), 0);
  const cases = page.locator("#use-cases");
  assert.equal(
    await cases.locator("button[data-case][aria-pressed]").count(),
    3,
  );
  await cases.getByRole("button", { name: "Finance", exact: true }).click();
  await cases.getByText("5 days overdue", { exact: true }).waitFor();
  await cases.getByRole("button", { name: "Open draft in workspace" }).click();
  await cases.getByText("Draft has not run").waitFor();
  assert.equal(
    await cases.locator("#case-review").getAttribute("aria-hidden"),
    "false",
  );
  await cases.getByRole("link", { name: "See the pilot plan" }).click();
  assert.equal(new URL(page.url()).hash, "#pilot");
  await page
    .locator("#pilot")
    .getByRole("tab", { name: /Connect systems/ })
    .click();
  await page
    .locator("#pilot-detail")
    .getByText("Receivables ledger and invoices")
    .waitFor();
  await page.goto(url, { waitUntil: "networkidle" });
  const pilot = page.locator("#pilot");
  const tabs = pilot.locator("[role='tab']");
  assert.equal(await tabs.count(), 3);
  assert.equal(await pilot.locator("[data-seg]").count(), 3);
  assert.equal(
    await pilot.locator("#pilot-detail").getAttribute("aria-labelledby"),
    "pilot-tab-0",
  );
  await pilot.getByText("3 days", { exact: true }).waitFor();
  await pilot.getByText("Pilot target", { exact: true }).waitFor();
  await pilot.getByText("You keep:", { exact: true }).waitFor();
  await tabs.nth(1).click();
  await pilot.getByText("Read-only access", { exact: true }).waitFor();
  await tabs.nth(2).click();
  await pilot.getByText("Decision at week 8", { exact: true }).waitFor();
  await tabs.nth(0).click();
  await tabs.nth(0).focus();
  await page.keyboard.press("ArrowDown");
  assert.equal(await tabs.nth(1).getAttribute("aria-selected"), "true");
  await audit(page, "Pilot");
  assert.equal(await page.locator("details[data-explorer][open]").count(), 0);
  const expand = async (id) => {
    const disclosure = page.locator(`details[data-explorer]:has(#${id})`);
    if ((await disclosure.getAttribute("open")) === null) {
      await disclosure.locator(":scope > summary").click();
    }
  };
  await page.evaluate(() => document.fonts.ready);
  assert.equal(await page.locator("h1").count(), 1);
  assert.equal(await page.locator("canvas[data-active]").count(), 0);
  const hero = page.locator("#hero-example");
  assert.equal(await hero.getAttribute("data-mark"), "Vault example");
  assert.equal(await hero.locator("[data-full=true]").count(), 10);
  assert.deepEqual(
    await page.evaluate(() =>
      Array.from(document.querySelectorAll('a[href^="#"]'))
        .map((a) => a.hash)
        .filter((id) => !document.getElementById(id.slice(1))),
    ),
    [],
  );
  for (const width of [1440, 390, 375, 768, 1024, 1920, 320, 741, 951]) {
    await page.setViewportSize({ width, height: width <= 400 ? 844 : 900 });
    for (const lang of ["en", "id"]) {
      for (const theme of ["light", "dark"]) {
        const label = [width, lang, theme].join("-");
        const problems = await page.evaluate(() => {
          const result = [];
          if (document.documentElement.scrollWidth > innerWidth)
            result.push("overflow " + document.documentElement.scrollWidth);
          for (const e of document.querySelectorAll(
            "button,summary,.primary,h1,p,blockquote",
          )) {
            const b = e.getBoundingClientRect();
            if (!b.width || !b.height) continue;
            if (b.right > innerWidth + 0.1 || b.left < -0.1)
              result.push("outside " + e.innerText);
            if (e.matches("button,summary,.primary") && b.height < 43.95)
              result.push("height " + b.height + " " + e.innerText);
          }
          const h = document.querySelector("h1").getBoundingClientRect();
          const c = document.querySelector("canvas").getBoundingClientRect();
          if (h.right > c.x + 10 && h.bottom > c.y)
            result.push("hero overlap " + (h.right - c.x));
          return result;
        });
        if (problems.length) errors.push([label, problems]);
        if ([1440, 390].includes(width) && lang === "en") {
          await page.mouse.move(0, 0);
          await page.evaluate(() =>
            Promise.all(Array.from(document.images).map((i) => i.decode())),
          );
          await page.screenshot({
            path: "docs/previews/" + label + ".png",
            fullPage: true,
          });
          await page.screenshot({
            path: "docs/previews/" + label + "-hero.png",
          });
          await audit(page, label);
        }
        await click(
          lang === "en"
            ? theme === "light"
              ? "Dark mode"
              : "Light mode"
            : theme === "light"
              ? "Mode gelap"
              : "Mode terang",
        );
      }
      await click(
        lang === "en"
          ? "EN: Switch to Bahasa Indonesia"
          : "ID: Ganti ke English",
      );
    }
    console.log("checked", width);
  }
  await page.setViewportSize({ width: 1440, height: 900 });
  const ask = page.locator("#ask");
  assert.equal(await ask.isVisible(), true);
  await ask.scrollIntoViewIfNeeded();
  assert.equal(await ask.locator("[role='group'] button").count(), 3);
  await ask.getByText("July gross profit", { exact: true }).waitFor();
  await ask.getByText("Rp1.84 billion", { exact: true }).first().waitFor();
  const firstRow = ask.locator("li[data-row] button").first();
  assert.ok(
    (await firstRow.evaluate((el) => el.getBoundingClientRect().height)) >=
      43.95,
  );
  await firstRow.click();
  assert.equal(await firstRow.getAttribute("aria-expanded"), "true");
  await ask.locator("#ask-record-0").waitFor();
  await audit(page, "Ask");
  await ask.locator("[data-chip] button").click();
  await ask
    .getByText("Which channel earned the most?", { exact: true })
    .waitFor();
  await ask.getByText("Retail gross profit", { exact: true }).waitFor();
  await ask
    .getByText("Total gross profit · all channels", { exact: true })
    .waitFor();
  await ask.getByRole("link", { name: "See the Finance pilot" }).click();
  await pilot
    .getByText("Time to reconcile monthly gross profit", { exact: true })
    .waitFor();
  assert.equal(new URL(page.url()).hash, "#pilot");
  const pilotInset = await pilot.evaluate(
    (element) => element.getBoundingClientRect().left,
  );
  assert.ok(pilotInset >= 24, "Pilot uses the shared page gutter");
  assert.equal(await ask.locator("[data-chip]").count(), 0);
  const features = [
    "Agents",
    "Chat",
    "Dashboards",
    "Documents",
    "Automations",
    "WhatsApp",
    "Brain",
  ];
  const feature = page.locator("#feature-example");
  await expand("features");
  for (const title of features) {
    await page
      .locator("#features")
      .getByRole("button", { name: "Nalar " + title, exact: true })
      .click();
    assert.equal(await feature.getAttribute("data-mark"), title);
  }
  await page
    .locator("#features")
    .getByRole("button", { name: "Nalar Documents", exact: true })
    .click();
  await feature.getByRole("button", { name: /Open page 4/ }).click();
  await feature.getByText("within 30 days", { exact: true }).waitFor();
  await page
    .locator("#features")
    .getByRole("button", { name: "Nalar WhatsApp", exact: true })
    .click();
  await feature.locator(".ss-phone").waitFor();
  await click("Product");
  await page.getByRole("link", { name: "Morning briefing" }).click();
  assert.equal(new URL(page.url()).hash, "#briefing");
  await page.locator("figure").getByRole("button", { name: "Workers" }).click();
  const stage = page.locator("#stock-story .ss-stage");
  await page.locator('.ss-stage[data-mark="Workers"]').waitFor();
  assert.equal(await stage.getAttribute("data-mark"), "Workers");
  await stage.getByText("Transfer draft", { exact: true }).waitFor();
  await click("Brain");
  for (const name of ["workers", "vault", "brain"]) {
    await page.locator("#pl-" + name).click();
    assert.equal((await stage.getAttribute("data-mark")).toLowerCase(), name);
    if (name === "vault") {
      await stage.getByText("Warehouse manager", { exact: true }).waitFor();
      await audit(page, "Vault");
    }
  }
  for (const name of [
    "Regional sales",
    "Overdue payments",
    "Stock levels",
    "Recommended actions",
    "Your approval",
    "Approve",
  ])
    await click(name);
  await page.getByText("Approved in preview").waitFor();
  await click("Previous step");
  await click("Next step");
  await click("Hold");
  await page.getByText("On hold in preview").waitFor();
  await expand("meet-agents");
  const roster = page.locator("#meet-agents button[aria-pressed]");
  assert.equal(await roster.count(), 12);
  for (const key of ["--light-ink", "--dark-ink"]) {
    const inks = await roster.evaluateAll(
      (items, key) =>
        items.map((item) => getComputedStyle(item).getPropertyValue(key)),
      key,
    );
    assert.equal(new Set(inks).size, 12);
  }
  for (const name of [
    "Sales",
    "Pricing",
    "Marketing",
    "Collections",
    "Accounting",
    "Delivery",
    "Field team",
    "Reporting",
    "Inventory",
    "Procurement",
    "Payroll",
    "Recruiting",
  ]) {
    await click(name);
    const evidence = page.locator("#worker-example .ss-stage");
    await page
      .locator('#worker-example .ss-stage[data-mark="result"]')
      .waitFor();
    assert.ok((await evidence.locator("b").count()) >= 2);
    assert.equal(
      await evidence.locator(".ss-stream__w:not([data-on])").count(),
      0,
    );
    await page.locator("#meet-agents summary").click();
    await page.locator("#worker-example details[open] p").waitFor();
    assert.equal(
      await page.locator("#meet-agents a.textlink").getAttribute("href"),
      "https://nalarx.com/beta",
    );
  }
  for (const name of [
    "FMCG & distribution",
    "Retail",
    "Banking",
    "Plantation",
    "Mining",
    "Telecommunications",
  ]) {
    await click(name);
    await page.locator("#industries img").evaluate((i) => i.decode());
    assert.equal(
      await page.locator("#industries img").getAttribute("alt"),
      name,
    );
  }
  const closing = page.locator("#closing");
  assert.equal(await page.locator("#pilot + #faq + #closing").count(), 1);
  assert.equal(
    await closing
      .getByRole("link", { name: "Join the beta waitlist" })
      .getAttribute("href"),
    "https://nalarx.com/beta",
  );
  assert.equal(await closing.getByRole("button").count(), 0);
  await closing.scrollIntoViewIfNeeded();
  await audit(page, "Closing CTA");
  for (const item of await page.locator("#faq summary").all())
    await item.click();
  await page.setViewportSize({ width: 375, height: 812 });
  await page
    .locator("details[data-explorer]:has(#meet-agents) > summary")
    .click();
  await click("Menu");
  await page.getByRole("link", { name: "Meet the agents" }).click();
  assert.equal(new URL(page.url()).hash, "#meet-agents");
  assert.notEqual(
    await page
      .locator("details[data-explorer]:has(#meet-agents)")
      .getAttribute("open"),
    null,
  );
  await click("Dark mode");
  await click("EN: Switch to Bahasa Indonesia");
  await page.reload({ waitUntil: "networkidle" });
  assert.equal(await page.locator("html").getAttribute("lang"), "id");
  assert.equal(await page.locator("html").getAttribute("data-theme"), "dark");
  await audit(page, "mobile ID dark");
  await expand("features");
  for (const [i, title] of features.entries()) {
    await page.locator("#features select").selectOption(String(i));
    assert.equal(await feature.getAttribute("data-mark"), title);
  }
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.locator("figure canvas[data-active]").waitFor({ timeout: 12000 });
  await checkControls(page);
  for (const name of ["Brain", "Workers", "Vault", "Brain"]) {
    await page
      .locator(`#hero-example[data-mark="${name} example"]`)
      .waitFor({ timeout: 6500 });
    assert.equal(
      await hero.locator('button[aria-pressed="true"]').innerText(),
      name,
    );
    if (name === "Vault") {
      assert.equal(await hero.locator("[data-full=true]").count(), 10);
      await hero
        .getByText("Draf tercatat di log audit")
        .and(hero.locator('[data-on="true"]'))
        .waitFor();
    }
  }
  await page.getByRole("link", { name: "Lihat agen bekerja" }).click();

  await page
    .locator('.ss-stage[data-mark="Workers"]')
    .waitFor({ timeout: 6500 });
  await page.waitForTimeout(2100);
  assert.equal(await stage.getAttribute("data-mark"), "Workers");
  await page.locator('.ss-stage[data-mark="Vault"]').waitFor({ timeout: 6000 });
  await stage.getByText("Kepala gudang", { exact: true }).waitFor();
  await checkControls(page);
  await page.locator("#stock-story a").click();
  for (let i = 0; i < 4; i++) await click("Selanjutnya");
  await click("Setujui");
  await click("Pengadaan");
  await page.locator("#meet-agents canvas[data-active]").waitFor();
  await page
    .getByRole("link", { name: "Lihat di workspace", exact: true })
    .click();
  assert.equal(new URL(page.url()).hash, "#worker-record");
  await page
    .locator('#worker-example .ss-stage[data-mark="result"]')
    .waitFor({ timeout: 8000 });
  await page
    .locator("#worker-example")
    .getByText("Kamis", { exact: true })
    .waitFor();
  await checkControls(page);
  const fallback = await browser.newPage();
  await fallback.addInitScript(() => {
    const ctx = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, ...args) {
      return type === "webgl" ? null : ctx.call(this, type, ...args);
    };
  });
  await fallback.goto(url, { waitUntil: "networkidle" });
  assert.equal(await fallback.locator("figure button").count(), 3);
  await fallback
    .locator("figure")
    .getByRole("button", { name: "Workers" })
    .click();
  assert.match(
    await fallback
      .locator("canvas+div")
      .evaluate((el) => getComputedStyle(el).maskImage),
    /portraits\/workers\.webp/,
  );
  console.log("Interactions and WebGL fallback passed");
} finally {
  console.log(JSON.stringify(errors, null, 1));
  await browser.close();
}
assert.equal(errors.length, 0);
