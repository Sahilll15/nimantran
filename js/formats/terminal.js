// 5x5 block font for the ASCII banner; unknown characters become a gap.
const F = {
  A: ".###.#...#######...##...#", B: "####.#...#####.#...#####.", C: ".#####....#....#.....####", D: "####.#...##...##...#####.", E: "######....####.#....#####",
  F: "######....####.#....#....", G: ".#####....#..###...#.####", H: "#...##...#######...##...#", I: "#####..#....#....#..#####", J: "..###...#....#.#..#..##..",
  K: "#...##..#.###..#..#.#...#", L: "#....#....#....#....#####", M: "#...###.###.#.##...##...#", N: "#...###..##.#.##..###...#", O: ".###.#...##...##...#.###.",
  P: "####.#...#####.#....#....", Q: ".###.#...##.#.##..#..##.#", R: "####.#...#####.#..#.#...#", S: ".#####.....###.....#####.", T: "#####..#....#....#....#..",
  U: "#...##...##...##...#.###.", V: "#...##...##...#.#.#...#..", W: "#...##...##.#.###.###...#", X: "#...#.#.#...#...#.#.#...#", Y: "#...#.#.#...#....#....#..",
  Z: "#####...#...#...#...#####", "+": "...........#...###...#...",
};
const banner = (s) => {
  const chars = [...String(s).toUpperCase()].slice(0, 12);
  const rows = [0, 1, 2, 3, 4].map((r) => chars.map((c) => (F[c] || ".........................").slice(r * 5, r * 5 + 5).replace(/#/g, "█").replace(/\./g, " ")).join(" "));
  const cols = chars.length * 6 - 1;
  return `<pre class="tm-art" style="--cols:${cols}">${rows.join("\n")}</pre>`;
};
const P = (path = "~") => `<span class="tm-u">rohan@shaadi</span> <span class="tm-p">${path}</span> <span class="tm-u">%</span> `;
const win = (title, body, cls = "") => `
  <div class="tm-win ${cls}">
    <div class="tm-bar"><i></i><i></i><i></i><span>${title}</span></div>
    <div class="tm-body">${body}</div>
  </div>`;

export default {
  id: "terminal",
  fonts: ["JetBrains Mono:ital,wght@0,400;0,700;0,800;1,400"],
  openLabel: "Run ./invite",
  openMs: 2550,
  cover: (d) => {
    const hash = `${d.day.padStart(2, "0")}${d.mm}${d.year.slice(2)}`;
    const line = (cls, t, html) => `<p class="tm-l ${cls}" style="--t:${t}s">${html}</p>`;
    const cmd = (t, n, txt) => `<p class="tm-l tm-n tm-cmd" style="--t:${t}s;--n:${n}">${P()}<span class="tm-type">${txt}</span></p>`;
    return win(`${d.e((d.guest || "guest").toLowerCase())}@shaadi: ~/invites`, `
      <p class="tm-l tm-dim">Last login: ${d.weekday.slice(0, 3)} ${d.monthShort} ${d.day} on ttys014</p>
      <p class="tm-l">${P()}<span class="tm-c">shaadifetch</span></p>
      <div class="tm-fetch"><pre class="tm-heart"> ███   ███
█████ █████
███████████
 █████████
   █████
     █</pre>
        <div><p class="tm-l"><b class="tm-u">${d.e(d.groom.toLowerCase())}</b>@<b class="tm-p">${d.e(d.bride.toLowerCase())}</b></p><p class="tm-l tm-dim">-----------</p>
        <p class="tm-l"><b>OS</b>     Shaadi ${d.year}</p><p class="tm-l"><b>Host</b>   ${d.e(d.city)}</p><p class="tm-l"><b>Date</b>   ${d.day} ${d.monthShort}, ${d.e(d.time)}</p>
        <p class="tm-l"><b>Shell</b>  chai, extra sugar</p><p class="tm-l"><b>Guests</b> 312 + ${d.e(d.guest || "you")}</p></div></div>
      <p class="tm-l">&nbsp;</p>
      <p class="tm-l tm-cm"># Psst. Press the button below.</p>
      <p class="tm-l tm-cm"># It runs one command. Nothing will break.</p>
      <p class="tm-l tm-wait">${P()}<span class="tm-c">./invite --open</span><b class="tm-cur"></b></p>
      ${cmd(0.1, 37, `git clone family:${d.e(d.gi.toLowerCase())}${d.e(d.bi.toLowerCase())}/shaadi`)}
      ${line("tm-n tm-dim", 0.45, "Cloning into 'shaadi'... done.")}
      ${cmd(0.58, 25, `git commit -m "forever"`)}
      ${line("tm-n", 0.92, `[main ${hash}] forever`)}
      ${line("tm-n tm-dim", 0.98, ` 2 hearts changed, 0 deletions(-)`)}
      ${cmd(1.08, 21, "npm install relatives")}
      ${line("tm-n tm-bar2", 1.4, `[<span class="tm-prog"></span>] <span class="tm-pct">100%</span>`)}
      ${line("tm-n tm-ok", 1.8, "added 312 relatives, 0 vulnerabilities")}
      ${cmd(1.88, 26, `./shaadi --date ${d.day}-${d.mm}-${d.year}`)}
      ${line("tm-n tm-ok", 2.2, "&#10003; mandap built  &#10003; baraat warmed up")}
      ${line("tm-n tm-hl", 2.3, `Opening invite for ${d.e(d.guest || "you")}...`)}`, "tm-cover");
  },
  hero: (d) => win(`${d.e((d.guest || "guest").toLowerCase())}@shaadi: ~/shaadi`, `
      <p class="tm-l">${P("~/shaadi")}<span class="tm-c">cat invite.txt</span></p>
      <div class="tm-banner">${banner(d.groom)}<p class="tm-amp">&amp;&amp;</p>${banner(d.bride)}</div>
      <p class="tm-l tm-cm"># Translation: we're getting married.</p>
      <dl class="tm-kv">
        <dt>date</dt><dd>${d.weekday}, ${d.day} ${d.month} ${d.year}</dd>
        <dt>time</dt><dd>${d.e(d.time)}</dd>
        <dt>venue</dt><dd>${d.e(d.venue)}</dd>
        <dt>guest</dt><dd><span class="tm-ok">${d.e(d.guest || "you")}</span> <span class="tm-dim">(confirmed, no take-backs)</span></dd>
      </dl>
      <p class="tm-l">${P("~/shaadi")}<span class="tm-c">ls functions/</span></p>
      <div class="tm-ls">${d.events.map((e) => `<span><b>${d.e(e.name.toLowerCase().replace(/\s+/g, "-"))}.sh</b><i>${d.e(e.short)}</i></span>`).join("")}</div>
      <p class="tm-l">${P("~/shaadi")}<b class="tm-cur"></b></p>`, "tm-hero"),
  css: `
  .fmt-terminal.cover, .fmt-terminal.hero2 { color: var(--c-ink); font-family: "JetBrains Mono", monospace;
    background: radial-gradient(120% 60% at 50% 0%, color-mix(in srgb, var(--c-accent) 22%, transparent), transparent 70%), var(--art-tile), var(--c-page); }
  .tm-win { position: relative; width: 362px; max-width: calc(100vw - 24px); text-align: left; border-radius: 14px; overflow: hidden;
    background: linear-gradient(180deg, color-mix(in srgb, var(--c-page) 70%, #000), color-mix(in srgb, var(--c-page) 55%, #000));
    box-shadow: 0 0 0 1px color-mix(in srgb, var(--c-ink) 14%, transparent), 0 30px 60px rgba(0,0,0,0.55), 0 0 80px color-mix(in srgb, var(--c-accent) 14%, transparent); }
  .tm-win::after { content: ""; position: absolute; inset: 0; pointer-events: none; background: repeating-linear-gradient(180deg, rgba(255,255,255,0.025) 0 1px, transparent 1px 3px); }
  .tm-bar { position: relative; display: flex; align-items: center; gap: 7px; height: 34px; padding: 0 12px; background: color-mix(in srgb, var(--c-surface) 70%, #000); border-bottom: 1px solid rgba(0,0,0,0.4); }
  .tm-bar i { width: 11px; height: 11px; border-radius: 50%; background: var(--c-accent2); } .tm-bar i:nth-child(2) { background: var(--c-accent); } .tm-bar i:nth-child(3) { background: var(--c-detail); }
  .tm-bar span { position: absolute; left: 0; right: 0; text-align: center; font: 500 11.5px "JetBrains Mono", monospace; opacity: 0.6; pointer-events: none; }
  .tm-body { padding: 12px 14px 14px; font: 400 12.5px/1.6 "JetBrains Mono", monospace; }
  .tm-l { margin: 0; white-space: pre; overflow: hidden; text-overflow: clip; }
  .tm-u { color: var(--c-accent); font-weight: 700; } .tm-p { color: var(--c-accent2); font-weight: 700; } .tm-c { color: var(--c-ink); }
  .tm-dim { color: color-mix(in srgb, var(--c-ink) 55%, transparent); } .tm-cm { color: color-mix(in srgb, var(--c-detail) 80%, var(--c-ink)); font-style: italic; }
  .tm-f { color: var(--c-accent); font-weight: 700; } .tm-ok { color: color-mix(in srgb, var(--c-accent) 60%, #fff); } .tm-hl { color: var(--c-page); background: var(--c-accent); width: max-content; padding: 0 4px; }
  .tm-cur { display: inline-block; width: 0.6em; height: 1.15em; vertical-align: -0.2em; margin-left: 2px; background: var(--c-accent); animation: tm-blink 1s steps(1) infinite; }
  @keyframes tm-blink { 50% { opacity: 0; } }
  .tm-cover { margin-top: -84px; }
  .tm-cover .tm-body { height: 318px; display: flex; flex-direction: column; justify-content: flex-end; overflow: hidden; }
  .tm-n { max-height: 0; opacity: 0; flex: none; }
  .open .tm-n { animation: tm-in 0.01s linear var(--t) both; }
  @keyframes tm-in { from { max-height: 0; opacity: 0; } to { max-height: 3em; opacity: 1; } }
  .tm-type { display: inline-block; vertical-align: bottom; clip-path: inset(0 100% 0 0); }
  .open .tm-type { animation: tm-type 0.28s steps(var(--n)) calc(var(--t) + 0.05s) forwards; }
  @keyframes tm-type { to { clip-path: inset(0 0 0 0); } }
  .open .tm-wait .tm-cur { display: none; }
  .tm-prog { display: inline-block; width: 20ch; height: 0.8em; vertical-align: -0.05em; background: linear-gradient(90deg, var(--c-accent) 0 0) 0 0 / 0 100% no-repeat, repeating-linear-gradient(90deg, color-mix(in srgb, var(--c-ink) 18%, transparent) 0 0.5ch, transparent 0.5ch 1ch); }
  .open .tm-prog { animation: tm-prog 0.36s steps(10) 1.42s forwards; }
  @keyframes tm-prog { to { background-size: 100% 100%, auto; } }
  .tm-hero { width: 372px; }
  .tm-hero .tm-body { font-size: 13px; padding: 14px 16px 16px; }
  .tm-banner { margin: 12px 0 10px; }
  .tm-art { margin: 0; font: 800 min(12px, calc(318px / var(--cols) / 0.6))/1 "JetBrains Mono", monospace; letter-spacing: 0; color: var(--c-accent);
    background: linear-gradient(180deg, var(--c-accent), var(--c-accent2)); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent;
    filter: drop-shadow(0 0 8px color-mix(in srgb, var(--c-accent) 35%, transparent)); }
  .tm-fetch { display: flex; gap: 14px; align-items: flex-start; margin: 4px 0 0; }
  .tm-heart { margin: 3px 0 0; font: 800 10.5px/1 "JetBrains Mono", monospace; color: var(--c-accent2); filter: drop-shadow(0 0 6px color-mix(in srgb, var(--c-accent2) 50%, transparent)); }
  .tm-fetch b { color: var(--c-accent); }
  .tm-amp { margin: 4px 0; font: 800 22px/1 "JetBrains Mono", monospace; color: var(--c-accent2); }
  .tm-plus { margin: 6px 0; font-size: 10px; color: var(--c-ink); -webkit-text-fill-color: color-mix(in srgb, var(--c-ink) 80%, transparent); background: none; filter: none; }
  .tm-kv { display: grid; grid-template-columns: 6ch 1fr; gap: 2px 12px; margin: 8px 0 12px; }
  .tm-kv dt { color: var(--c-accent2); font-weight: 700; } .tm-kv dd { margin: 0; color: var(--c-ink); white-space: normal; }
  .tm-ls { display: grid; grid-template-columns: 1fr 1fr; gap: 2px 14px; margin: 2px 0 10px; }
  .tm-ls span { display: flex; justify-content: space-between; } .tm-ls b { color: var(--c-accent); font-weight: 700; } .tm-ls i { font-style: normal; opacity: 0.6; }
  `,
};
