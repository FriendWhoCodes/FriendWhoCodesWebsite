// Run after npm run build with node --experimental-strip-types --test tests/metrics.mjs.
import test from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { mkdtempSync, rmSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { parseMetrics, openCounters } from "../lib/metrics.ts";

test("accept only predefined buckets and valid counts", () => {
  for (const body of ["web|google.game=1","web|redirect.play=1","web|apple.home=1",
    "ios|first.all=1,active.all=1,session.all=1,view.menu=1","android|d1.all=1,session.all=1,view.settings=1",
    "android|clear.race_100=1","ios|play.tutorial=30000","android|quit.duel=1",
    "android|tutorial_held.all=1,tutorial_flicked.all=1,tutorial_done.all=1","ios|tutorial_skip.all=1",
    "web|visible.game=234,leave.game=1","ios|background.playing=1"]) assert.ok(parseMetrics(body), body);
  for (const body of ["web|view.alok=1", "ios|user.name=1","web|view.game=2", "ios|clear.race_101=1",
    "android|active.all=1,active.all=1","web|visible.home=-5", "ios|play.daily=300001",
    "web|view.game=1,user=player","web|google.game=1?utm=private","ios|view.menu=1\n"]) assert.equal(parseMetrics(body), null, body);
});

test("IST rollover, accumulation, retention and reopen", t => {
  const dir = mkdtempSync(join(tmpdir(),"metrics-unit-"));
  t.after(() => rmSync(dir,{recursive:true,force:true}));
  const db = openCounters(dir);
  const event = parseMetrics("ios|start.herd=1");
  for (const time of ["2025-12-19T18:29Z","2026-12-19T18:28Z","2026-12-19T18:29Z","2026-12-19T18:30Z"])
    db.record(event, Date.parse(time));
  db.close();
  const reader = new DatabaseSync(join(dir,"daily.sqlite"),{readOnly:true});
  assert.deepEqual(reader.prepare("select day,total from daily order by day").all().map(r=>[r.day,r.total]),
    [["2026-12-19",2],["2026-12-20",1]]);
  reader.close();
});

test("production API is write-only, bounded and rejects cross-site events", async t => {
  const dir = mkdtempSync(join(tmpdir(),"metrics-http-"));
  const server = spawn(process.execPath,[".next/standalone/server.js"], {
    env:{...process.env,FWC_METRICS_DIR:dir,HOSTNAME:"127.0.0.1",PORT:"35789"},stdio:["ignore","pipe","inherit"]});
  t.after(async () => {
    if (server.exitCode === null) { server.kill(); await once(server,"exit"); }
    rmSync(dir,{recursive:true,force:true});
  });
  const url="http://127.0.0.1:35789/api/metrics";
  const post = (body,headers={})=>fetch(url,{method:"POST",body,headers});
  for await (const buf of server.stdout) { if (/Ready|Started|ready in/i.test(String(buf))) break; }
  assert.equal((await fetch(url)).status,405);
  assert.equal((await post("android|start.herd=1")).status,204);
  assert.equal((await post("ios|active.all=1,d1.all=1,session.all=1,view.menu=1")).status,204);
  assert.equal((await post("web|view.game=1",{origin:"https://friendwhocodes.com"})).status,204);
  assert.equal((await post("web|view.game=1",{origin:"https://elsewhere.example"})).status,403);
  assert.equal((await post("x".repeat(300))).status,413);
  assert.equal((await post("web|view.invalid=1")).status,400);
  const db = new DatabaseSync(join(dir,"daily.sqlite"),{readOnly:true});
  assert.equal(db.prepare("select count(*) as n from daily").get().n,6);
  db.close();
});
