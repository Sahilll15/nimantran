import { loadConfig } from "./config.js";
import { toran, palace, arch, divider, icon, mandala } from "./art.js";
import { getTheme, sky } from "./themes.js";
import { parseDesign, applyDesign, loadFormat, palette, artFor, DEFAULT_DESIGN } from "./design.js";

const T = {
  en: {
    guest: (n) => (n ? `${n}, you're invited` : "You're invited"),
    tap: "Open the doors",
    together: "Together with their families",
    and: "and",
    date: "Save the date",
    dateSub: "A gold card is hiding the day",
    eventsSub: "Every function has its own colours",
    storySub: "How it started",
    hint: "Scratch the card with your finger",
    revealed: "See you there",
    units: ["days", "hours", "mins", "secs"],
    calAll: "Add all to calendar",
    events: "The celebrations",
    wear: "Wear",
    cal: "Add to calendar",
    dir: "Directions",
    story: "Our story",
    storyHint: "Tap a photo to see the next one",
    venue: "How to reach",
    maps: "Open in Google Maps",
    rsvp: "Will you come?",
    replyBy: (d) => `Please reply by ${d}`,
    name: "Your name",
    yes: "Yes, coming", no: "Sorry, can't make it", maybe: "Not sure yet",
    count: "How many of you?",
    which: "Which functions?",
    note: "A note for the couple",
    send: "Send RSVP on WhatsApp",
    share: "Share",
    make: "Make your own invite",
    waIntro: (c) => `RSVP for ${c.groom} and ${c.bride}'s wedding`,
    lang: "हिंदी",
  },
  hi: {
    guest: (n) => (n ? `${n}, आप सादर आमंत्रित हैं` : "आप सादर आमंत्रित हैं"),
    tap: "दरवाज़े खोलिए",
    together: "अपने परिवारों के आशीर्वाद के साथ",
    and: "संग",
    date: "तारीख़ याद रखिए",
    dateSub: "सुनहरे कार्ड के नीचे छिपा है दिन",
    eventsSub: "हर दिन, नया रंग",
    storySub: "कहानी यहाँ से शुरू हुई",
    hint: "उंगली से कार्ड खुरचिए",
    revealed: "मिलते हैं वहीं",
    units: ["दिन", "घंटे", "मिनट", "सेकंड"],
    calAll: "सब कैलेंडर में जोड़ें",
    events: "उत्सव",
    wear: "पहनावा",
    cal: "कैलेंडर में जोड़ें",
    dir: "रास्ता देखें",
    story: "हमारी कहानी",
    storyHint: "अगली फ़ोटो के लिए टैप करें",
    venue: "कैसे पहुँचें",
    maps: "Google Maps में खोलें",
    rsvp: "आप आएँगे?",
    replyBy: (d) => `कृपया ${d} तक बताइए`,
    name: "आपका नाम",
    yes: "हाँ, आ रहे हैं", no: "माफ़ कीजिए, नहीं आ पाएँगे", maybe: "अभी पक्का नहीं",
    count: "कितने लोग?",
    which: "किन कार्यक्रमों में?",
    note: "जोड़े के लिए संदेश",
    send: "WhatsApp पर जवाब भेजें",
    share: "शेयर",
    make: "अपना निमंत्रण बनाइए",
    waIntro: (c) => `${c.groom} और ${c.bride} की शादी के लिए जवाब`,
    lang: "English",
  },
};

const params = new URLSearchParams(location.search);
const guestName = (params.get("to") || "").slice(0, 40);
let lang = params.get("lang") === "hi" ? "hi" : "en";
let cfg;
let opened = false;
let scratched = false;
let timer;
let theme, design, mod;

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const ist = (s) => new Date(`${s}:00+05:30`);
const locale = () => (lang === "hi" ? "hi-IN" : "en-IN");
const fmt = (s, o) => ist(s).toLocaleString(locale(), { timeZone: "Asia/Kolkata", ...o });
const hex = (c) => (/^#[0-9a-f]{3,8}$/i.test(c) ? c : "#cccccc");
const safeImg = (u) => (/^(https:\/\/|data:image\/|img\/)/.test(u || "") ? u : "");
const safePos = (p) => (/^\d{1,3}% \d{1,3}%$/.test(p || "") ? p : "50% 35%");
const mapsDir = (q) => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(q)}`;

function words(name) {
  return [...name].map((ch, i) => `<span class="w" style="--i:${i}">${ch === " " ? "&nbsp;" : esc(ch)}</span>`).join("");
}

function render() {
  const t = T[lang];
  document.documentElement.lang = lang;
  const app = document.getElementById("app");
  const w = cfg.wedding;
  const evs = cfg.events || [];
  const story = (cfg.story || []).map((s) => ({ ...s, img: safeImg(s.img) })).filter((s) => s.img || s.caption);

  const d = mod ? fdata(t) : null;
  const coverHtml = mod ? `<div class="cover fmt-${mod.id} ${opened ? "open gone" : ""}" id="gate"><div class="cover-inner">${mod.cover(d)}${/id="openBtn"/.test(mod.cover(d)) ? "" : `<button class="tap" id="openBtn">${esc(mod.openLabel || t.tap)}</button>`}</div></div>` : `
    <div class="gate ${opened ? "open" : ""}" id="gate">
      <div class="gate-inner">
        ${toran()}
        <div class="door left"><span class="panel top"></span><span class="panel bottom"></span><span class="knocker"></span></div>
        <div class="door right"><span class="panel top"></span><span class="panel bottom"></span><span class="knocker"></span></div>
        <div class="gate-copy">
          <div class="seal"><span>${esc(cfg.groom[0] || "")} ✦ ${esc(cfg.bride[0] || "")}<small>शुभ विवाह</small></span></div>
          <div class="guest">${esc(t.guest(guestName))}</div>
        </div>
        <button class="tap" id="openBtn">${t.tap}</button>
      </div>
    </div>
`;
  const heroHtml = mod ? `<header class="hero2 fmt-${mod.id}">${mod.hero(d)}</header>` : `
    <header class="hero">
      <div class="scene">${palace(sky(theme))}</div>
      <div class="frame">
        ${arch()}
        ${cfg.blessing ? `<p class="blessing">${esc(cfg.blessing)}</p>` : ""}
        <p class="together">${esc(t.together)}</p>
        <h1 class="names foil">${words(cfg.groom)}<span class="and">${t.and}</span>${words(cfg.bride)}</h1>
        <p class="families">${esc(cfg.groomFamily)}<br>${esc(cfg.brideFamily)}</p>
      </div>
    </header>`;
  app.innerHTML = `
${coverHtml}
    <canvas class="sparks" id="sparks" aria-hidden="true"></canvas>
    ${mod ? "" : `<div class="page-toran">${toran()}</div>`}
    <main>
    <div class="bar">
      <button id="langBtn" aria-label="Switch language">${t.lang}</button>
      <button id="shareBtn">${t.share}</button>
    </div>

${heroHtml}

    <section>
      <div class="paper">
        <h2>${t.date}</h2>
        <p class="sub">${esc(t.dateSub)}</p>
        <div class="scratch">
          <div class="face">
            <div class="day">${fmt(w, { weekday: "long" })}</div>
            <div class="big">${fmt(w, { day: "numeric" })}</div>
            <div class="month">${fmt(w, { month: "long", year: "numeric" })}</div>
            <div class="time">${fmt(w, { hour: "numeric", minute: "2-digit" })}, ${esc(cfg.city)}</div>
          </div>
          <canvas id="foil" class="${scratched ? "done" : ""}" aria-label="${t.hint}"></canvas>
        </div>
        <p class="hint" id="hint">${scratched ? t.revealed : t.hint}</p>
        <div class="countdown" id="cd">${t.units.map((u) => `<div><b>0</b><small>${u}</small></div>`).join("")}</div>
        <button class="btn ghost small" id="calAll">${t.calAll}</button>
      </div>
    </section>

    ${evs.length ? `<section>
      ${divider()}
      <h2 class="foil">${t.events}</h2>
      <p class="sub">${esc(t.eventsSub)}</p>
      <div class="events">
        ${evs.map((e, i) => `<article class="ev" style="--c1:${hex(e.colors?.[0])};--c2:${hex(e.colors?.[1])}">
          <div class="medal">${icon(e.name)}</div>
          <div class="when">${fmt(e.when, { weekday: "short", day: "numeric", month: "short" })}, ${fmt(e.when, { hour: "numeric", minute: "2-digit" })}</div>
          <h3>${esc(e.name)}</h3>
          <div class="where">${esc(e.venue)}</div>
          ${e.dress ? `<div class="dress">${(e.colors || []).map((c) => `<i style="background:${hex(c)}"></i>`).join("")}<span>${t.wear}: ${esc(e.dress)}</span></div>` : ""}
          <div class="row">
            <button class="btn small" data-cal="${i}">${t.cal}</button>
            <a class="btn ghost small" href="${mapsDir(e.venue)}" target="_blank" rel="noopener">${t.dir}</a>
          </div>
        </article>`).join("")}
      </div>
    </section>` : ""}

    ${story.length ? `<section>
      ${divider()}
      <h2 class="foil">${t.story}</h2>
      <p class="sub">${esc(t.storySub)}</p>
      <div class="stack" id="stack">
        ${story.map((s, i) => `<figure class="polaroid" data-i="${i}">
          <div class="ph" style="${s.img ? `background-image:url('${esc(s.img)}');background-position:${esc(safePos(s.pos))}` : ""}">${s.img ? "" : esc(cfg.groom[0] + cfg.bride[0])}</div>
          <p>${esc(s.caption)}</p>
        </figure>`).join("")}
      </div>
      <p class="hint">${t.storyHint}</p>
    </section>` : ""}

    <section>
      ${divider()}
      <h2 class="foil">${t.venue}</h2>
      <p class="sub">${esc(cfg.venue)}</p>
      <div class="map-frame"><iframe class="map" loading="lazy" title="Map" src="https://maps.google.com/maps?q=${encodeURIComponent(cfg.venue)}&z=14&output=embed"></iframe></div>
      <a class="btn" href="${mapsDir(cfg.venue)}" target="_blank" rel="noopener">${t.maps}</a>
    </section>

    <section>
      <div class="paper">
      <h2>${t.rsvp}</h2>
      ${cfg.rsvpBy ? `<p class="sub">${t.replyBy(fmt(cfg.rsvpBy + "T12:00", { day: "numeric", month: "long" }))}</p>` : ""}
      <form class="rsvp" id="rsvp">
        <label class="f">${t.name}<input type="text" name="name" required maxlength="60" value="${esc(guestName)}" autocomplete="name"></label>
        <div class="choice" role="radiogroup">
          ${["yes", "maybe", "no"].map((k, i) => `<input type="radio" name="att" id="att-${k}" value="${k}" ${i === 0 ? "checked" : ""}><label for="att-${k}">${t[k]}</label>`).join("")}
        </div>
        <div class="f">${t.count}
          <div class="stepper"><button type="button" data-step="-1" aria-label="Fewer">−</button><output id="count">1</output><button type="button" data-step="1" aria-label="More">+</button></div>
        </div>
        ${evs.length ? `<div class="f">${t.which}<div class="choice">${evs.map((e, i) => `<input type="checkbox" name="ev" id="ev-${i}" value="${esc(e.name)}" checked><label for="ev-${i}">${esc(e.name)}</label>`).join("")}</div></div>` : ""}
        <label class="f">${t.note}<textarea name="note" rows="2" maxlength="300"></textarea></label>
        <button class="btn wa" type="submit">${t.send}</button>
      </form>
      </div>
    </section>

    <footer>
      ${divider()}
      <p class="note">${esc(cfg.note || "")}</p>
      <p><a href="/make">${t.make}</a></p>
    </footer>
    </main>
  `;
  if (opened) app.classList.add("opened");
  wire();
}

async function setDesign(id) {
  design = parseDesign(id);
  mod = await loadFormat(design.format);
  theme = getTheme(`${design.colour}-haveli`);
  await applyDesign(design, mod);
}

const str = (v) => (typeof v === "string" ? v : v == null ? "" : String(v));
// Link data is untrusted: every field reaching a format is a plain string.
function cleanConfig(c) {
  const out = { ...c };
  for (const k of ["groom", "bride", "groomFamily", "brideFamily", "city", "venue", "note", "blessing", "rsvpPhone", "rsvpBy", "wedding", "theme"]) out[k] = str(c[k]).slice(0, 200);
  out.events = (Array.isArray(c.events) ? c.events : []).slice(0, 12).map((e) => ({ name: str(e?.name).slice(0, 40), when: str(e?.when).slice(0, 20), venue: str(e?.venue).slice(0, 160), dress: str(e?.dress).slice(0, 60), colors: (Array.isArray(e?.colors) ? e.colors : []).map(str).slice(0, 2) }));
  out.story = (Array.isArray(c.story) ? c.story : []).slice(0, 6).map((p) => ({ img: str(p?.img), caption: str(p?.caption).slice(0, 80), pos: str(p?.pos) }));
  return out;
}

function fdata(t) {
  const w = cfg.wedding, sur = (s) => (String(s || "").trim().split(/\s+/).pop() || "").replace(/[^\p{L}'-]/gu, "") || "our";
  const story = (cfg.story || []).filter((s) => safeImg(s.img));
  return {
    e: esc, t, groom: cfg.groom, bride: cfg.bride, gi: (cfg.groom || "?")[0], bi: (cfg.bride || "?")[0], guest: guestName, you: guestName || "you",
    weekday: fmt(w, { weekday: "long" }), day: fmt(w, { day: "numeric" }), month: fmt(w, { month: "long" }), monthShort: fmt(w, { month: "short" }),
    mm: String(ist(w).getUTCMonth() + 1).padStart(2, "0"), year: fmt(w, { year: "numeric" }), time: fmt(w, { hour: "numeric", minute: "2-digit" }),
    city: cfg.city || "", venue: cfg.venue || "", groomFamily: cfg.groomFamily || "", brideFamily: cfg.brideFamily || "",
    surnames: [sur(cfg.groomFamily), sur(cfg.brideFamily)], photo: story[0] ? safeImg(story[0].img) : "", photoPos: safePos(story[0]?.pos),
    events: (cfg.events || []).map((e) => ({ name: e.name, short: fmt(e.when, { day: "numeric", month: "short" }) })),
    art: artFor(design, palette(design)),
  };
}

function wire() {
  const t = T[lang];
  document.getElementById("openBtn").onclick = openDoors;
  if (mod?.mount) mod.mount(document.getElementById("gate"), fdata(t));
  document.getElementById("langBtn").onclick = () => { lang = lang === "en" ? "hi" : "en"; render(); };
  document.getElementById("shareBtn").onclick = share;
  document.getElementById("calAll").onclick = () => downloadIcs(cfg.events?.length ? cfg.events : [{ name: "Wedding", when: cfg.wedding, venue: cfg.venue }]);
  document.querySelectorAll("[data-cal]").forEach((b) => (b.onclick = () => downloadIcs([cfg.events[+b.dataset.cal]])));
  setupScratch();
  setupStack();
  sparks();
  setupRsvp(t);
  tick();
  clearInterval(timer);
  timer = setInterval(tick, 1000);
}

function openDoors() {
  if (opened) return;
  opened = true;
  const gate = document.getElementById("gate");
  gate.classList.add("open");
  if (mod) { mod.onOpen?.(gate, fdata(T[lang])); setTimeout(() => gate.classList.add("gone"), mod.openMs || 1800); }
  const app = document.getElementById("app");
  app.classList.add("opened");
  setTimeout(() => app.classList.add("settled"), 2600);
  navigator.vibrate?.(30);
}

function tick() {
  const el = document.getElementById("cd");
  if (!el) return;
  let s = Math.max(0, Math.floor((ist(cfg.wedding) - Date.now()) / 1000));
  const parts = [Math.floor(s / 86400), Math.floor((s % 86400) / 3600), Math.floor((s % 3600) / 60), s % 60];
  el.querySelectorAll("b").forEach((b, i) => (b.textContent = parts[i]));
}

function setupScratch() {
  const c = document.getElementById("foil");
  if (!c || scratched) return;
  const r = c.getBoundingClientRect();
  const dpr = Math.min(2, devicePixelRatio || 1);
  c.width = r.width * dpr;
  c.height = r.height * dpr;
  const g = c.getContext("2d", { willReadFrequently: true });
  const grad = g.createLinearGradient(0, 0, c.width, c.height);
  grad.addColorStop(0, "#A8812F");
  grad.addColorStop(0.45, "#F3DC85");
  grad.addColorStop(0.55, "#E2C266");
  grad.addColorStop(1, "#8C6A22");
  g.fillStyle = grad;
  g.fillRect(0, 0, c.width, c.height);
  for (let i = 0; i < 900; i++) {
    g.fillStyle = `rgba(${Math.random() < 0.5 ? "255,255,255" : "90,60,10"},${Math.random() * 0.18})`;
    g.fillRect(Math.random() * c.width, Math.random() * c.height, 2 * dpr, 2 * dpr);
  }
  mandala(g, c.width / 2, c.height * 0.46, c.width * 0.44, "rgba(110,78,18,0.45)");
  mandala(g, c.width / 2 + 1, c.height * 0.46 + 1, c.width * 0.44, "rgba(255,248,210,0.35)");
  g.fillStyle = "rgba(70,45,5,0.8)";
  g.textAlign = "center";
  g.font = `${34 * dpr}px "Rozha One", serif`;
  g.fillText("शुभ मुहूर्त", c.width / 2, c.height * 0.46 + 12 * dpr);
  g.font = `${15 * dpr}px Mukta, sans-serif`;
  g.fillText("✦  ✦  ✦", c.width / 2, c.height * 0.9);

  g.globalCompositeOperation = "destination-out";
  g.lineCap = g.lineJoin = "round";
  g.lineWidth = 42 * dpr;
  let last = null;
  let moves = 0;
  const pt = (e) => { const b = c.getBoundingClientRect(); return [(e.clientX - b.left) * dpr, (e.clientY - b.top) * dpr]; };
  c.onpointerdown = (e) => { c.setPointerCapture(e.pointerId); last = pt(e); scratch(last, last); };
  c.onpointermove = (e) => {
    if (!last) { if (!(e.buttons & 1) && e.pointerType === "mouse") return; if (e.pointerType === "mouse" || e.pressure > 0) last = pt(e); else return; }
    const p = pt(e); scratch(last, p); last = p;
  };
  c.onpointerleave = () => { last = null; };
  c.onpointerup = c.onpointercancel = () => { last = null; };
  function scratch(a, b) {
    g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke();
    if (++moves % 8 === 0 && cleared() > 0.5) reveal();
  }
  function cleared() {
    const d = g.getImageData(0, 0, c.width, c.height).data;
    let n = 0, tot = 0;
    for (let i = 3; i < d.length; i += 64) { tot++; if (d[i] < 40) n++; }
    return n / tot;
  }
  function reveal() {
    if (scratched) return;
    scratched = true;
    c.classList.add("done");
    document.getElementById("hint").textContent = T[lang].revealed;
    navigator.vibrate?.([20, 40, 20]);
    petals();
  }
}

function petals() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const c = document.createElement("canvas");
  c.className = "petals";
  document.body.appendChild(c);
  c.width = innerWidth; c.height = innerHeight;
  const g = c.getContext("2d");
  const cols = ["#F4A300", "#FFC94A", "#B3122E", "#F49AC1", "#FF7A00"];
  const ps = Array.from({ length: 110 }, () => ({
    x: innerWidth / 2 + (Math.random() - 0.5) * 120, y: innerHeight * 0.45,
    vx: (Math.random() - 0.5) * 9, vy: -Math.random() * 11 - 3,
    r: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.3,
    s: 5 + Math.random() * 6, c: cols[(Math.random() * cols.length) | 0],
  }));
  const t0 = performance.now();
  (function frame(now) {
    g.clearRect(0, 0, c.width, c.height);
    for (const p of ps) {
      p.vy += 0.28; p.vx *= 0.99; p.x += p.vx + Math.sin((now + p.s * 99) / 300) * 0.6; p.y += p.vy; p.r += p.vr;
      g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.fillStyle = p.c;
      g.beginPath(); g.ellipse(0, 0, p.s, p.s * 0.55, 0, 0, Math.PI * 2); g.fill(); g.restore();
    }
    if (now - t0 < 3200) requestAnimationFrame(frame); else c.remove();
  })(t0);
}

function setupStack() {
  const stack = document.getElementById("stack");
  if (!stack) return;
  const cards = [...stack.children];
  let order = cards.map((_, i) => i);
  const tilt = [-4, 5, -8, 3, 7, -2];
  const layout = () => order.forEach((ci, pos) => {
    const el = cards[ci];
    el.style.zIndex = cards.length - pos;
    el.style.transform = `rotate(${tilt[pos % tilt.length]}deg) translateY(${pos * 6}px)`;
  });
  layout();
  const next = (dir = 1) => {
    const top = cards[order[0]];
    top.style.transform = `translateX(${dir * 120}%) rotate(${dir * 20}deg)`;
    setTimeout(() => { order.push(order.shift()); layout(); }, 260);
  };
  let x0 = null;
  cards.forEach((el) => {
    el.onpointerdown = (e) => { x0 = e.clientX; };
    el.onpointerup = (e) => {
      if (cards[order[0]] !== el || x0 === null) return;
      const dx = e.clientX - x0; x0 = null;
      next(dx < -20 ? -1 : 1);
    };
  });
}

function setupRsvp(t) {
  const form = document.getElementById("rsvp");
  const out = document.getElementById("count");
  let n = 1;
  form.querySelectorAll("[data-step]").forEach((b) => (b.onclick = () => { n = Math.min(20, Math.max(1, n + +b.dataset.step)); out.textContent = n; }));
  form.onsubmit = (e) => {
    e.preventDefault();
    const f = new FormData(form);
    const att = { yes: t.yes, no: t.no, maybe: t.maybe }[f.get("att")];
    const evs = f.getAll("ev");
    const lines = [t.waIntro(cfg), "", `${t.name}: ${f.get("name")}`, att];
    if (f.get("att") !== "no") {
      lines.push(`${t.count} ${n}`);
      if (evs.length) lines.push(`${t.which} ${evs.join(", ")}`);
    }
    if (f.get("note")) lines.push("", f.get("note"));
    const phone = String(cfg.rsvpPhone || "").replace(/\D/g, "");
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener");
  };
}

function icsDate(s) {
  return ist(s).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

function downloadIcs(events) {
  const body = events.map((e, i) => [
    "BEGIN:VEVENT",
    `UID:${Date.now()}-${i}@nimantran`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "")}`,
    `DTSTART:${icsDate(e.when)}`,
    "DURATION:PT4H",
    `SUMMARY:${e.name}: ${cfg.groom} & ${cfg.bride}`,
    `LOCATION:${(e.venue || "").replace(/[,;]/g, (m) => "\\" + m)}`,
    e.dress ? `DESCRIPTION:Dress code: ${e.dress}` : "",
    "END:VEVENT",
  ].filter(Boolean).join("\r\n")).join("\r\n");
  const ics = `BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//nimantran//invite//EN\r\n${body}\r\nEND:VCALENDAR\r\n`;
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
  a.download = `${cfg.groom}-${cfg.bride}-${events.length > 1 ? "wedding" : events[0].name}.ics`.replace(/\s+/g, "-");
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

async function share() {
  const data = { title: `${cfg.groom} & ${cfg.bride}`, text: T[lang].guest(""), url: location.href.replace(/([?&])to=[^&#]*&?/, "$1").replace(/[?&]$/, "") };
  if (navigator.share) { try { await navigator.share(data); } catch {} return; }
  window.open(`https://wa.me/?text=${encodeURIComponent(`${data.title}\n${data.url}`)}`, "_blank", "noopener");
}

function sparks() {
  const c = document.getElementById("sparks");
  if (!c || palette(design).mode === "light" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const g = c.getContext("2d");
  const fit = () => { c.width = c.offsetWidth; c.height = c.offsetHeight; };
  fit();
  const ps = Array.from({ length: 46 }, () => ({ x: Math.random(), y: Math.random(), r: Math.random() * 1.6 + 0.4, v: Math.random() * 0.00025 + 0.00008, p: Math.random() * 6 }));
  cancelAnimationFrame(sparks.raf);
  (function frame(t) {
    if (c.width !== c.offsetWidth) fit();
    g.clearRect(0, 0, c.width, c.height);
    for (const s of ps) {
      s.y -= s.v; if (s.y < 0) s.y = 1;
      const a = 0.35 + 0.35 * Math.sin(t / 700 + s.p);
      g.fillStyle = `rgba(243,220,133,${a})`;
      g.beginPath(); g.arc(s.x * c.width + Math.sin(t / 1500 + s.p) * 8, s.y * c.height, s.r, 0, 7); g.fill();
    }
    sparks.raf = requestAnimationFrame(frame);
  })(0);
}

(async () => {
  cfg = cleanConfig(await loadConfig());
  await setDesign(params.get("theme") || cfg.theme || DEFAULT_DESIGN);
  document.title = `${cfg.groom} & ${cfg.bride}`;
  if (document.fonts?.ready) await Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1500))]);
  render();
  if (params.has("open")) openDoors();
  if (params.has("preview")) {
    addEventListener("message", (e) => {
      if (e.origin !== location.origin || e.data?.type !== "nimantran") return;
      cfg = cleanConfig(e.data.cfg);
      setDesign(params.get("theme") || cfg.theme || DEFAULT_DESIGN).then(() => render());
      scratched = true;
      document.getElementById("app").classList.add("settled");
      render();
    });
  }
})();
