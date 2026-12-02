import { put, head } from "@vercel/blob";

const MAX = 200_000;
const ID = /^[a-z0-9]{10}$/;

async function idFor(text) {
  const h = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text)));
  return [...h].map((b) => b.toString(36)).join("").replace(/[^a-z0-9]/g, "").slice(0, 10);
}

export async function POST(req) {
  const text = await req.text();
  if (!text || text.length > MAX) return Response.json({ error: "Invite too large." }, { status: 413 });
  try { JSON.parse(text); } catch { return Response.json({ error: "Bad invite." }, { status: 400 }); }
  const id = await idFor(text);
  await put(`invites/${id}.json`, text, { access: "public", contentType: "application/json", addRandomSuffix: false, allowOverwrite: true, cacheControlMaxAge: 31536000 });
  return Response.json({ id });
}

export async function GET(req) {
  const id = new URL(req.url).searchParams.get("id") || "";
  if (!ID.test(id)) return Response.json({ error: "Bad id." }, { status: 400 });
  try {
    const { url } = await head(`invites/${id}.json`);
    const r = await fetch(url);
    return new Response(r.body, { headers: { "content-type": "application/json", "cache-control": "public, max-age=3600" } });
  } catch {
    return Response.json({ error: "Not found." }, { status: 404 });
  }
}
