"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { game } from "@/lib/holdYourHorses";

function group(path: string) {
  if (path === "/") return "home";
  if (path === game.path) return "game";
  if (path.startsWith(game.path + "/")) return "help";
  const first = path.split("/")[1];
  return ["work", "blog", "about", "contact", "play"].includes(first) ? first : "other";
}

function blocked() {
  return navigator.doNotTrack === "1" || ("globalPrivacyControl" in navigator && navigator.globalPrivacyControl)
    || navigator.webdriver;
}

function count(events: string) {
  if (blocked()) return;
  void fetch("/api/metrics", {
    method: "POST", body: "web|" + events, keepalive: true, credentials: "omit",
    referrerPolicy: "no-referrer", redirect: "error",
  }).catch(() => {});
}

// Remember only days on this browser, and only with permission. No visit identifier.
const key = "fwc.returnDays";
function remember(join = false) {
  if (blocked()) return false;
  try {
    const today = Math.floor((Date.now() + 19800000) / 86400000);
    const raw = localStorage.getItem(key);
    if (!raw && !join) return false;
    const [first, last] = (raw || today + ":0").split(":").map(Number);
    if (!Number.isInteger(first) || !Number.isInteger(last)) return false;
    if (today > last) {
      localStorage.setItem(key, first + ":" + today);
      count("active.all=1" + (!raw ? ",first.all=1" : today === first + 1 ? ",d1.all=1" : ""));
    }
    return true;
  } catch { return false; }
}

export function ReturnChoice() {
  const [allowed, setAllowed] = useState<boolean | null>(null);
  useEffect(() => {
    if (!blocked()) {
      try { setAllowed(!!localStorage.getItem(key)); } catch { /* storage disabled */ }
    }
  }, []);
  if (allowed === null) return null;
  return (
    <button type="button" aria-pressed={allowed} className="text-xs text-muted underline underline-offset-4"
      title="Optional. Keep visit days in this browser to count next-day returns without an ID."
      onClick={() => {
        if (!allowed) setAllowed(remember(true));
        else {
          try { localStorage.removeItem(key); } catch { return; }
          setAllowed(false);
        }
      }}>
      {allowed ? "Stop counting my return visits" : "Allow counting my return visits"}
    </button>
  );
}

export function SiteMetrics() {
  const path = usePathname();
  useEffect(() => {
    if (blocked()) return;
    const page = group(path);
    let since: number | undefined;
    let viewed = false;
    function start() {
      if (document.visibilityState !== "visible" || since !== undefined) return;
      if (!viewed) {
        count("view." + page + "=1");
        remember();
        viewed = true;
      }
      since = performance.now();
    }
    function flush(stop: boolean) {
      if (since === undefined) return;
      const now = performance.now();
      const elapsed = Math.min(300000, Math.round(now - since));
      since = stop ? undefined : now;
      const events = [];
      if (elapsed > 0) events.push("visible." + page + "=" + elapsed);
      if (stop) events.push("leave." + page + "=1");
      if (events.length) count(events.join(","));
    }
    function hide() { flush(true); }
    function visibility() { if (document.hidden) hide(); else start(); }
    function click(e: MouseEvent) {
      if (!(e.target instanceof Element) || !e.isTrusted) return;
      const link = e.target.closest("a");
      if (!link) return;
      const u = new URL(link.href, location.href);
      if (u.hostname === "play.google.com" && u.searchParams.get("id") === "com.friendwhocodes.holdyourhorses")
        count("google." + page + "=1");
      else if (u.hostname === "apps.apple.com" && u.pathname.includes("/id6831538911"))
        count("apple." + page + "=1");
      else if (u.origin === location.origin && u.pathname === game.path && page !== "game")
        count("open_game." + page + "=1");
    }
    const frame = requestAnimationFrame(start);
    const timer = setInterval(() => flush(false), 30000);
    document.addEventListener("visibilitychange", visibility);
    document.addEventListener("click", click, true);
    window.addEventListener("pagehide", hide);
    window.addEventListener("pageshow", start);
    return () => {
      cancelAnimationFrame(frame);
      clearInterval(timer);
      document.removeEventListener("visibilitychange", visibility);
      document.removeEventListener("click", click, true);
      window.removeEventListener("pagehide", hide);
      window.removeEventListener("pageshow", start);
      hide();
    };
  }, [path]);
  return null;
}
