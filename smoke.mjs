import { chromium } from "playwright";
import assert from "node:assert/strict";
const b = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/chromium",
  args: ["--disable-webgl", "--no-sandbox"],
});
try {
  const p = await b.newPage({
    viewport: { width: 375, height: 812 },
    reducedMotion: "reduce",
  });
  p.setDefaultTimeout(60000);
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  const host = process.env.HOST_URL || "http://localhost:3000";
  await p.goto(host, { waitUntil: "domcontentloaded" });
  await p.waitForTimeout(1200);
  await p.screenshot({ path: "/tmp/mobile.png" });
  assert.equal(await p.locator("canvas").count(), 0);
  await p.click("#menu");
  await p.click("#nav0");
  await p.keyboard.press("Escape");
  await p.click("#menu");
  await p.click("#services .row button");
  await p.click("#services .more");
  await p.waitForURL("**/services/cybersecurity");
  await p.click("header .btn");
  await p.waitForURL("**/#consultation");
  await p.waitForSelector("#consultation:focus");
  assert.equal(await p.locator("input[name=website]").isVisible(), false);
  await p.click("form button");
  await p.waitForSelector("form [aria-invalid=true]");
  for (const [key, value] of Object.entries({
    name: "Sample Person",
    company: "Sample",
    email: "demo@example.com",
    requirements: "Sample project only",
  }))
    await p.fill("[name=" + key + "]", value);
  await p.selectOption("select", { index: 1 });
  await p.check("[name=privacy]");
  if (await p.getByText(/Demo mode/).count()) {
    await p.click("form button");
    await p.getByText(/Demo complete/).waitFor();
  }
  await p.emulateMedia({ reducedMotion: "no-preference" });
  await p.goto(host, { waitUntil: "domcontentloaded" });
  await p.waitForTimeout(700);
  assert.equal(await p.locator("canvas").count(), 0);
  const urls = [
    ...new Set([
      "/industries",
      "/services",
      ...(await p
        .locator('a[href^="/"]')
        .evaluateAll((as) => as.map((a) => a.pathname))),
    ]),
  ];
  for (const url of urls) {
    const r = await p.goto(host + url, { waitUntil: "domcontentloaded" });
    assert.equal(r.status(), 200, url);
    assert(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      url,
    );
  }
  console.log(urls.length, "pages", errors);
  assert.equal(errors.length, 0);
} finally {
  await b.close();
}
