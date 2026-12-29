import assert from "node:assert/strict";
import fs from "node:fs/promises";
import { chromium } from "playwright-core";

const origin = process.argv[2] ?? "http://127.0.0.1:3000";
const routes = [
  "/",
  "/city-3d",
  "/cloud",
  "/handpick",
  "/simple-db",
  "/petclinic-devops",
  "/algo-explorer",
  "/splendor",
  "/leetcode-clone",
  "/poreia",
  "/physics-anything",
  "/tartan-tickets",
  "/companion",
  "/ppe-motion",
  "/333gle",
  "/xv6",
];
const chromePath = process.env.CHROME_PATH ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const browser = await chromium.launch({ executablePath: chromePath, headless: true });
const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, colorScheme: "light" });
await context.addInitScript(() => {
  window.localStorage.removeItem("theme");
  window.localStorage.setItem("sound", "off");
});
const page = await context.newPage();
const pageErrors = [];
page.on("pageerror", (error) => pageErrors.push(error.stack ?? error.message));

for (const route of routes) {
  const response = await page.goto(`${origin}${route}`, { waitUntil: "networkidle" });
  assert.equal(response?.status(), 200, `${route} did not return 200`);
  assert.ok((await page.title()).length > 4, `${route} is missing a document title`);
  if (route !== "/") {
    assert.equal(await page.locator(".article-shell").count(), 1, `${route} is missing the case-study shell`);
    if (route === "/physics-anything") {
      assert.equal(await page.locator("iframe").getAttribute("src"), "https://benjaminnnnnn.github.io/physics-anything/", "physics-anything embeds its live page");
      assert.ok((await page.locator("iframe").boundingBox()).height > 500, "the live page gets the screen");
    } else if (route === "/handpick") assert.equal(await page.locator(".study-handpick figure img").count(), 3);
    else if (route === "/ppe-motion") {
      assert.equal(await page.locator("h1").innerText(), "MotionSense");
      assert.equal(await page.locator(".study-header + .study-problem").count(), 1, "MotionSense opens with the problem");
      assert.equal(await page.locator(".study-value li").count(), 4, "MotionSense makes its case after the demo");
      assert.equal(await page.locator(".study-post-section").count(), 5, "MotionSense reads as a post");
      assert.equal(await page.locator(".study-hero video").count(), 1, "MotionSense leads with the recorded playback");
      assert.equal(await page.locator(".study-notes").count(), 0, "the post replaces the collapsed notes");
    } else if (route === "/companion") {
      assert.equal(await page.locator(".study-post-section").count(), 5, "Companion reads as a post");
      assert.equal(await page.locator(".study-hero video").count(), 1, "Companion leads with the landing page tour");
      assert.equal(await page.locator(".study-post video").count(), 2, "the home and the reading nook both play");
    } else if (["/city-3d", "/poreia", "/tartan-tickets", "/splendor"].includes(route)) {
      assert.equal(await page.locator(".study-post-section").count(), 3, `${route} reads as an essay`);
    } else assert.equal(await page.locator(".study-chapter").count(), route === "/cloud" ? 7 : 3, `${route} is missing case-study chapters`);
  }
  const brokenVisibleImages = await page.locator("img:visible").evaluateAll((images) => images.filter((image) => image.complete && image.naturalWidth === 0).map((image) => image.getAttribute("src")));
  assert.deepEqual(brokenVisibleImages, [], `${route} has broken visible images`);
}

await page.goto(origin, { waitUntil: "networkidle" });
await page.waitForTimeout(2_500);
assert.equal(await page.locator("canvas").count(), 3, "home WebGL canvases did not mount");
assert.deepEqual(
  await page.locator("main [data-section]").evaluateAll((sections) => sections.map((section) => section.dataset.section)),
  ["hero", "about", "work", "purpose", "contact"],
  "home section composition changed",
);
await page.mouse.move(1180, 680);
await page.waitForTimeout(100);
assert.equal(
  await page.locator(".site-status-center").innerText(),
  "1180 X 0680 Y",
  "pointer coordinates are not synchronized",
);
await page.keyboard.press("l");
assert.equal(await page.getByRole("button", { name: "Theme: light" }).innerText(), "THEME[L]", "L did not select light mode");
await page.keyboard.press("d");
assert.equal(await page.locator("html.dark").count(), 1, "D did not select dark mode");
assert.equal(await page.evaluate(() => window.localStorage.getItem("theme")), "dark", "dark mode was not persisted");
await page.keyboard.press("a");
assert.equal(await page.getByRole("button", { name: "Theme: system" }).innerText(), "THEME[A]", "A did not select auto mode");
assert.equal(await page.locator("html.light").count(), 1, "auto mode did not resolve the light system preference");
await page.getByRole("button", { name: "Theme: system" }).hover();
assert.equal(await page.locator(".shortcut-help").getAttribute("aria-hidden"), "false", "theme shortcut help did not open");
assert.match(await page.locator(".shortcut-help").innerText(), /\[T\] scroll to top, \[B\] scroll to bottom/, "shortcut help copy changed");
await page.mouse.move(20, 400);
await page.keyboard.press("s");
assert.equal(await page.evaluate(() => window.localStorage.getItem("sound")), "on", "S did not enable and persist sound");
await page.keyboard.press("s");
assert.equal(await page.evaluate(() => window.localStorage.getItem("sound")), "off", "S did not disable and persist sound");
await page.keyboard.press("b");
await page.waitForTimeout(2_500);
assert.ok(await page.locator("#home-scroll").evaluate((node) => node.scrollTop >= node.scrollHeight - node.clientHeight - 2), "B did not scroll to the bottom");
await page.keyboard.press("t");
await page.waitForTimeout(2_500);
assert.ok(await page.locator("#home-scroll").evaluate((node) => node.scrollTop <= 2), "T did not scroll to the top");
await page.getByRole("button", { name: "WORK" }).click();
await page.waitForTimeout(500);
assert.ok(await page.locator("#home-scroll").evaluate((node) => node.scrollTop > 0), "work navigation did not move the internal scroller");

const transition = page.locator(".project-transition");
await page.locator('.project-media[href*="/handpick"]').click();
await transition.waitFor({ state: "visible", timeout: 3000 });
await page.locator(".study-handpick").waitFor();
await transition.waitFor({ state: "detached" });
await page.getByRole("button", { name: "Delete", exact: true }).click();
assert.equal(await page.locator(".study-handpick [role=status]").innerText(), "In Trash, still in Photos");
await page.getByRole("button", { name: "Undo" }).click();
await page.getByRole("button", { name: "Keep", exact: true }).click();
assert.equal(await page.locator(".study-handpick [role=status]").innerText(), "Kept in your library");
await page.goBack();
await page.locator(".home-root.intro-ready").waitFor();
await page.emulateMedia({ reducedMotion: "reduce" });
await page.locator('.project-row[href*="/cloud"]').click();
assert.equal(await transition.count(), 0, "reduced motion should skip the project transition");
await page.locator(".study-cloud").waitFor();
await page.emulateMedia({ reducedMotion: "no-preference" });

await page.setViewportSize({ width: 390, height: 844 });
await page.goto(origin, { waitUntil: "networkidle" });
await page.locator(".home-root.intro-ready").waitFor();
const dissolve = page.locator(".hero-dissolve");
await dissolve.waitFor({ state: "attached" });
assert.equal(await dissolve.isVisible(), false, "paper layer covers the mobile hero before scrolling");
const mobileOverflow = await page.locator("#home-scroll").evaluate((node) => ({
  fits: node.scrollWidth <= node.clientWidth + 1,
  clientWidth: node.clientWidth,
  scrollWidth: node.scrollWidth,
  offenders: Array.from(node.querySelectorAll("*")).filter((element) => {
    const rect = element.getBoundingClientRect();
    return rect.left < -1 || rect.right > window.innerWidth + 1;
  }).slice(0, 8).map((element) => ({
    tag: element.tagName,
    className: element.getAttribute("class"),
    parentClassName: element.parentElement?.getAttribute("class"),
    rect: element.getBoundingClientRect().toJSON(),
  })),
}));
assert.equal(mobileOverflow.fits, true, `mobile home overflows horizontally: ${JSON.stringify(mobileOverflow)}`);

await page.goto(`${origin}/algo-explorer`, { waitUntil: "networkidle" });
const mobileStudyOverflow = await page.locator(".article-scroll").evaluate((node) => ({
  fits: node.scrollWidth <= node.clientWidth + 1,
  clientWidth: node.clientWidth,
  scrollWidth: node.scrollWidth,
  heading: node.querySelector("h1")?.getBoundingClientRect().toJSON(),
}));
assert.equal(mobileStudyOverflow.fits, true, `mobile case study overflows horizontally: ${JSON.stringify(mobileStudyOverflow)}`);

// The language chosen on the home page carries into case studies, diagrams included.
await page.evaluate(() => globalThis.localStorage.setItem("locale", "zh-TW"));
await page.goto(`${origin}/cloud`, { waitUntil: "networkidle" });
await page.locator("html[lang=zh-TW]").waitFor();
assert.match(await page.locator(".study-context").innerText(), /雲端運算/);
assert.match(await page.locator(".study-chapter h2").first().innerText(), /自動擴展/);
assert.match(await page.locator(".cloud-arch svg").first().getAttribute("aria-label"), /負載產生器/);
assert.equal(await page.getByRole("button", { name: "語言" }).count(), 1, "case studies offer the language menu");
assert.equal(await page.locator(".study-toc a").count(), 7, "long case studies list their sections");
await page.evaluate(() => globalThis.localStorage.removeItem("locale"));

await browser.close();
assert.deepEqual(pageErrors, [], `browser errors: ${pageErrors.join(" | ")}`);
const result = { routes: routes.length, desktop: "passed", mobile: "passed", interactions: "passed", pageErrors };
await fs.mkdir(".web-shader-extractor/local-evidence/runtime", { recursive: true });
await fs.writeFile(".web-shader-extractor/local-evidence/runtime/smoke.json", JSON.stringify(result, null, 2));
console.log(JSON.stringify(result, null, 2));
