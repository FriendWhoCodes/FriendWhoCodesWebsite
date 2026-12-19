import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

// Accept only fixed categories. No raw URLs, free text, per-visitor keys or timestamps.
const page = /^(home|work|game|play|help|blog|about|contact|other)$/;
const screen = /^(menu|settings|tutorial|playing|paused|results|stable|horse|worlds|shop|levels|leaderboards|records|daily|tray|offer)$/;
const run = /^(herd|duel|daily|tutorial|race_([1-9][0-9]?|100))$/;
function valid(platform: string, event: string, bucket: string, amount: number) {
  if (event === "first" || event === "d1" || event === "active")
    return bucket === "all" && amount === 1;
  if (platform === "web") {
    if (!page.test(bucket)) return false;
    if (event === "visible") return amount <= 300000;
    return /^(view|leave|google|apple|redirect|open_game)$/.test(event) && amount === 1;
  }
  if (event === "view" || event === "background") return screen.test(bucket) && amount === 1;
  if (/^(session|tutorial_(held|flicked|done|skip))$/.test(event)) return bucket === "all" && amount === 1;
  if (!run.test(bucket)) return false;
  if (event === "play") return amount <= 300000;
  if (event === "clear" || event === "fail") return bucket.startsWith("race_") && amount === 1;
  return /^(start|finish|quit)$/.test(event) && amount === 1;
}

export function parseMetrics(body: string) {
  const packet = /^(web|android|ios)\|([a-z0-9_,.=]+)$/.exec(body);
  if (!packet || body.length > 256) return null;
  const [, platform, events] = packet;
  const counts = new Map<string, number>();
  for (const value of events.split(",")) {
    const item = /^([a-z0-9_]+)\.([a-z0-9_]+)=([1-9][0-9]{0,5})$/.exec(value);
    if (!item || counts.size >= 5) return null;
    const [, event, bucket, n] = item;
    const key = event + "." + bucket;
    if (!valid(platform, event, bucket, Number(n)) || counts.has(key)) return null;
    counts.set(key, Number(n));
  }
  return { platform, counts };
}

export function openCounters(dir: string) {
  mkdirSync(dir, { recursive: true, mode: 0o700 });
  const db = new DatabaseSync(join(dir, "daily.sqlite"));
  db.exec(`PRAGMA busy_timeout=500;
    PRAGMA journal_mode=WAL;
    CREATE TABLE IF NOT EXISTS daily (
      day TEXT, platform TEXT, metric TEXT, total INTEGER NOT NULL,
      PRIMARY KEY(day, platform, metric)
    ) WITHOUT ROWID;`);
  const add = db.prepare(`INSERT INTO daily VALUES (?,?,?,?)
    ON CONFLICT(day, platform, metric) DO UPDATE SET total = total + excluded.total`);
  const prune = db.prepare("DELETE FROM daily WHERE day < date(?, '-364 days')");
  let lastDay = "";
  return {
    close: () => db.close(),
    record(packet: NonNullable<ReturnType<typeof parseMetrics>>, now = Date.now()) {
      const day = new Date(now + 19800000).toISOString().slice(0, 10); // IST
      db.exec("BEGIN IMMEDIATE");
      try {
        if (day !== lastDay) prune.run(day);
        for (const [key, n] of packet.counts) add.run(day, packet.platform, key, n);
        db.exec("COMMIT");
        lastDay = day;
      } catch (err) {
        db.exec("ROLLBACK");
        throw err;
      }
    },
  };
}
