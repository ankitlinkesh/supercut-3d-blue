// Screenshot the site at set scroll points and collect console errors.
// Usage: node scripts/shoot.mjs [url] [width] [height] [tag] [query]
import { chromium } from "playwright";
import { mkdirSync } from "fs";

const [url = "http://127.0.0.1:5190/", w = "1440", h = "900", tag = "desk", query = ""] = process.argv.slice(2);
const out = "test-shots";
mkdirSync(out, { recursive: true });

const browser = await chromium.launch({ args: ["--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist"] });
const page = await browser.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: 1, hasTouch: +w < 800, isMobile: +w < 800 });
const errors = [];
page.on("console", (m) => (m.type() === "error" || m.type() === "warning") && errors.push(`${m.type()}: ${m.text()}`));
page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
page.on("requestfailed", (r) => errors.push(`failed: ${r.url()}`));

const t0 = Date.now();
await page.goto(url + query, { waitUntil: "load" });
await page.waitForTimeout(2500);
console.log("loaded+2.5s in", Date.now() - t0, "ms");

// scroll points as fractions of each section, or absolute ids
const points = [
  ["00-hero", 0],
  ["01-hero-turn", "top:0.35"],
  ["02-hero-dolly", "top:0.7"],
  ["03-studio", "#studio"],
  ["04-work-head", "#work"],
  ["05-case1", "case:0"],
  ["06-case-mid", "case:0.12"],
  ["07-case3", "case:0.5"],
  ["08-case5", "case:1"],
  ["09-services", "#services"],
  ["10-kit", ".kit"],
  ["11-process", "#process"],
  ["12-process-mid", "proc:0.5"],
  ["13-media", ".md"],
  ["14-media2", ".md__grid"],
  ["15-faq", ".faq"],
  ["16-contact", "#contact"],
  ["17-footer", "footer"],
];

for (const [name, at] of points) {
  await page.evaluate(async (at) => {
    const pinRange = (sel) => {
      const el = document.querySelector(sel);
      const box = el.parentElement?.classList.contains("pin-spacer") ? el.parentElement : el;
      return { top: box.getBoundingClientRect().top + scrollY, len: box.offsetHeight - innerHeight };
    };
    let y = 0;
    if (typeof at === "number") y = at;
    else if (at.startsWith("top:")) y = (document.querySelector("#top").offsetHeight - innerHeight) * +at.slice(4);
    else if (at.startsWith("case:")) { const r = pinRange(".cs3"); y = r.top + r.len * +at.slice(5); }
    else if (at.startsWith("proc:")) { const r = pinRange(".pr__pin"); y = r.top + r.len * +at.slice(5); }
    else y = document.querySelector(at).getBoundingClientRect().top + scrollY;
    window.scrollTo(0, y);
  }, at);
  await page.waitForTimeout(1600);
  await page.screenshot({ path: `${out}/${tag}-${name}.jpg`, quality: 70, type: "jpeg" });
}

const metrics = await page.evaluate(() => ({
  docW: document.documentElement.scrollWidth,
  clientW: document.documentElement.clientWidth,
  canvases: document.querySelectorAll("canvas").length,
}));
console.log(JSON.stringify(metrics));
console.log(errors.length ? errors.join("\n") : "no console errors");
await browser.close();
