// Renders the MotionSense card loop: MSA's G1 photo beside the simulated squat, on pale MSA mint.
// Usage: node scripts/specimens/motion-sense.mjs <MSA+G1+SCBA+back.jpeg>
// Photo: https://news.msasafety.com/download/MSA+G1+SCBA+back.jpeg (© MSA Safety, not committed).
// Desktop shows the card at 16:10 and smaller screens crop it to 4:3, so everything sits inside x 120–1160.
import { spawn } from "node:child_process";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { chromium } from "playwright-core";
import sharp from "sharp";

const photo = process.argv[2];
if (!photo) throw new Error("Pass the MSA G1 SCBA (Back) photo path.");
const url = (p) => pathToFileURL(new URL(`../../${p}`, import.meta.url).pathname).href;
const OUT = new URL("../../public/project-media/specimens/motion-sense", import.meta.url).pathname;
const [W, H, FPS, SECONDS, PEAK] = [1280, 800, 30, 4.8, 120];
const frames = FPS * SECONDS;

// Knee flexion over one squat, as in components/MotionSense.tsx (trial A).
const angle = (t) => PEAK * Math.sin(Math.PI * t) ** 2;
const curve = Array.from({ length: 101 }, (_, i) => `${i * 5.92},${120 - angle(i / 100) * .9}`).join(" ");

const html = `<!doctype html><meta charset="utf-8"><style>
@font-face { font-family: tiktok; src: url(${url("public/fonts/TikTokSans.ttf")}); }
@font-face { font-family: mono; src: url("${url("public/fonts/GeistMono[wght].ttf")}"); }
* { box-sizing: border-box; margin: 0; }
body { width: ${W}px; height: ${H}px; overflow: hidden; position: relative; color: #0b3d1c; font-family: tiktok;
  background: linear-gradient(160deg, #f1f8f3, #d8ebde); }
.photo { position: absolute; left: 120px; top: 56px; width: 400px; height: 688px; border-radius: 22px; overflow: hidden; background: linear-gradient(170deg, #2a7a4b, #0d4426 62%, #0a3520);
  box-shadow: 0 34px 60px -30px #0b3d1c99, 0 0 0 1px #0b3d1c14; }
/* Screen-blend the studio photo onto MSA green so its black backdrop takes the card's hue. */
.photo img { width: 100%; height: 100%; object-fit: cover; object-position: 50% 26%; mix-blend-mode: screen; }
.photo figcaption { position: absolute; left: 28px; bottom: 26px; color: #fff; }
.photo b { display: block; font-size: 38px; font-weight: 600; letter-spacing: -.03em; }
.photo span { font-size: 22px; opacity: .72; }
.label { position: absolute; left: 576px; top: 60px; font: 500 22px mono; letter-spacing: .06em; text-transform: uppercase; color: #4a6b55; }
.figure { position: absolute; left: 560px; top: 96px; width: 340px; height: 476px; background: url(${url("public/project-media/motion-sense.webp")}) 0 0 / 700% 700%;
  filter: drop-shadow(0 18px 16px #0b3d1c2e); }
.shadow { position: absolute; left: 596px; top: 528px; width: 260px; height: 26px; border-radius: 50%; background: radial-gradient(#0b3d1c33, #0000 70%); }
.reading { position: absolute; left: 912px; top: 226px; }
.reading strong { display: block; font: 500 104px/1 mono; letter-spacing: -.06em; font-variant-numeric: tabular-nums; }
.reading span { display: block; margin-top: 12px; font-size: 32px; font-weight: 600; letter-spacing: -.02em; color: #2f5b40; }
.plot { position: absolute; left: 568px; top: 616px; width: 592px; height: 128px; border-bottom: 1.5px solid #0b3d1c38; }
.plot svg { position: absolute; inset: 0; overflow: visible; }
.cursor { position: absolute; top: 0; bottom: 0; width: 2px; margin-left: -1px; background: #0b3d1c40; }
.dot { position: absolute; width: 18px; height: 18px; margin: -9px; border-radius: 50%; background: #fff; box-shadow: 0 0 0 5px #009534, 0 6px 14px #0b3d1c40; }
</style>
<figure class="photo"><img src="${pathToFileURL(photo).href}"><figcaption><b>MSA G1 SCBA</b><span>Breathing apparatus</span></figcaption></figure>
<div class="label">Simulated squat</div>
<div class="shadow"></div><div class="figure"></div>
<div class="reading"><strong>0°</strong><span>Knee flexion</span></div>
<div class="plot"><svg viewBox="0 0 592 128" aria-hidden="true">
  <polyline points="${curve}" fill="none" stroke="#00953466" stroke-width="3" stroke-dasharray="2 7" stroke-linecap="round" />
  <polyline class="done" points="${curve}" fill="none" stroke="#009534" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
</svg><div class="cursor"></div><div class="dot"></div></div>`;

const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: true });
const page = await browser.newPage({ viewport: { width: W, height: H } });
// Loaded from a file so the page may read the local photo, sprite and fonts.
const file = path.join(await fs.mkdtemp(path.join(os.tmpdir(), "motion-sense-")), "card.html");
await fs.writeFile(file, html);
await page.goto(pathToFileURL(file).href, { waitUntil: "load" });
await page.evaluate(() => document.fonts.ready);
const length = await page.locator(".done").evaluate((line) => line.getTotalLength());

async function frameAt(t) {
  const degrees = angle(t);
  const pose = Math.round(degrees / 2.5);
  await page.evaluate(({ t, degrees, pose, length }) => {
    document.querySelector(".reading strong").textContent = `${Math.round(degrees)}°`;
    document.querySelector(".figure").style.backgroundPosition = `${pose % 7 / 6 * 100}% ${Math.floor(pose / 7) / 6 * 100}%`;
    const done = document.querySelector(".done");
    done.style.strokeDasharray = `${length * t} ${length}`;
    const point = done.getPointAtLength(length * t);
    for (const node of document.querySelectorAll(".cursor, .dot")) node.style.left = `${point.x}px`;
    document.querySelector(".dot").style.top = `${point.y}px`;
  }, { t, degrees, pose, length });
  return page.screenshot({ type: "png" });
}

const ffmpeg = spawn("ffmpeg", ["-y", "-v", "error", "-f", "image2pipe", "-framerate", String(FPS), "-i", "-",
  "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "24", "-preset", "slow", "-movflags", "+faststart", "-an", `${OUT}.mp4`], { stdio: ["pipe", "inherit", "inherit"] });
for (let i = 0; i < frames; i++) ffmpeg.stdin.write(await frameAt(i / frames));
ffmpeg.stdin.end();
await new Promise((resolve, reject) => ffmpeg.on("close", (code) => code ? reject(new Error(`ffmpeg exited ${code}`)) : resolve()));

// The poster is the deepest point of the squat: what reduced-motion readers see.
await sharp(await frameAt(.5)).webp({ quality: 82 }).toFile(`${OUT}-poster.webp`);
await browser.close();
console.log(`${OUT}.mp4 and poster, ${frames} frames at ${W}×${H}`);
