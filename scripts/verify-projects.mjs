import assert from "node:assert/strict";
import fs from "node:fs/promises";
import { chromium } from "playwright-core";

const origin = process.argv[2] ?? "http://127.0.0.1:3000";
const output = "artifacts/portfolio";
await fs.mkdir(output, { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: true });
try {
  const errors = [];
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, reducedMotion: "reduce" });
  page.on("pageerror", (error) => errors.push(error.message));
  await page.addInitScript(() => { window.localStorage.setItem("sound", "off"); if (!window.localStorage.getItem("theme")) window.localStorage.setItem("theme", "light"); });
  await page.goto(origin, { waitUntil: "networkidle" });
  await page.locator(".home-root.intro-ready").waitFor({ state: "visible" });
  assert.equal(await page.locator(".project-card-gallery").count(), 8, "eight lead projects");
  assert.equal(await page.locator(".project-row").count(), 7, "the rest sit in the index");
  const covers = await page.locator("#work .project-artwork").evaluateAll(nodes => nodes.map(node => node.querySelector("img, video")?.getAttribute("src")));
  assert.equal(new Set(covers).size, 15, "each project shows its own footage or screen");
  assert.ok(covers.every(src => src && !src.includes("art-direction")), "no abstract artwork on a cover");
  assert.equal(await page.locator("#work canvas").count(), 0, "the work index stays flat: no shader canvas");
  assert.equal(await page.locator("#work .project-year").count(), 15, "each project shows its years");
  const tops = await page.locator(".project-card-gallery .project-media").evaluateAll(nodes => nodes.map(node => Math.round(node.getBoundingClientRect().height)));
  for (let i = 0; i < 8; i += 2) assert.equal(tops[i], tops[i + 1], "cards in a row share one picture height");
  // Reduced motion: loops stay on their poster. The visible-motion case is checked at the end.
  assert.equal(await page.locator("#work video").evaluateAll(nodes => nodes.every(node => node.paused && node.poster)), true, "video covers must respect reduced motion");
  let fullCaptures = 0;
  const links = await page.locator("#work a[href^='/']").evaluateAll((nodes) => [...new Set(nodes.map((node) => node.getAttribute("href")))]);
  assert.equal(links.length, 15, "every project should have a case study");
  for (const card of await page.locator(".project-card-gallery, .project-row").all()) {
    await card.scrollIntoViewIfNeeded();
    await card.locator("img").evaluateAll(nodes => Promise.all(nodes.map(node => node.decode())));
  }
  await page.locator("#work").evaluate((node) => node.scrollIntoView({ block: "start" }));
  await page.screenshot({ path: `${output}/projects-desktop.png` });
  await page.locator(".project-card-gallery").first().evaluate((node) => node.scrollIntoView({ block: "start" }));
  await page.screenshot({ path: `${output}/featured-desktop.png` });

  for (const route of links) {
    const response = await page.goto(`${origin}${route}`, { waitUntil: "networkidle" });
    assert.equal(response.status(), 200, route);
    if (route.replace(/\/$/, "") === "/physics-anything") {
      assert.equal(await page.locator(".study-embed iframe").count(), 1);
      continue;
    }
    if (route.replace(/\/$/, "") === "/ppe-motion") {
      assert.equal(await page.locator(".study-hero video").count(), 1);
      assert.equal(await page.locator('.study-post .study-image-button img[src*="motionsense-"]').count(), 3);
      await page.screenshot({ path: `${output}/motion-sense-desktop.png` });
      continue;
    }
    if (route.replace(/\/$/, "") === "/companion") {
      assert.equal(await page.locator(".study-hero video").count(), 1);
      assert.equal(await page.locator('.study-post img[src*="/project-media/companion/"]').count() > 0, true);
      await page.screenshot({ path: `${output}/companion-desktop.png` });
      fullCaptures++;
      continue;
    }
    if (route.replace(/\/$/, "") === "/handpick") {
      const captures = page.locator('.study-handpick img[src*="/project-media/handpick/"]');
      assert.equal(await captures.count(), 5);
      await captures.evaluateAll(nodes => Promise.all(nodes.map(node => {
        node.loading = "eager";
        return node.decode();
      })));
      assert.equal(await page.locator('.study-handpick a[href="https://handpick-dco.pages.dev/"]').count(), 1);
      assert.equal(await page.locator('.study-handpick a[href*="id6807108354"]').count(), 2);
      await page.screenshot({ path: `${output}/handpick-cover-desktop.png` });
      fullCaptures++;
      continue;
    }
    if (["/city-3d", "/poreia", "/tartan-tickets", "/splendor"].includes(route.replace(/\/$/, ""))) {
      const slug = route.replaceAll("/", "");
      assert.equal(await page.locator(".study-notes").count(), 0, `${route} inline essay has no collapsed notes`);
      assert.equal(await page.locator(".study-post-section").count(), 3, `${route} inline essay sections`);
      assert.equal(await page.locator(".study-hero").locator("img, video").count() > 0, true, `${route} opens on its own footage or screen`);
      assert.equal(await page.locator(".study-meta dt").count(), 5, `${route} metadata sheet`);
      const fullCapture = page.locator(".study-screen-spread");
      fullCaptures += await fullCapture.count();
      assert.equal(await fullCapture.count(), 1, `${route} retains full-width interface spread`);
      const broken = await page.locator(".study-visual img, .study-hero img, .study-screen-spread img").evaluateAll((nodes) => nodes.filter((node) => node.complete && node.naturalWidth === 0).map((node) => node.src));
      assert.deepEqual(broken, [], `${route} images`);
      const imageButton = page.locator(".study-image-button").first();
      if (await imageButton.count()) {
        await imageButton.click();
        assert.equal(await page.locator("dialog[open]").count(), 1, `${route} image opens`);
        await page.keyboard.press("Escape");
        assert.equal(await page.locator("dialog[open]").count(), 0, `${route} Escape closes image`);
        assert.equal(await imageButton.evaluate(node => node === document.activeElement), true, `${route} restores keyboard focus`);
      }
      await page.locator(".article-scroll").evaluate(node => { node.scrollTop = 0; });
      await page.screenshot({ path: `${output}/${slug}-cover-desktop.png` });
      await page.locator(".study-post").evaluate(node => node.scrollIntoView({ block: "start" }));
      await page.screenshot({ path: `${output}/${slug}-detail-desktop.png` });
      continue;
    }
    const panels = route.includes("cloud") ? 7 : 3;
    assert.equal(await page.locator(".study-chapter").count(), panels, `${route} chapters`);
    assert.equal(await page.locator(".study-visual").count(), panels, `${route} visual details`);
    assert.equal(await page.locator(".study-flow, .study-overview, .study-metrics").count(), 0, `${route} still has the old text-heavy sections`);
    assert.equal(await page.getByText("The core loop", { exact: true }).count(), 0);
    const headerHeight = await page.locator(".study-header").evaluate(node => node.getBoundingClientRect().height);
    assert.ok(headerHeight < 420, `${route} pushes the cover below a full-screen header`);
    const headingSize = await page.locator(".study-visual figcaption h2").evaluateAll(nodes => Math.max(...nodes.map(node => parseFloat(getComputedStyle(node).fontSize))));
    assert.ok(headingSize <= (route.includes("cloud") ? 22 : 16), `${route} oversized detail headings`);
    const gallery = await page.locator(".study-gallery").boundingBox();
    assert.ok(gallery.width <= 860, `${route} should have a narrow gallery`);
    const cover = await page.locator(".study-hero").boundingBox();
    const intro = await page.locator(".study-intro").boundingBox();
    assert.ok(cover.y < intro.y && cover.width >= gallery.width - 1, `${route} artwork must lead at full column width`);
    assert.equal(await page.locator('.study-hero img[src*="art-direction"]').count(), 0);
    await page.locator(".study-hero img").evaluateAll(nodes => Promise.all(nodes.map(node => node.decode())));
    assert.equal(await page.locator(".study-hero").locator("img, video").count() > 0, true, `${route} opens on its own footage or screen`);
    assert.equal(await page.locator(".study-meta dt").count(), 5, `${route} metadata sheet`);
    await page.locator(".study-hero").screenshot({ path: `${output}/${route.replaceAll("/", "")}-product-cover.png` });
    const nextThumb = page.locator(".study-next-thumb");
    await nextThumb.scrollIntoViewIfNeeded();
    await nextThumb.locator("img").evaluateAll(nodes => Promise.all(nodes.map(node => node.decode())));
    await nextThumb.screenshot({ path: `${output}/${route.replaceAll("/", "")}-next-thumbnail.png` });
    const fullCapture = page.locator(".study-screen-spread");
    fullCaptures += await fullCapture.count();
    if (await fullCapture.count()) {
      assert.ok((await fullCapture.boundingBox()).width >= gallery.width - 1, `${route} interface capture must be full width`);
      const media = fullCapture.locator("img, video").first();
      assert.ok(!(await media.getAttribute("src")).includes("art-direction"), `${route} artwork must not replace actual interface evidence`);
    }
    if (route.includes("cloud")) {
      // Cloud shows its notes beside each architecture drawing instead of in a collapsed section.
      assert.equal(await page.locator(".study-notes").count(), 0, `${route} has no collapsed notes`);
      assert.equal(await page.locator(".study-chapter-text").count(), 7, `${route} notes sit under each drawing`);
      assert.equal(await page.locator(".cloud-arch svg[role=img][aria-label]").count(), 7, `${route} drawings are labelled`);
    } else {
      assert.equal(await page.locator(".study-notes[open]").count(), 0, `${route} technical notes start collapsed`);
      await page.locator(".study-notes summary").click();
      assert.equal(await page.locator(".study-notes[open] section").count(), 3, `${route} implementation notes are accessible`);
      await page.locator(".study-notes summary").click();
    }
    assert.ok((await page.title()).includes("Benjamin Zhuang"), route);
    for (const visual of await page.locator(".study-visual, .study-screen-spread").all()) {
      await visual.scrollIntoViewIfNeeded();
      await visual.locator(".study-crop img").evaluateAll(nodes => Promise.race([
        Promise.all(nodes.map(node => node.decode())),
        new Promise((_, reject) => window.setTimeout(() => reject(new Error("Visible image did not decode in 10 seconds")), 10000)),
      ]));
    }
    const broken = await page.locator(".study-visual img, .study-hero img, .study-screen-spread img").evaluateAll((nodes) => nodes.filter((node) => node.complete && node.naturalWidth === 0).map((node) => node.src));
    assert.deepEqual(broken, [], `${route} images`);
    const imageButton = page.locator(".study-image-button").first();
    if (await imageButton.count()) {
      await imageButton.click();
      assert.equal(await page.locator("dialog[open]").count(), 1, `${route} image opens`);
      await page.keyboard.press("Escape");
      assert.equal(await page.locator("dialog[open]").count(), 0, `${route} Escape closes image`);
      assert.equal(await imageButton.evaluate(node => node === document.activeElement), true, `${route} restores keyboard focus`);
    }
    await page.locator(".article-scroll").evaluate(node => { node.scrollTop = 0; });
    await page.locator("body").click({ position: { x: 5, y: 100 } });
    await page.screenshot({ path: `${output}/${route.replaceAll("/", "")}-cover-desktop.png` });
    await page.locator(".study-gallery").evaluate(node => node.scrollIntoView({ block: "start" }));
    await page.locator("body").click({ position: { x: 5, y: 100 } });
    await page.screenshot({ path: `${output}/${route.replaceAll("/", "")}-detail-desktop.png` });
  }
  await page.goto(`${origin}/city-3d`, { waitUntil: "networkidle" });
  const divider = page.locator(".compare").first();
  await divider.getByRole("slider").focus();
  await page.keyboard.press("End");
  assert.equal(await divider.evaluate(node => node.style.getPropertyValue("--at")), "100%", "comparison divider follows the keyboard");
  assert.equal(fullCaptures, 9, "nine UI projects retain large original interface captures");

  for (const width of [320, 390, 768, 1440, 2048]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of ["/", ...links]) {
      await page.goto(`${origin}${route}`, { waitUntil: "networkidle" });
      if (route === "/") await page.locator(".home-root.intro-ready").waitFor({ state: "visible" });
      const fits = await page.locator("#home-scroll, .article-scroll").evaluate((node) => node.scrollWidth <= node.clientWidth + 1);
      assert.equal(fits, true, `${route} overflows at ${width}px`);
      if (route !== "/") {
        for (const visual of await page.locator(".study-visual, .study-screen-spread, .study-hero, .study-embed iframe").all()) {
          await visual.scrollIntoViewIfNeeded();
          const bounds = await visual.boundingBox();
          assert.ok(bounds.x >= -1 && bounds.x + bounds.width <= width + 1, `${route} visual outside screen at ${width}px`);
        }
        if (width === 390) {
          await page.locator(".study-chapter, .study-post-section, .study-handpick section, .study-ppe-motion .study-hero, .study-embed iframe").first().evaluate(node => node.scrollIntoView({ block: "start" }));
          await page.screenshot({ path: `${output}/${route.replaceAll("/", "")}-detail-mobile.png` });
        }
      }
    }
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(origin, { waitUntil: "networkidle" });
  await page.locator(".home-root.intro-ready").waitFor({ state: "visible" });
  for (const card of await page.locator(".project-card-gallery, .project-row").all()) {
    await card.scrollIntoViewIfNeeded();
    await card.locator("img").evaluateAll(nodes => Promise.all(nodes.map(node => node.decode())));
  }
  await page.locator("#work").evaluate((node) => node.scrollIntoView({ block: "start" }));
  await page.screenshot({ path: `${output}/projects-mobile.png` });
  await page.locator(".project-card-gallery").first().evaluate((node) => node.scrollIntoView({ block: "start" }));
  await page.screenshot({ path: `${output}/featured-mobile.png` });
  await page.keyboard.press("d");
  assert.equal(await page.locator("html.dark").count(), 1);
  await page.screenshot({ path: `${output}/projects-dark-mobile.png` });
  assert.deepEqual(errors, [], "browser errors");
  for (const route of links) {
    await page.goto(`${origin}${route}`, { waitUntil: "networkidle" });
    assert.equal(await page.locator("html.dark").count(), 1, `${route} dark theme`);
    assert.equal(await page.locator(".article-scroll").evaluate(node => node.scrollWidth <= node.clientWidth + 1), true, `${route} dark mobile overflow`);
    assert.equal(await page.locator('img[src*="-system.webp"]').count(), 0, `${route} old generated editorial image`);
  }
  await page.goto(`${origin}/splendor`, { waitUntil: "networkidle" });
  await page.locator(".study-essay, .study-gallery").first().evaluate(node => node.scrollIntoView({ block: "start" }));
  await page.screenshot({ path: `${output}/splendor-gallery-dark-mobile.png` });
  assert.deepEqual(errors, [], "browser errors after dark-mode routes");
  const motion = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  for (const slug of ["city-3d", "poreia", "ppe-motion"]) {
    await motion.goto(`${origin}/${slug}`, { waitUntil: "networkidle" });
    if (slug === "poreia") {
      assert.equal(await motion.locator(".study-hero video, .study-screen-spread video[controls]").count(), 2);
      assert.equal(await motion.getByRole("slider", { name: "Divider between Before and After" }).count(), 1);
    }
    for (const video of await motion.locator("video").all()) {
      await video.evaluate(node => node.scrollIntoView({ block: "center" }));
      await motion.waitForFunction(node => !node.paused && node.currentTime > 0, await video.elementHandle(), { timeout: 15000 });
    }
  }
  await motion.close();
  const result = { caseStudies: links.length, covers: covers.length, fullCaptures, visualPanels: links.length * 4 + fullCaptures, widths: [320, 390, 768, 1440, 2048], imageDialogs: "passed", compactHeaders: "passed", productFirst: "passed", expandableNotes: "passed", keyboardReplay: "passed", reducedMotion: "passed", darkMode: "passed", errors };
  await fs.writeFile(`${output}/visual-verification.json`, JSON.stringify(result, null, 2));
  console.log(JSON.stringify(result, null, 2));
} finally {
  await browser.close();
}
