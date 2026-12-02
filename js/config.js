export const DEMO = {
  theme: "doors.jaali.udaipur",
  blessing: "॥ श्री गणेशाय नमः ॥",
  waMsg: "",
  groom: "Kabir",
  bride: "Meera",
  groomFamily: "Son of Smt. Nandini & Shri Arvind Malhotra",
  brideFamily: "Daughter of Smt. Kavya & Shri Raghav Iyer",
  wedding: "2027-02-14T19:30",
  city: "Udaipur",
  venue: "Lake Pichola ghats, Udaipur",
  note: "Your blessings are the only gift we need.",
  rsvpPhone: "",
  rsvpBy: "2027-01-25",
  events: [
    { name: "Haldi", when: "2027-02-12T10:00", venue: "Bagore ki Haveli, Udaipur", dress: "Yellow and white", colors: ["#F6C21C", "#FFFDF5"] },
    { name: "Mehendi", when: "2027-02-12T16:00", venue: "Saheliyon ki Bari, Udaipur", dress: "Greens and florals", colors: ["#2F8F4E", "#F49AC1"] },
    { name: "Sangeet", when: "2027-02-13T19:00", venue: "Fateh Sagar Lake, Udaipur", dress: "Sparkle and sequins", colors: ["#1B1F5E", "#C9A24A"] },
    { name: "Wedding", when: "2027-02-14T19:30", venue: "Lake Pichola ghats, Udaipur", dress: "Ivory and gold", colors: ["#FFF4DE", "#C9A24A"] },
    { name: "Reception", when: "2027-02-15T20:00", venue: "City Palace, Udaipur", dress: "Indo-western, any colour", colors: ["#B3122E", "#0F3D3E"] },
  ],
  story: [
    { img: "img/story-1.jpg", caption: "First chai, 2021", pos: "72% 45%" },
    { img: "img/story-2.jpg", caption: "He asked. She laughed. Then said yes.", pos: "45% 35%" },
    { img: "img/story-3.jpg", caption: "Two families, one very long dinner", pos: "52% 30%" },
    { img: "img/story-4.jpg", caption: "Pink city, pinker cheeks", pos: "66% 55%" },
  ],
};

const enc = new TextEncoder();
const dec = new TextDecoder();
const toB64 = (bytes) => btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const fromB64 = (s) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));

async function pipe(bytes, stream) {
  const out = new Blob([bytes]).stream().pipeThrough(stream);
  return new Uint8Array(await new Response(out).arrayBuffer());
}

export async function encodeConfig(cfg) {
  const bytes = enc.encode(JSON.stringify(cfg));
  if (typeof CompressionStream === "undefined") return "j" + toB64(bytes);
  return "z" + toB64(await pipe(bytes, new CompressionStream("deflate-raw")));
}

export async function decodeConfig(s) {
  const kind = s[0];
  let bytes = fromB64(s.slice(1));
  if (kind === "z") bytes = await pipe(bytes, new DecompressionStream("deflate-raw"));
  return JSON.parse(dec.decode(bytes));
}

export async function loadConfig() {
  if (window.__INVITE__) return window.__INVITE__;
  const sid = new URLSearchParams(location.search).get("i");
  if (sid) {
    try {
      const r = await fetch("/api/invite?id=" + encodeURIComponent(sid));
      if (r.ok) return { ...DEMO, story: [], ...(await r.json()) };
    } catch (e) {
      console.warn("Short invite failed to load", e);
    }
  }
  const m = location.hash.match(/i=([A-Za-z0-9_-]+)/);
  if (m) {
    try {
      return { ...DEMO, story: [], ...(await decodeConfig(m[1])) };
    } catch (e) {
      console.warn("Invite link is damaged, showing the demo", e);
    }
  }
  return DEMO;
}
