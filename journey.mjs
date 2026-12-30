import { chromium } from "playwright";
import assert from "node:assert/strict";
const host = process.env.HOST_URL || "http://localhost:3000";
const b = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
try {
  const p = await b.newPage();
  p.setDefaultTimeout(90000);
  const errors = [];
  p.on("pageerror", (e) => {
    console.log(e.message);
    errors.push(e.message);
  });
  p.on("console", (m) => {
    if (m.type() === "error") console.log(m.text().slice(0, 200));
  });
  for (const width of [1440, 390]) {
    await p.setViewportSize({ width, height: 840 });
    await p.goto(host);
    await p.waitForSelector(".core canvas");
    const initial = await p.locator(".core canvas").elementHandle();
    const span = await p.evaluate(() => {
      const t = document.querySelector(".track");
      return innerWidth > 800
        ? [0, document.querySelector(".hero").offsetHeight]
        : [
            t.getBoundingClientRect().top - 80,
            t.offsetHeight - t.firstElementChild.offsetHeight,
          ];
    });
    for (const f of [0, 0.5, 1, 0.45, 0]) {
      await p.evaluate(
        (y) => scrollTo({ top: y, behavior: "instant" }),
        span[0] + span[1] * f,
      );
      await p.waitForTimeout(800);
      assert(
        await initial.evaluate((c) => c === document.querySelector("canvas")),
      );
      await p.screenshot({
        path: "/tmp/gl" + width + "-" + f + ".png",
        timeout: 60000,
      });
      console.log(width, f);
      if (f === 1) {
        const r = await initial.boundingBox();
        await p.mouse.click(
          r.x + r.width * (width > 800 ? 0.48 : 0.3),
          r.y + r.height * (width > 800 ? 0.36 : 0.24),
        );
        await p.waitForSelector("#services .more", { timeout: 35000 });
        console.log(await p.locator("#services .more").getAttribute("href"));
      }
    }
  }
  assert.deepEqual(errors, []);
} finally {
  await b.close();
}
