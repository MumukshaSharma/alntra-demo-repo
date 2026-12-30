import { chromium } from "playwright";
import assert from "node:assert/strict";
const host = process.env.HOST_URL || "http://localhost:3000";
const b = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/chromium",
  args: ["--no-sandbox", "--disable-webgl"],
});
try {
  const p = await b.newPage({ reducedMotion: "reduce" });
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.setDefaultTimeout(90000);
  await p.goto(host + "/#consultation");
  await p.waitForSelector("#consultation:focus");
  for (const width of [375, 390, 430, 768, 1024, 1440, 1920]) {
    await p.setViewportSize({ width, height: width > 1200 ? 960 : 850 });
    await p.evaluate(() => scrollTo(0, 0));
    await p.waitForTimeout(120);
    await p.screenshot({ path: "/tmp/home" + width + ".png" });
    await p.click(".hero .btn");
    await p.waitForTimeout(850);
    const [offset, head, overflow] = await p.evaluate(() => [
      document.querySelector("#consultation").getBoundingClientRect().top,
      document.querySelector("header").offsetHeight,
      document.documentElement.scrollWidth - innerWidth,
    ]);
    console.log(width, offset, head, overflow);
    if (width === 1440 || width === 390)
      await p.screenshot({ path: "/tmp/form" + width + ".png" });
    assert(Math.abs(offset - head) < 4 && overflow <= 0);
    await p.click(".logo");
  }
  await p.goto(host + "/partners");
  await p.screenshot({ path: "/tmp/brands.png" });
  assert.equal(await p.locator(".brand img").count(), 18);
  assert(
    await p
      .locator(".brand img")
      .evaluateAll((imgs) => imgs.every((n) => n.naturalWidth)),
  );
  await p.click("header .btn");
  await p.waitForSelector("#consultation:focus");
  assert.deepEqual(errors, []);
} finally {
  await b.close();
}
