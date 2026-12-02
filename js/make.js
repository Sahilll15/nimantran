import { DEMO, encodeConfig } from "./config.js";
import { READY, ART, ART_IDS, colours, parseDesign, designId, totalDesigns, DEFAULT_DESIGN, fmt } from "./design.js";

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

const STATUS = { up: "Uploading", ok: "Saved, travels with every link", local: "Only on this device (upload failed)" };
function drawStory() {
  const list = state.story || [];
  $("story").innerHTML = list.map((s, i) => `
    <figure class="ph-item">
      <div class="ph-frame" data-focus="${i}" title="Tap the faces to set the focus point">
        <img src="${esc(s.img)}" alt="" style="object-position:${esc(s.pos || "50% 40%")}">
        <i class="ph-dot" style="left:${esc((s.pos || "50% 40%").split(" ")[0])};top:${esc((s.pos || "50% 40%").split(" ")[1])}"></i>
      </div>
      <input data-cap="${i}" value="${esc(s.caption)}" placeholder="Caption" maxlength="60">
      <span class="ph-status ${s.state || "ok"}">${s.img.startsWith("img/") ? "Demo photo" : STATUS[s.state || "ok"]}</span>
      <span class="row ph-tools">
        <button type="button" class="x" data-mv="${i}:-1" ${i ? "" : "disabled"} aria-label="Move earlier">Earlier</button>
        <button type="button" class="x" data-mv="${i}:1" ${i < list.length - 1 ? "" : "disabled"} aria-label="Move later">Later</button>
        <button type="button" class="x" data-rm="${i}">Remove</button>
      </span>
    </figure>`).join("");
}
$("story").addEventListener("click", (e) => {
  const f = e.target.closest("[data-focus]");
  if (!f) return;
  const r = f.getBoundingClientRect(), item = state.story[+f.dataset.focus];
  const x = Math.round(((e.clientX - r.left) / r.width) * 100), y = Math.round(((e.clientY - r.top) / r.height) * 100);
  item.pos = `${Math.min(100, Math.max(0, x))}% ${Math.min(100, Math.max(0, y))}%`;
  drawStory(); changed();
});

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
  if (b.dataset.mv) { const [i, dir] = b.dataset.mv.split(":").map(Number); const l = state.story; [l[i], l[i + dir]] = [l[i + dir], l[i]]; drawStory(); changed(); }
});

$("photos").addEventListener("change", async (e) => {
  state.story = (state.story || []).filter((s) => !s.img.startsWith("img/"));
  const files = [...e.target.files].slice(0, 6 - state.story.length);
  e.target.value = "";
  for (const f of files) {
    let blob;
    try { blob = await shrink(f); } catch { toast("That file isn't a photo we can read"); continue; }
    const item = { img: URL.createObjectURL(blob), caption: "", pos: "50% 40%", state: "up" };
    state.story.push(item); drawStory();
    upload(blob).then((url) => { item.img = url; item.state = "ok"; }).catch(async () => { item.img = await toDataUrl(blob); item.state = "local"; })
      .finally(() => { drawStory(); changed(); });
  }
});

async function upload(blob) {
  const r = await fetch("/api/photo", { method: "POST", headers: { "content-type": blob.type }, body: blob });
  if (!r.ok) throw new Error((await r.json().catch(() => ({}))).error || r.statusText);
  return (await r.json()).url;
}
const toDataUrl = (blob) => new Promise((res) => { const fr = new FileReader(); fr.onload = () => res(fr.result); fr.readAsDataURL(blob); });

// Longest side 1400 px, JPEG, stepped down until it fits the 900 KB upload limit.
function shrink(file) {
  return new Promise((res, rej) => {
    const img = new Image();
    img.onload = async () => {
      const s = Math.min(1, 1400 / Math.max(img.width, img.height));
      const c = document.createElement("canvas");
      c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(img.src);
      for (const q of [0.82, 0.72, 0.6, 0.5]) {
        const b = await new Promise((r) => c.toBlob(r, "image/jpeg", q));
        if (b && b.size < 880_000) return res(b);
      }
      rej(new Error("too big"));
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

const linkCfg = () => ({ ...state, waMsg: undefined, story: (state.story || []).filter((s) => /^(https:|img\/)/.test(s.img)).map(({ img, caption, pos }) => ({ img, caption, pos })) });
const shortIds = new Map();
// Short id from the server; falls back to the long hash link if the upload fails.
async function shortId(cfg) {
  const body = JSON.stringify(cfg);
  if (!shortIds.has(body)) shortIds.set(body, fetch("/api/invite", { method: "POST", body }).then((r) => (r.ok ? r.json() : Promise.reject(r.status))).then((j) => j.id).catch(() => null));
  return shortIds.get(body);
}
async function inviteUrl(name) {
  const u = new URL("/", location.origin);
  const cfg = linkCfg();
  const id = await shortId(cfg);
  if (id) u.searchParams.set("i", id);
  if (name) u.searchParams.set("to", name);
  if (!id) u.hash = "i=" + (await encodeConfig(cfg));
  return u.toString();
}
const DEFAULT_MSG = "{name}, {groom} and {bride} are getting married and want you there. Open your invite: {link}";
const fillMsg = (tpl, name, url) => {
  const t = (tpl || DEFAULT_MSG).replace(/\{(name|groom|bride|link)\}/g, (_, k) => ({ name, groom: state.groom, bride: state.bride, link: url }[k]));
  return /\{link\}/.test(tpl || DEFAULT_MSG) ? t : `${t} ${url}`;
};

async function drawGuests() {
  const names = $("guests").value.split("\n").map((s) => s.trim()).filter(Boolean).slice(0, 300);
  const local = (state.story || []).filter((s) => s.state === "local").length;
  $("linkNote").textContent = local ? `${local} photo${local > 1 ? "s" : ""} didn't upload, so ${local > 1 ? "they stay" : "it stays"} out of the links. Download the file to keep ${local > 1 ? "them" : "it"}, or try adding ${local > 1 ? "them" : "it"} again.` : "";
  const rows = await Promise.all(names.map(async (n) => {
    const url = await inviteUrl(n);
    const msg = fillMsg(state.waMsg, n, url);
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
  const d = parseDesign(state.theme || DEFAULT_DESIGN), c = colours(d.format).find((x) => x.id === d.colour);
  return `"${fmt(d.format).name}" style invite with ${ART[d.art].name.toLowerCase()} artwork in ${c.name} colours (${c.swatch.join(", ")}).`;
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

let fFmt = "", fArt = "";
function drawGallery() {
  const cur = parseDesign(state.theme || DEFAULT_DESIGN);
  // With no filter, one card per style so the first screen shows 39 different invites.
  const cards = !fFmt && !fArt ? READY.map((f) => ({ f, a: cur.format === f.id ? cur.art : "mandala" }))
    : READY.flatMap((f) => ART_IDS.map((a) => ({ f, a }))).filter((x) => (!fFmt || x.f.id === fFmt) && (!fArt || x.a === fArt));
  $("designCount").textContent = `${READY.length} invite styles x ${ART_IDS.length} art styles x 9 colours = ${totalDesigns().toLocaleString("en-IN")} designs`;
  $("gallery").innerHTML = cards.map(({ f, a }) => {
    const on = cur.format === f.id && cur.art === a;
    return `<button type="button" class="card" data-pick="${f.id}.${a}" aria-pressed="${on}" title="${esc(f.name)}, ${esc(ART[a].name)}">
      <img loading="lazy" src="/img/thumbs/${f.id}.${a}.jpg" alt="" onerror="this.replaceWith(Object.assign(document.createElement('span'),{className:'noimg',textContent:'${esc(f.name)}'}))">
      <span class="m-label"><b>${esc(f.name)}</b>${esc(ART[a].name)}</span></button>`;
  }).join("") || `<p class="help">Nothing matches. Clear a filter.</p>`;
  const chip = (id, label, on) => `<button type="button" class="chip" data-f="${id}" aria-pressed="${on}">${esc(label)}</button>`;
  $("paletteChips").innerHTML = chip("f:", "All styles", !fFmt) + READY.map((f) => chip("f:" + f.id, f.name, fFmt === f.id)).join("");
  $("styleChips").innerHTML = chip("a:", "All art", !fArt) + ART_IDS.map((a) => chip("a:" + a, ART[a].name, fArt === a)).join("");
  $("colourRow").innerHTML = `<span class="cr-label">${esc(fmt(cur.format).name)}, ${esc(ART[cur.art].name)}. Colour:</span>` + colours(cur.format).map((c) =>
    `<button type="button" class="sw" data-colour="${c.id}" aria-pressed="${c.id === cur.colour}" title="${esc(c.name)}" style="background:linear-gradient(135deg, ${c.swatch[0]} 50%, ${c.swatch[1]} 50%)"><span class="sr">${esc(c.name)}</span></button>`).join("");
}
document.querySelector(".designs").addEventListener("click", (e) => {
  const c = e.target.closest("[data-f]");
  if (c) { const [k, v] = c.dataset.f.split(":"); if (k === "f") fFmt = v; else fArt = v; drawGallery(); return; }
  const cur = parseDesign(state.theme || DEFAULT_DESIGN);
  const card = e.target.closest("[data-pick]");
  if (card) { const [f, a] = card.dataset.pick.split("."); state.theme = designId(parseDesign(`${f}.${a}.${f === cur.format ? cur.colour : ""}`)); if (!fFmt && !fArt) fFmt = f; }
  const sw = e.target.closest("[data-colour]");
  if (sw) state.theme = designId({ ...cur, colour: sw.dataset.colour });
  if (card || sw) { drawGallery(); changed(); }
});

fill();
drawGallery();
drawGuests();
