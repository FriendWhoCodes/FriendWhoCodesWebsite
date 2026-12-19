import { openCounters, parseMetrics } from "@/lib/metrics";

export const runtime = "nodejs";
let counters: ReturnType<typeof openCounters> | undefined;
let windowStart = 0, remaining = 0;
const reply = (status: number) => new Response(null, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(req: Request) {
  if (process.env.FWC_METRICS_OFF === "1") return reply(204);
  const origin = req.headers.get("origin");
  if (origin && !["https://friendwhocodes.com", "https://www.friendwhocodes.com"].includes(origin)
    && !(process.env.NODE_ENV === "development" && origin === new URL(req.url).origin)) return reply(403);
  if (req.headers.get("sec-fetch-site") === "cross-site") return reply(403);
  if (!/^text\/plain(;|$)/i.test(req.headers.get("content-type") || "")) return reply(415);
  if (Number(req.headers.get("content-length")) > 256) return reply(413);
  if (!req.body) return reply(400);
  // Bound work without keeping per-IP or per-device state.
  if (Date.now() - windowStart >= 1000) { windowStart = Date.now(); remaining = 250; }
  if (--remaining < 0) return reply(429);
  try {
    const stream = req.body.getReader();
    let bytes = 0, body = "";
    for (;;) {
      const {done, value} = await stream.read();
      if (done) break;
      if ((bytes += value.length) > 256) { await stream.cancel(); return reply(413); }
      body += Buffer.from(value).toString("latin1");
    }
    const packet = parseMetrics(body);
    if (!packet) return reply(400);
    const dir = process.env.FWC_METRICS_DIR || (process.env.NODE_ENV === "production"
      ? "/var/lib/friendwhocodes-metrics" : ".next/local-metrics");
    counters ??= openCounters(dir);
    counters.record(packet);
    return reply(204);
  } catch {
    return reply(503);
  }
}
