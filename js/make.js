import { DEMO, encodeConfig } from "./config.js";
import { THEMES, PALETTES, STYLES, FONTS, themeVars, fontHref, getTheme, DEFAULT_THEME } from "./themes.js";

const PRESETS = {
  Roka: { dress: "Pastels", colors: ["#F7C6D9", "#C9E4DE"] },
  Haldi: { dress: "Yellow and white", colors: ["#F6C21C", "#FFFDF5"] },
  Mehendi: { dress: "Greens and florals", colors: ["#2F8F4E", "#F49AC1"] },
  Sangeet: { dress: "Sparkle and sequins", colors: ["#1B1F5E", "#C9A24A"] },
  Wedding: { dress: "Ivory and gold", colors: ["#FFF4DE", "#C9A24A"] },
  Reception: { dress: "Indo-western", colors: ["#B3122E", "#0F3D3E"] },
};
const KEY = "nimantran-draft";
const form = document.getElementById("form");
const pv = document.getElementById("pv");
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

let state = load();

function load() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    if (s && s.groom !== undefined) return s;
  } catch {}
  return structuredClone(DEMO);
}

function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { toast("Photos are too big to keep as a draft; the rest is saved"); try { localStorage.setItem(KEY, JSON.stringify({ ...state, story: [] })); } catch {} }
}

function fill() {
  for (const el of form.elements) if (el.name && el.name in state && el.type !== "file") el.value = state[el.name] ?? "";
  drawEvents();
  drawStory();
}

function drawEvents() {
  $("events").innerHTML = state.events.map((e, i) => `
    <div class="ev" data-i="${i}">
      <div class="two">
        <label>Function<input data-k="name" value="${esc(e.name)}" maxlength="30"></label>
        <label>Date and time<input type="datetime-local" data-k="when" value="${esc(e.when)}"></label>
      </div>
      <label>Venue<input data-k="venue" value="${esc(e.venue)}" maxlength="120"></label>
      <div class="two">
        <label>Dress code<input data-k="dress" value="${esc(e.dress)}" maxlength="40"></label>
        <div class="colors">Colours
          <input type="color" data-c="0" value="${esc(e.colors?.[0] || "#F4A300")}" aria-label="Colour 1">
          <input type="color" data-c="1" value="${esc(e.colors?.[1] || "#FFF4DE")}" aria-label="Colour 2">
          <button type="button" class="x" data-del="${i}">Remove</button>
        </div>
      </div>
    </div>`).join("");
  $("presets").innerHTML = Object.keys(PRESETS).map((k) => `<button type="button" class="btn ghost small" data-add="${k}">+ ${k}</button>`).join("");
}

function drawStory() {
  $("story").innerHTML = (state.story || []).map((s, i) => `
    <figure>
      <img src="${esc(s.img)}" alt="">
      <input data-cap="${i}" value="${esc(s.caption)}" placeholder="Caption" maxlength="60">
      <button type="button" class="x" data-rm="${i}">Remove</button>
    </figure>`).join("");
}

form.addEventListener("input", (e) => {
  const el = e.target;
  const ev = el.closest(".ev");
  if (ev) {
    const item = state.events[+ev.dataset.i];
    if (el.dataset.k) item[el.dataset.k] = el.value;
    if (el.dataset.c) { item.colors = item.colors || ["#F4A300", "#FFF4DE"]; item.colors[+el.dataset.c] = el.value; }
  } else if (el.dataset.cap !== undefined) {
    state.story[+el.dataset.cap].caption = el.value;
  } else if (el.name && el.name in state) {
    state[el.name] = el.value;
  }
  changed();
});

form.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.add) {
    const last = state.events.at(-1);
    state.events.push({ name: b.dataset.add, when: last?.when || state.wedding, venue: last?.venue || state.venue, ...structuredClone(PRESETS[b.dataset.add]) });
    drawEvents(); changed();
  }
  if (b.dataset.del !== undefined) { state.events.splice(+b.dataset.del, 1); drawEvents(); changed(); }
  if (b.dataset.rm !== undefined) { state.story.splice(+b.dataset.rm, 1); drawStory(); changed(); }
});

$("photos").addEventListener("change", async (e) => {
  const files = [...e.target.files].slice(0, 6 - (state.story || []).length);
  state.story = (state.story || []).filter((s) => s.img.startsWith("data:"));
  for (const f of files) state.story.push({ img: await shrink(f), caption: "" });
  e.target.value = "";
  drawStory(); changed();
});

function shrink(file) {
  return new Promise((res, rej) => {
    const img = new Image();
    img.onload = () => {
      const s = Math.min(1, 720 / Math.max(img.width, img.height));
      const c = document.createElement("canvas");
      c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(img.src);
      res(c.toDataURL("image/jpeg", 0.78));
    };
    img.onerror = rej;
    img.src = URL.createObjectURL(file);
  });
}

let t;
function changed() {
  clearTimeout(t);
  t = setTimeout(() => { save(); push(); drawGuests(); }, 250);
}

function push() {
  pv.contentWindow?.postMessage({ type: "nimantran", cfg: state }, location.origin);
}
pv.addEventListener("load", push);

const linkCfg = () => ({ ...state, story: (state.story || []).filter((s) => !s.img.startsWith("data:")) });
async function inviteUrl(name) {
  const u = new URL("/", location.origin);
  if (name) u.searchParams.set("to", name);
  u.hash = "i=" + (await encodeConfig(linkCfg()));
  return u.toString();
}

async function drawGuests() {
  const names = $("guests").value.split("\n").map((s) => s.trim()).filter(Boolean).slice(0, 300);
  const hasLocalPhotos = (state.story || []).some((s) => s.img.startsWith("data:"));
  $("linkNote").textContent = hasLocalPhotos ? "Links carry everything except your uploaded photos. Download the file to share it with photos." : "";
  const rows = await Promise.all(names.map(async (n) => {
    const url = await inviteUrl(n);
    const msg = `${n}, ${state.groom} and ${state.bride} are getting married and want you there. Open your invite: ${url}`;
    return `<li><span>${esc(n)}</span><span class="row">
      <button type="button" class="btn ghost small" data-copy="${esc(url)}">Copy</button>
      <a class="btn wa small" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(msg)}">WhatsApp</a></span></li>`;
  }));
  $("guestLinks").innerHTML = rows.join("");
}
$("guests").addEventListener("input", changed);
$("guestLinks").addEventListener("click", (e) => {
  const b = e.target.closest("[data-copy]");
  if (b) copy(b.dataset.copy, "Link copied");
});

$("copyLink").onclick = async () => copy(await inviteUrl(""), "Invite link copied");

$("download").onclick = () => {
  const data = JSON.stringify(state).replace(/</g, "\\u003c");
  const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(state.groom)} &amp; ${esc(state.bride)}</title><base href="${location.origin}/">
<link href="https://fonts.googleapis.com/css2?family=Mukta:wght@400;500;700&family=Rozha+One&display=swap" rel="stylesheet">
<link rel="stylesheet" href="css/invite.css"></head>
<body><div id="app" class="app"></div><script>window.__INVITE__=${data};</script><script type="module" src="js/invite.js"></script></body></html>`;
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([html], { type: "text/html" }));
  a.download = `${state.groom}-${state.bride}-invite.html`.replace(/\s+/g, "-");
  a.click();
  toast("Downloaded. Open it on any phone, or drop it on vercel.com/drop to host it.");
};

$("copyPrompt").onclick = () => copy(promptText(), "Prompt copied. Paste it into Claude with your photos.");

function promptText() {
  const s = state;
  const evs = s.events.map((e) => `- ${e.name}: ${e.when.replace("T", " ")}, ${e.venue}. Dress code: ${e.dress} (${(e.colors || []).join(", ")})`).join("\n");
  return `Build a single-file interactive wedding invite website (HTML, CSS and JS in one file) for phones.

Couple: ${s.groom} and ${s.bride}
Families: ${s.groomFamily}; ${s.brideFamily}
Wedding: ${s.wedding.replace("T", " ")} IST in ${s.city}, at ${s.venue}
Functions:
${evs}
RSVP on WhatsApp to ${s.rsvpPhone || "[my number]"} by ${s.rsvpBy}
Closing line: ${s.note}

What guests should be able to do:
1. Tap to open a pair of carved wooden doors that swing apart in 3D.
2. Scratch a gold foil card with a finger to reveal the date, with marigold petals bursting when it clears.
3. See a live countdown and add every function to their calendar (.ics).
4. Scroll a timeline of functions, each with date, venue, a Directions button for Google Maps and dress-code colour dots.
5. Flick through a stack of polaroid photos of us (I've attached them; use them in this order).
6. See the venue on an embedded Google Map.
7. RSVP with name, yes/no/maybe, number of guests and which functions, sent as a WhatsApp message to my number.
8. Switch between English and Hindi.
If the link has ?to=Name, greet that guest by name on the doors.

Look: ${lookLine()} A marigold toran along the top, Mukta for body text. Respect reduced motion.`;
}

function lookLine() {
  const t = getTheme(state.theme || DEFAULT_THEME); const v = themeVars(t);
  return `"${t.name}": page colours ${v["--night"]} to ${v["--peacock"]}, accent ${v["--marigold"]}, metal ${v["--gold-1"]} and ${v["--gold-2"]}, door wood ${v["--door-1"]}, seal ${v["--seal-2"]}, names in ${t.s[2]}.`;
}

async function copy(text, msg) {
  try { await navigator.clipboard.writeText(text); toast(msg); }
  catch { prompt("Copy this:", text); }
}

let tt;
function toast(msg) {
  const el = $("toast");
  el.textContent = msg; el.classList.add("on");
  clearTimeout(tt); tt = setTimeout(() => el.classList.remove("on"), 3200);
}

let fPal = "", fSty = "";
function drawGallery() {
  const list = THEMES.filter((t) => (!fPal || t.palette === fPal) && (!fSty || t.style === fSty));
  $("designCount").textContent = `${list.length} of ${THEMES.length} designs`;
  const ini = esc((state.groom || "K")[0] + " " + (state.bride || "M")[0]);
  $("gallery").innerHTML = list.map((t) => {
    const v = Object.entries(themeVars(t)).map(([k, x]) => `${k}:${String(x).replace(/"/g, "'")}`).join(";");
    return `<button type="button" class="mini" data-theme="${t.id}" aria-pressed="${t.id === (state.theme || DEFAULT_THEME)}" style="${esc(v)}" title="${esc(t.name)}">
      <span class="m-card"><span class="m-door"><i></i><b></b></span><span class="m-door"><i></i><b></b></span><span class="m-seal">${ini}</span></span>
      <span class="m-label"><b>${esc(t.paletteName)}</b>${esc(t.styleName)}</span></button>`;
  }).join("");
  const chip = (id, label, on, sw) => `<button type="button" class="chip" data-f="${id}" aria-pressed="${on}">${sw ? sw.map((c) => `<i style="background:${c}"></i>`).join("") : ""}${esc(label)}</button>`;
  $("paletteChips").innerHTML = chip("p:", "All colours", !fPal) + PALETTES.map((p) => chip("p:" + p.id, p.name, fPal === p.id, p.swatch.slice(0, 2))).join("");
  $("styleChips").innerHTML = chip("s:", "All styles", !fSty) + STYLES.map((x) => chip("s:" + x.id, x.name, fSty === x.id)).join("");
}
document.querySelector(".designs").addEventListener("click", (e) => {
  const c = e.target.closest("[data-f]");
  if (c) { const [k, v] = c.dataset.f.split(":"); if (k === "p") fPal = v; else fSty = v; drawGallery(); return; }
  const m = e.target.closest("[data-theme]");
  if (m) { state.theme = m.dataset.theme; drawGallery(); changed(); toast(`${getTheme(state.theme).name} selected`); }
});
const fl = document.createElement("link"); fl.rel = "stylesheet"; fl.href = fontHref(FONTS); document.head.appendChild(fl);

fill();
drawGallery();
drawGuests();
