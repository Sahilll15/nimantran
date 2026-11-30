import { createRequire } from "module";
const require = createRequire("/Users/sahil.chalke/chalkesahil.ai/noball-tracker/package.json");
const { chromium, devices } = require("playwright-core");
const [base, out, ...ids] = process.argv.slice(2);
const b = await chromium.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" });
const ctx = await b.newContext({ ...devices["iPhone 13"] });
const errs = [];
for (const id of ids) {
  const p = await ctx.newPage(); p.on("pageerror", (e) => errs.push(id + ": " + e.message)); p.on("console", (m) => m.type() === "error" && errs.push(id + " console: " + m.text()));
  await p.goto(`${base}/?to=Rohan&theme=${id}`, { waitUntil: "load", timeout: 60000 }); await p.waitForTimeout(2200);
  await p.screenshot({ path: `${out}/${id}-a.png` });
  await p.click("#openBtn"); await p.waitForTimeout(700);
  await p.screenshot({ path: `${out}/${id}-b.png` });
  await p.waitForTimeout(2600);
  await p.screenshot({ path: `${out}/${id}-c.png` });
  await p.close();
}
console.log("errors", JSON.stringify(errs));
await b.close();
