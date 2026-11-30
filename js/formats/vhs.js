const noise = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 .7 0 0 0 -.2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;
const reel = (cls) => `<div class="vh-reel ${cls}"><i></i></div>`;
const stamp = (d) => `${d.monthShort.toUpperCase()} ${d.day.padStart(2, "0")} ${d.year}`;
const pad = (n) => String(n).padStart(2, "0");

export default {
  id: "vhs",
  fonts: ["VT323", "Permanent Marker", "Barlow Condensed:ital,wght@1,700;1,800"],
  openLabel: "Press play",
  openMs: 2600,
  cover: (d) => `
    <div class="vh-deck">
      <div class="vh-face">
        <span class="vh-brand">Video cassette recorder<small>4 head hi-fi stereo</small></span>
        <span class="vh-vfd"><b class="vh-clock">12:00</b><b class="vh-load">LOAD</b><b class="vh-play">PLAY &#9654;</b></span>
        <div class="vh-slot"><i></i></div>
        <span class="vh-led"></span>
        <span class="vh-btns"><i></i><i></i><i></i><i></i><i></i></span>
      </div>
    </div>
    <div class="vh-tray">
      <div class="vh-tape">
        <div class="vh-label">
          <span class="vh-strip">E-180<small>HQ</small></span>
          <div class="vh-hand"><b style="--n:${Math.max(14, [...`${d.groom} + ${d.bride}`].length)}">${d.e(d.groom)} + ${d.e(d.bride)}</b><span>Shaadi tape, ${d.day}.${d.mm}.${d.year.slice(2)}</span><em>Do not tape over!!</em></div>
        </div>
        <div class="vh-win">${reel("l")}<span class="vh-band"></span>${reel("r")}</div>
        <span class="vh-arrow">&#9654;</span>
      </div>
    </div>
    <p class="vh-note">Found in Mummy's cupboard. Labelled for ${d.e(d.guest || "you")}.</p>
    <div class="vh-tv"><div class="vh-snow"></div><p class="vh-osd tl">PLAY &#9654;</p><p class="vh-osd tr">SP</p><div class="vh-track"></div><p class="vh-osd bl">${stamp(d)}</p></div>`,
  hero: (d) => {
    const evs = d.events.length ? d.events : [{ name: "Wedding", short: `${d.day} ${d.monthShort}` }];
    return `
    <div class="vh-set">
      <div class="vh-screen">
        ${d.photo ? `<img class="vh-img" src="${d.e(d.photo)}" alt="">` : `<div class="vh-img vh-art">${d.art.center()}</div>`}
        <div class="vh-fx"></div><div class="vh-track"></div>
        <p class="vh-osd tl">PLAY &#9654;</p><p class="vh-osd tr">SP</p>
        <div class="vh-title"><small>A home video</small><h1>${d.e(d.groom)}<span>&amp;</span>${d.e(d.bride)}</h1></div>
        <p class="vh-osd bl">${stamp(d)}<br>${d.e(d.time.toUpperCase())}</p><p class="vh-osd br">0:${pad(d.day)}:${d.mm}</p>
      </div>
    </div>
    <ol class="vh-chap">${evs.map((e, i) => `<li><span>${Math.floor((i * 23 + 4) / 60)}:${pad((i * 23 + 4) % 60)}:${pad((i * 37) % 60)}</span><b>${d.e(e.name)}</b><small>${d.e(e.short)}</small></li>`).join("")}</ol>
    <p class="vh-foot">Recorded live in ${d.e(d.city)}. Please be kind, rewind.</p>`;
  },
  css: `
  .fmt-vhs.cover, .fmt-vhs.hero2 { color: var(--c-ink); background: radial-gradient(90% 60% at 50% 40%, color-mix(in srgb, var(--c-surface) 70%, #000), var(--c-page) 70%, #000); }
  .fmt-vhs.cover .cover-inner { justify-content: flex-start; }
  .vh-deck { position: relative; z-index: 3; width: 360px; margin-top: 58px; padding: 10px; border-radius: 10px;
    background: linear-gradient(180deg, #3a3a40, #1a1a1e 18%, #121215); box-shadow: 0 20px 40px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.2), inset 0 -2px 0 rgba(0,0,0,0.6); }
  .vh-face { position: relative; height: 104px; border-radius: 6px; background: repeating-linear-gradient(90deg, rgba(255,255,255,0.025) 0 1px, transparent 1px 3px), linear-gradient(180deg, #232328, #17171a); box-shadow: inset 0 0 0 1px rgba(255,255,255,0.06); }
  .vh-brand { position: absolute; left: 12px; top: 10px; font: italic 800 11px "Barlow Condensed", sans-serif; letter-spacing: 0.12em; text-transform: uppercase; color: #c9c9cf; text-align: left; }
  .vh-brand small { display: block; font-weight: 700; font-size: 8.5px; color: #85858c; }
  .vh-vfd { position: absolute; right: 12px; top: 10px; width: 108px; height: 30px; display: grid; place-items: center; border-radius: 4px; background: #050607; box-shadow: inset 0 0 0 1px rgba(255,255,255,0.08), inset 0 2px 6px rgba(0,0,0,0.8); }
  .vh-vfd b { grid-area: 1 / 1; font: 400 24px/1 "VT323", monospace; color: var(--c-accent); text-shadow: 0 0 8px var(--c-accent); }
  .vh-clock { animation: vh-blink 1s steps(1) infinite; } .vh-play, .vh-load { opacity: 0; }
  .open .vh-load { animation: vh-loadk 0.75s steps(1) 0.35s both; }
  @keyframes vh-loadk { 0% { opacity: 1; } 30% { opacity: 0.2; } 60%, 99% { opacity: 1; } 100% { opacity: 0; } }
  @keyframes vh-blink { 50% { opacity: 0.15; } }
  .vh-slot { position: absolute; left: 50%; top: 52px; width: 254px; height: 22px; transform: translateX(-50%); border-radius: 3px; background: #040405; box-shadow: inset 0 3px 6px rgba(0,0,0,0.9), 0 1px 0 rgba(255,255,255,0.08); overflow: hidden; }
  .vh-slot i { position: absolute; inset: 2px; border-radius: 2px; background: linear-gradient(180deg, #2c2c31, #1b1b1f); transform-origin: top; }
  .vh-led { position: absolute; left: 14px; top: 58px; width: 7px; height: 7px; border-radius: 50%; background: #3b0a0a; box-shadow: inset 0 0 2px #000; }
  .vh-btns { position: absolute; left: 50%; bottom: 8px; display: flex; gap: 8px; transform: translateX(-50%); }
  .vh-btns i { width: 30px; height: 9px; border-radius: 2px; background: linear-gradient(#45454b, #26262a); box-shadow: 0 1px 0 rgba(255,255,255,0.1), 0 2px 3px rgba(0,0,0,0.6); }
  .vh-tray { position: absolute; left: 0; right: 0; top: 130px; bottom: 0; overflow: hidden; z-index: 2; pointer-events: none; }
  .vh-tape { position: absolute; left: 50%; top: 96px; width: 326px; height: 184px; margin-left: -163px; border-radius: 9px; transform: rotate(-4deg);
    background: repeating-linear-gradient(0deg, rgba(255,255,255,0.018) 0 1px, transparent 1px 3px), linear-gradient(170deg, #2b2b2f, #161618 40%, #0f0f11);
    box-shadow: 0 26px 40px rgba(0,0,0,0.65), inset 0 1px 0 rgba(255,255,255,0.18), inset 0 -3px 0 rgba(0,0,0,0.6), inset 0 0 0 6px #141416, inset 0 0 0 7px rgba(255,255,255,0.05);
    transition: transform 1.05s cubic-bezier(.65,0,.35,1) 0.15s; }
  .vh-label { position: absolute; left: 18px; right: 18px; top: 14px; height: 74px; display: flex; border-radius: 3px; overflow: hidden; background: linear-gradient(180deg, #f6f0e0, #eadfc6); box-shadow: 0 1px 2px rgba(0,0,0,0.5); }
  .vh-strip { flex: none; width: 40px; display: flex; flex-direction: column; justify-content: center; align-items: center; font: italic 800 13px/1 "Barlow Condensed", sans-serif; color: #fff;
    background: linear-gradient(180deg, var(--c-accent), color-mix(in srgb, var(--c-accent) 60%, #000)); writing-mode: vertical-rl; transform: rotate(180deg); letter-spacing: 0.08em; }
  .vh-strip small { font-size: 9px; margin-top: 4px; }
  .vh-hand { position: relative; flex: 1; min-width: 0; padding: 6px 10px 0; text-align: left; color: #22201c; background: repeating-linear-gradient(180deg, transparent 0 21px, rgba(60,90,160,0.25) 21px 22px); background-position: 0 4px; }
  .vh-hand b { display: block; font: 400 min(22px, calc(390px / var(--n)))/1.05 "Permanent Marker", cursive; color: color-mix(in srgb, var(--c-accent2) 70%, #1a1010); transform: rotate(-1.5deg); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .vh-hand span { display: block; font: 400 13px/1.6 "Permanent Marker", cursive; }
  .vh-hand em { position: absolute; right: 8px; bottom: 3px; font: 400 11px "Permanent Marker", cursive; font-style: normal; color: #b3122e; transform: rotate(-4deg); border-bottom: 2px solid #b3122e; }
  .vh-win { position: absolute; left: 62px; right: 62px; bottom: 18px; height: 62px; display: flex; align-items: center; justify-content: space-between; padding: 0 12px; border-radius: 6px;
    background: linear-gradient(180deg, rgba(255,255,255,0.12), rgba(255,255,255,0.02) 40%), #0a0a0c; box-shadow: inset 0 2px 8px rgba(0,0,0,0.9), 0 0 0 2px #1d1d20; }
  .vh-reel { position: relative; width: 52px; height: 52px; border-radius: 50%; display: grid; place-items: center; background: radial-gradient(circle, #3a2a1e 0 40%, #24180f 41% 100%); box-shadow: 0 0 0 1px #000; }
  .vh-reel.r { width: 34px; height: 34px; margin-right: 9px; }
  .vh-reel i { width: 22px; height: 22px; border-radius: 50%; background: conic-gradient(#ececec 0 20deg, #9a9a9a 20deg 60deg, #ececec 60deg 80deg, #9a9a9a 80deg 120deg, #ececec 120deg 140deg, #9a9a9a 140deg 180deg, #ececec 180deg 200deg, #9a9a9a 200deg 240deg, #ececec 240deg 260deg, #9a9a9a 260deg 300deg, #ececec 300deg 320deg, #9a9a9a 320deg 360deg);
    -webkit-mask: radial-gradient(circle, transparent 3px, #000 3.5px); mask: radial-gradient(circle, transparent 3px, #000 3.5px); }
  .vh-band { flex: 1; height: 2px; margin: 0 4px; background: #2a1d12; transform: translateY(17px); }
  .vh-arrow { position: absolute; right: 22px; bottom: 34px; font-size: 12px; color: #6b6b72; }
  .vh-note { position: absolute; z-index: 1; left: 30px; right: 30px; top: 462px; margin: 0; font: 400 16px/1.3 "Permanent Marker", cursive; color: color-mix(in srgb, var(--c-ink) 80%, transparent); transform: rotate(-1.5deg); transition: opacity 0.4s; }
  .open .vh-slot i { animation: vh-flap 1.1s ease 0.1s both; }
  @keyframes vh-flap { 15%, 85% { transform: scaleY(0.1); } }
  .open .vh-tape { transform: translateY(-320px) scale(0.76); }
  .open .vh-note { opacity: 0; }
  .open .vh-reel i { animation: vh-spin 0.8s linear 1.1s infinite; }
  @keyframes vh-spin { to { transform: rotate(360deg); } }
  .open .vh-clock { animation: none; opacity: 0; transition: opacity 0s 0.35s; }
  .open .vh-play { opacity: 1; transition: opacity 0s 1.1s; }
  .open .vh-led { background: var(--c-accent); box-shadow: 0 0 8px var(--c-accent); transition: 0.1s 1s; }
  .vh-tv { position: absolute; inset: 0; z-index: 7; pointer-events: none; opacity: 0; background: #1c2fb4; overflow: hidden; }
  .vh-snow { position: absolute; inset: -50%; background: ${noise}; opacity: 0.9; animation: vh-snow 0.25s steps(4) infinite; }
  @keyframes vh-snow { 25% { transform: translate(7%, -9%); } 50% { transform: translate(-11%, 4%); } 75% { transform: translate(5%, 12%); } }
  .open .vh-tv { opacity: 1; transition: opacity 0.12s 1.35s; }
  .open .vh-snow { animation: vh-snow 0.25s steps(4) infinite, vh-snowout 0.01s linear 1.75s forwards; }
  @keyframes vh-snowout { to { opacity: 0; } }
  .vh-osd { position: absolute; z-index: 3; margin: 0; font: 400 30px/1 "VT323", monospace; color: #fff; letter-spacing: 0.04em; text-shadow: 2px 2px 0 rgba(0,0,0,0.6); text-align: left; }
  .vh-osd.tl { left: 24px; top: 30px; } .vh-osd.tr { right: 24px; top: 30px; } .vh-osd.bl { left: 24px; bottom: 30px; } .vh-osd.br { right: 24px; bottom: 30px; text-align: right; }
  .vh-tv .vh-osd.tl { animation: vh-blink 0.8s steps(1) 1.8s infinite; }
  .vh-track { position: absolute; left: 0; right: 0; top: -30%; height: 26%; z-index: 2; pointer-events: none;
    background: linear-gradient(180deg, transparent, rgba(255,255,255,0.14) 40%, rgba(255,255,255,0.5) 48%, rgba(255,255,255,0.08) 52%, transparent), ${noise};
    mix-blend-mode: screen; animation: vh-track 2.6s linear infinite; }
  @keyframes vh-track { to { transform: translateY(560%); } }
  .vh-set { position: relative; width: 100%; max-width: 380px; padding: 12px; border-radius: 26px; background: linear-gradient(180deg, #2a2a2f, #121215); box-shadow: 0 30px 60px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.15); }
  .vh-screen { position: relative; aspect-ratio: 4 / 3.4; border-radius: 20px / 24px; overflow: hidden; background: #000; box-shadow: inset 0 0 40px rgba(0,0,0,0.9); }
  .vh-screen .vh-osd { font-size: 24px; } .vh-screen .vh-osd.tl, .vh-screen .vh-osd.tr { top: 16px; } .vh-screen .vh-osd.bl, .vh-screen .vh-osd.br { bottom: 14px; }
  .vh-screen .vh-osd.tl { left: 18px; } .vh-screen .vh-osd.bl { left: 18px; } .vh-screen .vh-osd.tr, .vh-screen .vh-osd.br { right: 18px; }
  .vh-img { position: absolute; inset: -4px; width: calc(100% + 8px); height: calc(100% + 8px); object-fit: cover; object-position: 50% 30%; filter: saturate(1.35) contrast(1.08) brightness(0.82) sepia(0.18) blur(0.6px); }
  .vh-art { display: grid; place-items: center; background: radial-gradient(circle, color-mix(in srgb, var(--c-accent) 40%, #000), #000); } .vh-art svg { width: 90%; opacity: 0.8; }
  .vh-fx { position: absolute; inset: 0; z-index: 1; pointer-events: none; background: repeating-linear-gradient(180deg, rgba(0,0,0,0.25) 0 1px, transparent 1px 3px), radial-gradient(120% 100% at 50% 50%, transparent 55%, rgba(0,0,0,0.7)), ${noise};
    background-size: auto, auto, 160px; opacity: 0.85; mix-blend-mode: multiply; }
  .vh-title { position: absolute; z-index: 3; left: 0; right: 0; top: 50%; transform: translateY(-50%); text-align: center; color: #fff; }
  .vh-title small { font: 400 22px "VT323", monospace; letter-spacing: 0.2em; text-transform: uppercase; text-shadow: 2px 2px 0 rgba(0,0,0,0.7); }
  .vh-title h1 { margin: 2px 0 0; font: 400 62px/0.88 "VT323", monospace; text-transform: uppercase; letter-spacing: 0.02em;
    text-shadow: -3px 0 0 color-mix(in srgb, var(--c-accent2) 85%, transparent), 3px 0 0 color-mix(in srgb, var(--c-accent) 85%, transparent), 0 4px 18px rgba(0,0,0,0.8); }
  .vh-title h1 span { display: block; font-size: 0.5em; line-height: 1.2; color: var(--c-accent); }
  .vh-chap { list-style: none; width: 100%; max-width: 360px; margin: 22px 0 0; padding: 0; text-align: left; font: 400 21px "VT323", monospace; }
  .vh-chap li { display: grid; grid-template-columns: 78px 1fr auto; gap: 10px; padding: 4px 2px; border-bottom: 1px dashed color-mix(in srgb, var(--c-ink) 22%, transparent); }
  .vh-chap span { color: var(--c-accent); } .vh-chap b { font-weight: 400; } .vh-chap small { font-size: 18px; opacity: 0.7; }
  .vh-foot { margin: 14px 0 0; font: 400 17px "Permanent Marker", cursive; transform: rotate(-1deg); opacity: 0.85; }
  `,
};
