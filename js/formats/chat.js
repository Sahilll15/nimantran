const ic = {
  back: `<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  call: `<svg viewBox="0 0 24 24"><path fill="currentColor" d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25c1.1.37 2.3.57 3.6.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg>`,
  cam: `<svg viewBox="0 0 24 24"><path fill="currentColor" d="M3 7a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v2.5l4.3-3a.6.6 0 0 1 .95.5v10a.6.6 0 0 1-.95.5l-4.3-3V17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>`,
  send: `<svg viewBox="0 0 24 24"><path fill="currentColor" d="M3.4 20.4 21 12 3.4 3.6 3.4 10l12.6 2-12.6 2z"/></svg>`,
  plus: `<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>`,
};
const avatar = (d, cls = "") => `<span class="ch-av ${cls}">${d.art.center()}<b>${d.e(d.gi)}${d.e(d.bi)}</b></span>`;
const msg = (who, name, text, time, extra = "", style = "") =>
  `<div class="ch-row ${who} ${extra}" style="${style}"><div class="ch-b">${name ? `<i class="ch-who">${name}</i>` : ""}<span>${text}</span><time>${time}</time></div></div>`;
const typing = (extra = "", style = "") => `<div class="ch-row in ${extra}" style="${style}"><div class="ch-b ch-typing"><i></i><i></i><i></i></div></div>`;
const card = (d, extra = "", style = "") => `
  <div class="ch-row in ${extra}" style="${style}"><div class="ch-b ch-cardb"><i class="ch-who g">${d.e(d.groom)}</i>
    <div class="ch-card">
      <div class="ch-card-art">${d.art.center()}<span>${d.e(d.gi)} + ${d.e(d.bi)}</span></div>
      <div class="ch-card-body">
        <small>Wedding invitation</small>
        <b>${d.e(d.groom)} &amp; ${d.e(d.bride)}</b>
        <p>${d.weekday}, ${d.day} ${d.month} ${d.year}<br>${d.e(d.time)}, ${d.e(d.venue)}</p>
      </div>
      <span class="ch-card-cta">Open invite</span>
    </div><time>7:30 pm</time></div></div>`;
const head = (d) => `
  <div class="ch-head">
    <span class="ch-ic">${ic.back}</span>${avatar(d)}
    <div class="ch-title"><b>${d.e(d.groom)} &amp; ${d.e(d.bride)}</b><small>${d.e(d.groom)}, ${d.e(d.bride)}, ${d.e(d.guest || "you")}</small></div>
    <span class="ch-ic">${ic.cam}</span><span class="ch-ic">${ic.call}</span>
  </div>`;
const G = (d) => `<b class="g">${d.e(d.groom)}</b>`, B = (d) => `<b class="b">${d.e(d.bride)}</b>`;

export default {
  id: "chat",
  fonts: ["Figtree:wght@400;500;600;700;800", "Fraunces:ital,opsz,wght@1,9..144,500"],
  openMs: 2650,
  cover: (d) => `
    <div class="ch-app">
      ${head(d)}
      <div class="ch-feed">
        <p class="ch-day">Yesterday</p>
        <div class="ch-row in"><div class="ch-b ch-photo"><i class="ch-who b">${d.e(d.bride)}</i>${d.photo ? `<img src="${d.e(d.photo)}" alt="">` : `<span class="ch-ph-art">${d.art.center()}</span>`}<span>Something happened. Details tomorrow</span><time>11:52 pm</time></div></div>
        <p class="ch-day">Today</p>
        ${msg("in", G(d), `${d.e(d.guest || "Hey")}! Quick question`, "7:26 pm")}
        ${msg("in", B(d), "Are you free in February? Asking for two people", "7:27 pm")}
        ${msg("in", G(d), "It's us. We're the two people", "7:27 pm")}
        ${typing("ch-typing0")}
        ${msg("out", "", "Obviously. What's happening?", "Seen", "ch-new", "--t:.05s")}
        ${typing("ch-tmp", "--t:.45s")}
        ${msg("in", B(d), "We're getting married!!", "7:29 pm", "ch-new", "--t:1.05s")}
        ${typing("ch-tmp", "--t:1.3s")}
        ${card(d, "ch-new", "--t:1.88s")}
      </div>
      <button type="button" class="ch-compose" id="openBtn" aria-label="Send reply and open the invite">
        <span class="ch-ic ch-plus">${ic.plus}</span>
        <span class="ch-field"><span class="ch-draft">Obviously. What's happening?</span><span class="ch-ph">Message</span></span>
        <span class="ch-send">${ic.send}</span>
      </button>
    </div>`,
  hero: (d) => `
    <div class="ch-hero">
      <div class="ch-pill">${avatar(d)}<span><b>${d.e(d.groom)} &amp; ${d.e(d.bride)}</b><small>Pinned message</small></span></div>
      <div class="ch-feed">
        ${card(d)}
        ${msg("in", B(d), `${d.guest ? `${d.e(d.guest)}, you're` : "You're"} on the list. Bring dancing shoes, the sangeet has no mercy`, "7:31 pm")}
        ${msg("out", "", "Already practising in the mirror", "Seen")}
      </div>
    </div>`,
  css: `
  .fmt-chat.cover, .fmt-chat.hero2 { color: var(--c-ink); font-family: "Figtree", sans-serif;
    background: var(--art-tile), radial-gradient(120% 70% at 100% 0%, color-mix(in srgb, var(--c-accent) 16%, transparent), transparent 60%), linear-gradient(180deg, color-mix(in srgb, var(--c-surface) 55%, var(--c-page)), var(--c-page)); }
  .ch-app { position: absolute; inset: 0; display: flex; flex-direction: column; }
  .ch-head { position: relative; z-index: 2; display: flex; align-items: center; gap: 10px; padding: 14px 14px 12px 8px; text-align: left;
    background: color-mix(in srgb, var(--c-page) 78%, transparent); backdrop-filter: blur(16px) saturate(1.4); -webkit-backdrop-filter: blur(16px) saturate(1.4);
    box-shadow: 0 1px 0 color-mix(in srgb, var(--c-ink) 10%, transparent), 0 6px 20px color-mix(in srgb, var(--c-ink) 6%, transparent); }
  .ch-ic { display: grid; place-items: center; width: 34px; height: 34px; color: var(--c-accent); flex: none; }
  .ch-ic svg { width: 22px; height: 22px; }
  .ch-av { position: relative; flex: none; width: 40px; height: 40px; border-radius: 50%; overflow: hidden; display: grid; place-items: center;
    background: linear-gradient(140deg, var(--c-accent), var(--c-accent2)); box-shadow: 0 0 0 2px var(--c-page), 0 0 0 3.5px color-mix(in srgb, var(--c-accent) 50%, transparent); }
  .ch-av svg { position: absolute; width: 170%; opacity: 0.35; }
  .ch-av b { position: relative; font: 800 15px "Figtree", sans-serif; color: #fff; letter-spacing: 0.02em; }
  .ch-title { flex: 1; min-width: 0; line-height: 1.15; }
  .ch-title b { display: block; font-size: 17px; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .ch-title small { font-size: 12.5px; opacity: 0.6; }
  .ch-feed { flex: 1; min-height: 0; overflow: hidden; display: flex; flex-direction: column; justify-content: flex-end; padding: 0 12px 10px; }
  .ch-day { align-self: center; margin: 10px 0 2px; padding: 4px 12px; border-radius: 999px; font: 600 12px "Figtree", sans-serif; background: color-mix(in srgb, var(--c-page) 85%, transparent); box-shadow: 0 1px 2px color-mix(in srgb, var(--c-ink) 12%, transparent); }
  .ch-row { display: flex; margin-top: 7px; }
  .ch-photo { padding: 6px 6px 7px; width: 62%; }
  .ch-photo .ch-who, .ch-photo > span, .ch-photo time { padding: 0 6px; }
  .ch-photo img, .ch-ph-art { display: block; width: 100%; height: 150px; object-fit: cover; object-position: 50% 30%; border-radius: 15px; margin: 3px 0 6px; }
  .ch-ph-art { display: grid; place-items: center; overflow: hidden; background: color-mix(in srgb, var(--c-accent) 20%, #fff); }
  .ch-ph-art svg { width: 130%; }
  .ch-row.out { justify-content: flex-end; }
  .ch-b { position: relative; max-width: 80%; padding: 8px 12px 7px; border-radius: 20px 20px 20px 6px; text-align: left; font: 500 16.5px/1.3 "Figtree", sans-serif;
    background: #fff; color: #1d1b1f; box-shadow: 0 1px 1px rgba(0,0,0,0.06), 0 4px 14px color-mix(in srgb, var(--c-ink) 8%, transparent); }
  .out .ch-b { border-radius: 20px 20px 6px 20px; color: #fff; background: linear-gradient(160deg, color-mix(in srgb, var(--c-accent) 88%, #fff), color-mix(in srgb, var(--c-accent) 78%, var(--c-ink))); }
  .ch-who { display: block; font: 700 12.5px "Figtree", sans-serif; font-style: normal; margin-bottom: 1px; }
  .ch-who b, .ch-who.g { font-weight: 700; } .g { color: color-mix(in srgb, var(--c-accent) 85%, #000); } .b { color: color-mix(in srgb, var(--c-accent2) 85%, #000); }
  .ch-b time { float: right; margin: 6px 0 -2px 10px; font: 500 10.5px "Figtree", sans-serif; opacity: 0.55; }
  .ch-typing { display: flex; gap: 4px; padding: 13px 14px; }
  .ch-typing i { width: 7px; height: 7px; border-radius: 50%; background: color-mix(in srgb, var(--c-ink) 45%, #fff); animation: ch-dot 1.1s ease-in-out infinite; }
  .ch-typing i:nth-child(2) { animation-delay: 0.15s; } .ch-typing i:nth-child(3) { animation-delay: 0.3s; }
  @keyframes ch-dot { 0%, 60%, 100% { transform: none; opacity: 0.5; } 30% { transform: translateY(-4px); opacity: 1; } }
  .ch-cardb { padding: 8px 8px 7px; width: 80%; }
  .ch-cardb .ch-who { padding: 0 4px; }
  .ch-card { margin-top: 4px; border-radius: 14px; overflow: hidden; background: color-mix(in srgb, var(--c-page) 70%, #fff); box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--c-ink) 10%, transparent); }
  .ch-card-art { position: relative; height: 112px; display: grid; place-items: center; overflow: hidden; background: radial-gradient(circle at 50% 120%, var(--c-accent2), var(--c-accent) 75%); }
  .ch-card-art svg { position: absolute; width: 260px; opacity: 0.5; }
  .ch-card-art span { position: relative; font: italic 500 40px "Fraunces", serif; color: #fff; text-shadow: 0 2px 14px rgba(0,0,0,0.3); }
  .ch-card-body { padding: 10px 12px 4px; }
  .ch-card-body small { font: 700 10.5px "Figtree", sans-serif; letter-spacing: 0.12em; text-transform: uppercase; color: var(--c-accent); }
  .ch-card-body b { display: block; font: 800 21px/1.15 "Figtree", sans-serif; margin: 2px 0 4px; }
  .ch-card-body p { margin: 0; font: 500 13.5px/1.4 "Figtree", sans-serif; opacity: 0.75; }
  .ch-card-cta { display: block; margin: 8px 10px 10px; padding: 8px; border-radius: 10px; text-align: center; font: 700 14px "Figtree", sans-serif; color: var(--c-accent); background: color-mix(in srgb, var(--c-accent) 12%, transparent); }
  .ch-compose { position: relative; display: flex; align-items: center; gap: 8px; margin: 0; padding: 10px 10px 26px; border: 0; width: 100%; cursor: pointer; text-align: left;
    background: color-mix(in srgb, var(--c-page) 82%, transparent); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px); box-shadow: 0 -1px 0 color-mix(in srgb, var(--c-ink) 10%, transparent); }
  .ch-field { position: relative; flex: 1; height: 42px; border-radius: 21px; background: #fff; box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--c-ink) 14%, transparent); overflow: hidden; }
  .ch-field span { position: absolute; left: 16px; right: 10px; top: 50%; transform: translateY(-50%); font: 500 16px "Figtree", sans-serif; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; color: #1d1b1f; }
  .ch-ph { opacity: 0; color: #8a8790 !important; }
  .ch-send { flex: none; width: 44px; height: 44px; border-radius: 50%; display: grid; place-items: center; color: #fff; background: var(--c-accent);
    box-shadow: 0 4px 14px color-mix(in srgb, var(--c-accent) 50%, transparent); animation: ch-pulse 1.6s ease-in-out infinite; }
  .ch-send svg { width: 22px; margin-left: 3px; }
  @keyframes ch-pulse { 50% { box-shadow: 0 0 0 9px color-mix(in srgb, var(--c-accent) 18%, transparent), 0 4px 14px color-mix(in srgb, var(--c-accent) 50%, transparent); transform: scale(1.06); } }
  .ch-new { max-height: 0; margin-top: 0; opacity: 0; overflow: clip; overflow-clip-margin: 18px; }
  .ch-tmp { max-height: 0; margin-top: 0; opacity: 0; overflow: hidden; }
  .open .ch-new { animation: ch-grow 0.5s cubic-bezier(.2,.8,.25,1) var(--t) both; }
  .open .ch-tmp { animation: ch-blip 0.62s ease var(--t) both; }
  .open .ch-typing0 { animation: ch-gone 0.15s forwards; }
  .open .ch-draft { opacity: 0; transform: translate(-30px, -50%); transition: 0.25s; }
  .open .ch-ph { opacity: 1; transition: opacity 0.2s 0.2s; }
  .open .ch-send { animation: none; transform: scale(0.85); transition: transform 0.2s; }
  .ch-new .ch-b { transform-origin: 0 100%; } .ch-new.out .ch-b { transform-origin: 100% 100%; }
  @keyframes ch-grow { from { max-height: 0; margin-top: 0; opacity: 0; transform: translateY(14px) scale(0.92); } to { max-height: 460px; margin-top: 7px; opacity: 1; transform: none; } }
  @keyframes ch-blip { 0% { max-height: 0; margin-top: 0; opacity: 0; } 22%, 78% { max-height: 48px; margin-top: 7px; opacity: 1; } 100% { max-height: 0; margin-top: 0; opacity: 0; } }
  @keyframes ch-gone { to { max-height: 0; margin-top: 0; opacity: 0; } }
  .ch-typing0 { max-height: 48px; }
  .ch-hero { width: 100%; max-width: 400px; }
  .ch-hero .ch-feed { padding: 0; }
  .ch-hero .ch-b { max-width: 84%; }
  .ch-hero .ch-cardb { width: 92%; max-width: 92%; }
  .ch-hero .ch-card-art { height: 150px; }
  .ch-hero .ch-card-art span { font-size: 52px; }
  .ch-hero .ch-card-body b { font-size: 26px; }
  .ch-hero .ch-card-body p { font-size: 15px; }
  .ch-pill { display: inline-flex; align-items: center; gap: 10px; margin: 0 auto 14px; padding: 6px 16px 6px 6px; border-radius: 999px; text-align: left; line-height: 1.15;
    background: color-mix(in srgb, var(--c-page) 80%, #fff); box-shadow: 0 4px 16px color-mix(in srgb, var(--c-ink) 10%, transparent); }
  .ch-pill b { display: block; font: 700 15px "Figtree", sans-serif; } .ch-pill small { font: 500 12px "Figtree", sans-serif; opacity: 0.6; }
  `,
};
