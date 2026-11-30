import { put } from "@vercel/blob";

const MAX = 900_000;
const KINDS = { jpeg: [0xff, 0xd8, 0xff], webp: [0x52, 0x49, 0x46, 0x46] };

export async function POST(req) {
  const len = Number(req.headers.get("content-length") || 0);
  if (!len || len > MAX) return Response.json({ error: "Photos must be under 900 KB after shrinking." }, { status: 413 });
  const buf = new Uint8Array(await req.arrayBuffer());
  if (buf.length > MAX) return Response.json({ error: "Photos must be under 900 KB after shrinking." }, { status: 413 });
  const kind = Object.entries(KINDS).find(([, sig]) => sig.every((b, i) => buf[i] === b))?.[0];
  if (!kind) return Response.json({ error: "Only JPEG or WebP photos can be uploaded." }, { status: 415 });
  const blob = await put(`photos/${crypto.randomUUID()}.${kind === "jpeg" ? "jpg" : "webp"}`, buf, {
    access: "public",
    contentType: `image/${kind}`,
    cacheControlMaxAge: 31536000,
  });
  return Response.json({ url: blob.url });
}
