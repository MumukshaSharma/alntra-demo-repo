import { chromium } from "playwright";
import assert from "node:assert/strict";
const b = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/chromium",
  args: ["--enable-unsafe-swiftshader", "--no-sandbox"],
});
try {
  const p = await b.newPage({ viewport: { width: 375, height: 812 } });
  const host = process.env.HOST_URL || "http://localhost:3000";
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  await p.goto(host + "/services");
  await p.waitForSelector(".rack canvas");
  await p.waitForTimeout(3500);
  const r = await p.locator(".rack canvas").boundingBox();
  await p.mouse.click(r.x + r.width * 0.46, r.y + r.height * 0.4);
  await p.waitForSelector("#services .more", { timeout: 15000 });
  console.log(
    "Selected",
    await p.locator("#services .more").getAttribute("href"),
  );
  await p.locator("#services [aria-expanded=true]").click();
  assert.equal(await p.locator("#services .more").count(), 0);
  await p.goto(host);
  await p.waitForSelector(".core canvas");
  await p.emulateMedia({ reducedMotion: "reduce" });
  await p.waitForSelector(".core canvas", { state: "detached" });
  assert.deepEqual(errors, []);
} finally {
  await b.close();
}
