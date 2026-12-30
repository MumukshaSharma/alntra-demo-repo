import { chromium } from "playwright";
import assert from "node:assert/strict";
const host = process.env.HOST_URL || "http://localhost:3000";
const gl = !!process.env.TEST_GL;
const b = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/chromium",
  args: [
    "--no-sandbox",
    gl ? "--enable-unsafe-swiftshader" : "--disable-webgl",
  ],
});
try {
  const p = await b.newPage({
    viewport: { width: 1366, height: 900 },
    hasTouch: true,
    reducedMotion: gl ? "no-preference" : "reduce",
  });
  p.setDefaultTimeout(60000);
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (e) => {
    if (e.type() === "error") errors.push(e.text().slice(0, 170));
  });
  const route = async (path) => {
    await p.goto(host + path, { waitUntil: "domcontentloaded" });
    await p.waitForSelector("h1");
  };
  const scroll = async (selector, y) => {
    await p
      .locator(selector)
      .first()
      .evaluate(
        (n, y) =>
          window.scrollTo({
            top: scrollY + n.getBoundingClientRect().top - y,
            behavior: "instant",
          }),
        y,
      );
    await p.waitForTimeout(550);
  };
  const shot = async (name) => p.screenshot({ path: "/tmp/" + name + ".png" });
  if (gl) {
    for (const [slug, mode] of [
      ["cloud-transformation", "cloud"],
      ["cybersecurity", "security"],
    ]) {
      await route("/services/" + slug);
      await scroll("." + mode, 115);
      await p.waitForSelector(".model canvas");
      await p.waitForTimeout(1500);
      await shot(mode);
      if (mode === "cloud") {
        const stages = [];
        for (const y of [630, 230, -180, 630]) {
          await scroll(".cloud", y);
          stages.push(await p.locator(".cloud .readout h3").innerText());
        }
        console.log(stages);
        assert(stages[0] === stages[3] && stages[0] !== stages[2]);
      } else {
        const r = await p.locator(".model canvas").boundingBox();
        await p.mouse.click(r.x + r.width * 0.5, r.y + r.height * 0.57);
        await p.waitForTimeout(500);
        console.log(
          "Selected layer",
          await p.locator(".security h3").innerText(),
        );
        assert.notEqual(
          await p.locator(".security h3").innerText(),
          "Network boundary",
        );
      }
      await p.emulateMedia({ reducedMotion: "reduce" });
      await p.waitForSelector(".model canvas", { state: "detached" });
      await p.emulateMedia({ reducedMotion: "no-preference" });
    }
    await route("/services/automation");
    await scroll(".pipeline", 100);
    await p.locator(".pipeline .stepper button").last().click();
    await p.waitForTimeout(2000);
    assert.equal(
      await p.locator(".pipeline h3").innerText(),
      "Automated build",
    );
  } else {
    await route("/about");
    await p.locator(".values button").last().press("Enter");
    assert.equal(await p.locator(".values h3").innerText(), "Teamwork");
    const slugs = [
      "cybersecurity",
      "cloud-transformation",
      "automation",
      "data-analytics",
      "software-development",
      "system-integration",
    ];
    for (const [i, slug] of slugs.entries()) {
      await p.setViewportSize({ width: i % 2 ? 390 : 1366, height: 900 });
      if (i % 2) await p.click("#menu");
      await p.click("#nav0");
      const path = "/services/" + slug;
      await p.click('.drop a[href="' + path + '"]');
      await p.waitForURL(host + path);
      await p.waitForSelector(".solution");
      assert.equal(
        await p.locator(".catalog details").count(),
        [6, 5, 4, 4, 6, 5][i],
      );
      await p.locator(".catalog summary").last().press("Enter");
      assert.equal(await p.locator(".catalog details[open]").count(), 2);
      await p.setViewportSize({ width: 1366, height: 920 });
      await p.evaluate(() => scrollTo(0, 0));
      if (i === 2) await shot("automation-hero");
      for (const item of await p.locator(".explore").all()) {
        const mode = (await item.getAttribute("class")).split(" ")[1];
        const nodes = item.locator(".node button");
        await nodes.last().press("Enter");
        assert.equal(await nodes.last().getAttribute("aria-pressed"), "true");
        await nodes.first().click();
        assert.equal(await nodes.first().getAttribute("aria-pressed"), "true");
        await nodes.nth(1).tap();
        assert.equal(await nodes.nth(1).getAttribute("aria-pressed"), "true");
        if (await item.locator(".branchButton").count()) {
          await item.locator(".branchButton").click();
          await item.locator(".stepper button").first().click();
          assert.equal(
            await item.locator("h3").innerText(),
            mode === "pipeline"
              ? "Code commit"
              : mode === "branch"
                ? "Validation"
                : "Development",
          );
        }
        await scroll("." + mode, 97);
        await shot("diagram-" + mode + i);
      }
      for (const width of [375, 390, 430]) {
        await p.setViewportSize({ width, height: 850 });
        assert.equal(
          await p.evaluate(
            () => document.documentElement.scrollWidth - innerWidth,
          ),
          0,
          slug + " " + width,
        );
        if (width === 375 && i === 5) {
          await scroll(".network", 80);
          await shot("mobile-network");
        }
      }
      assert.equal(await p.locator("canvas").count(), 0);
      console.log(slug, errors);
    }
    await route("/contact");
    assert.equal(await p.locator('form a[href="/privacy-policy"]').count(), 1);
    await p.click('footer a[href="/privacy-policy"]');
    await p.waitForSelector(".legal");
    await p.click(".mobileContents summary");
    await p.click('.mobileContents a[href="#terms"]');
    await p.waitForURL("**#terms");
    await p.setViewportSize({ width: 1366, height: 900 });
    await p.click('aside a[href="#privacy-contact"]');
    await p.waitForURL("**#privacy-contact");
    await p.click('aside a[href="#privacy"]');
    await shot("legal");
    await p.emulateMedia({ reducedMotion: "no-preference" });
    await route("/services/cybersecurity");
    await scroll(".security", 100);
    await p.waitForTimeout(900);
    assert.equal(await p.locator("canvas").count(), 0);
    await p.locator(".security .node button").last().click();
    assert.equal(
      await p.locator(".security h3").innerText(),
      "Monitoring and incident response",
    );
  }
  assert.deepEqual(errors, []);
} finally {
  await b.close();
}
