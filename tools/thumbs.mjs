// Screenshots every ready format x art style cover into img/thumbs/<format>.<art>.jpg (first colourway).
import { createRequire } from "module";
import { execFileSync } from "child_process";
import fs from "fs";
import os from "os";
import crypto from "crypto";
const require = createRequire("/Users/sahil.chalke/chalkesahil.ai/noball-tracker/package.json");
const { chromium } = require("playwright-core");
const { READY } = await import("../js/formats/list.js");
const { ART_IDS } = await import("../js/artstyles.js");
const base = process.argv[2] || "http://localhost:4191";
const only = process.argv.slice(3);
const SLOW = ["diya", "jewelbox", "kite", "polaroid", "popup", "terminal", "train", "truck"];
const b = await chromium.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" });
const ctx = await b.newContext({ viewport: { width: 390, height: 664 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
// Chrome here can't reach Google Fonts reliably, so fonts are fetched by Node and served from a cache.
const FC = `${os.tmpdir()}/nimantran-fontcache`; fs.mkdirSync(FC, { recursive: true });
await ctx.route(/fonts\.(googleapis|gstatic)\.com/, async (route) => {
  const u = route.request().url(), k = `${FC}/${crypto.createHash("md5").update(u).digest("hex")}`;
  try {
    if (!fs.existsSync(k)) { const r = await fetch(u, { signal: AbortSignal.timeout(40000), headers: { "user-agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36" } }); fs.writeFileSync(k, Buffer.from(await r.arrayBuffer())); fs.writeFileSync(`${k}.t`, r.headers.get("content-type") || ""); }
    await route.fulfill({ body: fs.readFileSync(k), contentType: fs.readFileSync(`${k}.t`, "utf8"), headers: { "access-control-allow-origin": "*" } });
  } catch { await route.abort(); }
});
await ctx.route(/maps\.google|google\.com\/maps/, (r) => r.fulfill({ body: "" }));
const p = await ctx.newPage();
fs.mkdirSync("img/thumbs", { recursive: true });
for (const f of READY.filter((x) => !only.length || only.includes(x.id))) {
  for (const a of ART_IDS) {
    await p.goto(`${base}/?to=Rohan&theme=${f.id}.${a}`, { waitUntil: "load", timeout: 60000 });
    await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(f.id === "newspaper" ? 1700 : SLOW.includes(f.id) ? 4200 : 1100);
    const tmp = `${os.tmpdir()}/thumb-${f.id}.${a}.png`;
    await p.screenshot({ path: tmp });
    execFileSync("ffmpeg", ["-nostdin", "-loglevel", "error", "-y", "-i", tmp, "-vf", "scale=234:-2:flags=lanczos", "-q:v", "6", `img/thumbs/${f.id}.${a}.jpg`]);
    fs.unlinkSync(tmp);
  }
  console.log("thumbs", f.id);
}
await b.close();
