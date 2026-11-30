import { createRequire } from "module";
const require = createRequire("/Users/sahil.chalke/chalkesahil.ai/noball-tracker/package.json");
const { chromium, devices } = require("playwright-core");
const b = await chromium.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" });
const p = await (await b.newContext({ ...devices["iPhone 13"] })).newPage();
p.on("pageerror", (e) => console.log("ERR", e.message, e.stack?.split("\n")[1]));
p.on("console", (m) => console.log("console", m.type(), m.text()));
await p.goto(process.argv[2], { waitUntil: "load", timeout: 60000 }); await p.waitForTimeout(2000);
await b.close();
