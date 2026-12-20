// Custom Worker entry: wraps the OpenNext worker and adds HTTP Range support
// for self-hosted videos. Cloudflare static assets answer Range requests with
// the full file (200), so browsers can't seek in the video player.
// @ts-expect-error: generated at build time by opennextjs-cloudflare
import { default as handler } from "./.open-next/worker.js";

type Env = { ASSETS: { fetch: (req: Request) => Promise<Response> } };

function parseRange(header: string, size: number): [number, number] | null {
  const m = /^bytes=(\d*)-(\d*)$/.exec(header.trim());
  if (!m || (m[1] === "" && m[2] === "")) return null;
  let start: number;
  let end: number;
  if (m[1] === "") {
    // Suffix range: the last N bytes.
    start = Math.max(0, size - Number(m[2]));
    end = size - 1;
  } else {
    start = Number(m[1]);
    end = m[2] === "" ? size - 1 : Math.min(Number(m[2]), size - 1);
  }
  if (start > end || start >= size) return null;
  return [start, end];
}

// Pass through only bytes [start, end] of a stream.
function slice(body: ReadableStream<Uint8Array>, start: number, end: number) {
  let pos = 0;
  return body.pipeThrough(
    new TransformStream<Uint8Array, Uint8Array>({
      transform(chunk, controller) {
        const chunkStart = pos;
        const chunkEnd = pos + chunk.byteLength - 1;
        pos += chunk.byteLength;
        if (chunkEnd < start || chunkStart > end) return;
        const from = Math.max(start - chunkStart, 0);
        const to = Math.min(end - chunkStart, chunk.byteLength - 1);
        controller.enqueue(chunk.subarray(from, to + 1));
      },
    }),
  );
}

async function serveMedia(request: Request, env: Env): Promise<Response> {
  const range = request.headers.get("range");
  const plain = new Request(request.url, { method: request.method, headers: { accept: "*/*" } });
  let res = await env.ASSETS.fetch(plain);
  if (!res.ok || !res.body) return res;
  let size = Number(res.headers.get("content-length") ?? NaN);
  if (!Number.isFinite(size) || size <= 0) {
    // No length header (e.g. local dev): buffer the file to learn its size.
    const buf = await res.arrayBuffer();
    size = buf.byteLength;
    res = new Response(buf, { status: res.status, headers: res.headers });
    if (!res.body) return res;
  }

  const headers = new Headers(res.headers);
  headers.set("accept-ranges", "bytes");
  if (!range) return new Response(res.body, { status: res.status, headers });

  const r = parseRange(range, size);
  if (!r) {
    res.body.cancel();
    return new Response(null, {
      status: 416,
      headers: { "content-range": `bytes */${size}`, "accept-ranges": "bytes" },
    });
  }
  const [start, end] = r;
  headers.set("content-range", `bytes ${start}-${end}/${size}`);
  headers.set("content-length", String(end - start + 1));
  return new Response(request.method === "HEAD" ? null : slice(res.body, start, end), {
    status: 206,
    headers,
  });
}

export default {
  async fetch(request: Request, env: Env, ctx: unknown) {
    const url = new URL(request.url);
    if (
      (request.method === "GET" || request.method === "HEAD") &&
      url.pathname.startsWith("/media/") &&
      /\.(mp4|webm|mov)$/i.test(url.pathname)
    ) {
      return serveMedia(request, env);
    }
    return handler.fetch(request, env, ctx);
  },
};

export { DOQueueHandler, DOShardedTagCache, BucketCachePurge } from "./.open-next/worker.js";
