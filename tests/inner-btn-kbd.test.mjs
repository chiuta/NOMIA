// NOMIA — ⚖ și ♡ din cardurile NHI sunt butoane operabile de la tastatură (role, tabindex, Enter/Space) și nu selectează cardul.
// Rulare: node tests/inner-btn-kbd.test.mjs [index.html]
import {createRequire} from "module"; import path from "path"; import {fileURLToPath} from "url";
const require = createRequire(process.env.PW_ROOT || import.meta.url); const {chromium} = require("playwright");
const HERE = path.dirname(fileURLToPath(import.meta.url));
const FILE = "file://" + path.resolve(process.argv[2] || path.join(HERE, "..", "index.html"));
let fails = 0; const check = (n, c, x) => { if (!c) fails++; console.log((c ? "  ok  " : "FAIL  ") + n + (!c && x !== undefined ? " -> " + JSON.stringify(x) : "")); };
const b = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || undefined, args: ["--no-sandbox"]});
const ctx = await b.newContext({viewport: {width: 1280, height: 900}, serviceWorkers: "block", locale: "en-US"}); await ctx.route(/^https?:/, r => r.abort());
const p = await ctx.newPage(); const errs = []; p.on("pageerror", e => errs.push(String(e)));
await p.goto(FILE); await p.waitForTimeout(6500);
const sel = "#kbd-host .nhi-btn:has(.ni-fav)";
await p.waitForFunction(() => typeof renderNHI === "function" && typeof NHI_DATA !== "undefined", null, {timeout: 30000});
await p.evaluate(() => { let h = document.getElementById("kbd-host"); if (!h) { h = document.createElement("div"); h.id = "kbd-host"; document.body.appendChild(h); } selCat = "Toate"; renderNHI("kbd-host"); });
await p.waitForSelector("#kbd-host .nhi-btn .ni-fav", {state: "attached", timeout: 15000});
const info = await p.evaluate(s => { const c = document.querySelector(s); const f = c.querySelector(".ni-fav"); const w = c.querySelector("span[data-onclick=addToCompareStop]"); return {fr: f.getAttribute("role"), ft: f.tabIndex, wr: w.getAttribute("role"), wt: w.tabIndex, wl: w.getAttribute("aria-label"), id: c.dataset.arg, glyph: isFavorite(c.dataset.arg)}; }, sel);
check("fav+compare have role=button, tabindex=0", info.fr === "button" && info.wr === "button" && info.ft === 0 && info.wt === 0, info);
check("compare has aria-label", !!info.wl, info);
const before = await p.evaluate(() => (window.selNHI && selNHI.id) || null);
await p.evaluate(s => document.querySelector(s + " .ni-fav").focus(), sel);
await p.keyboard.press("Enter");
const after = await p.evaluate(([s]) => ({g: isFavorite(document.querySelector(s).dataset.arg), sel: (window.selNHI && selNHI.id) || null}), [sel]);
check("Enter on fav toggles favorite state", after.g !== info.glyph, after);
check("Enter on fav does not select card", after.sel === before, {before, after});
check("no page errors", errs.length === 0, errs);
await b.close(); process.exit(fails ? 1 : 0);
