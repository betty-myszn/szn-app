"use client";

import { useEffect, useState } from "react";
import { EVENTS } from "@/lib/events";

const pp = "var(--font-poppins), Poppins, sans-serif";

// A bar across the top of /baddie-coven naming the next live coven class, so someone clicking
// "save my spot" in an email lands on the class they were promised. It picks the next published
// coven event that links to this page, shows from a week before until 90 minutes after it starts,
// then disappears by itself. Client-side because only the browser knows the visitor's "now".
const CLASSES = EVENTS.filter((e) => e.kind === "coven" && e.href === "/baddie-coven" && e.status === "published" && e.startsAt);
const WEEK = 7 * 864e5;
const LENGTH = 90 * 6e4;

function dayWord(start: Date, now: Date) {
  const fmt = (d: Date) => d.toLocaleDateString("en-GB", { timeZone: "Europe/London" });
  if (fmt(start) === fmt(now)) return "TODAY";
  if (fmt(start) === fmt(new Date(now.getTime() + 864e5))) return "TOMORROW";
  return start.toLocaleDateString("en-GB", { timeZone: "Europe/London", weekday: "long" }).toUpperCase();
}

export default function CovenNextClassBanner() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(t);
  }, []);
  if (!now) return null;
  const ev = CLASSES.map((e) => ({ e, start: new Date(e.startsAt!) }))
    .filter(({ start }) => now.getTime() > start.getTime() - WEEK && now.getTime() < start.getTime() + LENGTH)
    .sort((a, b) => a.start.getTime() - b.start.getTime())[0];
  if (!ev) return null;
  const live = now >= ev.start;
  const name = (ev.e.subtitle ?? ev.e.title).replace(/^the\s+/i, "");
  const uk = ev.start.toLocaleTimeString("en-GB", { timeZone: "Europe/London", hour: "numeric", minute: "2-digit", hour12: true }).replace(":00", "").replace(" ", "");
  const ny = ev.start.toLocaleTimeString("en-US", { timeZone: "America/New_York", hour: "numeric", minute: "2-digit" }).replace(":00", "").replace(" ", "").toLowerCase();
  return (
    <a href="#join" className="no-underline block px-5 md:px-8" style={{ background: "var(--pink)", color: "var(--dark)", borderBottom: "var(--border)", padding: "14px 20px", fontFamily: pp, fontWeight: 800, fontSize: 14, lineHeight: 1.45, textAlign: "center", letterSpacing: "0.02em" }}>
      {live ? (
        <>🦄 The {name} is LIVE NOW · join the coven and come straight in →</>
      ) : (
        <>🦄 Join today and you&apos;re in the {name} {dayWord(ev.start, now)} · {uk} UK / {ny} New York →</>
      )}
    </a>
  );
}
