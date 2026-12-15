"use client";

// In-person coven events (brunches, dinners, rituals), read straight from src/lib/events.ts, so adding an
// "irl" event there puts it here too. Used on the members' coven home and the /baddie-coven sales page.
// Filters by date after mount so a static page never shows an event that's already happened.

import { useEffect, useState, type CSSProperties } from "react";
import Link from "next/link";
import { eventCity, eventHref, upcomingIrlEvents } from "@/lib/events";

const pp = "var(--font-poppins), Poppins, sans-serif";
const label: CSSProperties = { fontFamily: pp, fontSize: 12, fontWeight: 800, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--dark)" };

export default function CovenIrlEvents({ heading = true }: { heading?: boolean }) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => setNow(Date.now()), []);
  // Before mount, keep it to published events so the server render and the first client render match.
  const events = upcomingIrlEvents(now ?? 0);
  if (events.length === 0) return null;

  return (
    <section id="irl">
      {heading && (
        <>
          <div style={label}>🪩 the coven, in real life</div>
          <h2 className="display" style={{ fontSize: "clamp(34px, 5vw, 58px)", lineHeight: 1, margin: "10px 0 0" }}>
            meet your baddies <span style={{ color: "var(--pink)" }}>IRL.</span>
          </h2>
          <p style={{ fontSize: 17, lineHeight: 1.55, fontWeight: 600, margin: "12px 0 0", maxWidth: 640, color: "var(--dark)" }}>
            Brunches, dinners and rituals with me and your coven, face to face, so grab a seat in your city and come meet the girls you&apos;ve been chatting to allll month. 💖
          </p>
        </>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" style={{ gap: 18, marginTop: heading ? 24 : 0 }}>
        {events.map((e, i) => (
          <Link
            key={e.slug}
            href={eventHref(e)}
            className="no-underline flex flex-col"
            style={{ border: "var(--border)", borderRadius: 20, overflow: "hidden", boxShadow: `6px 6px 0 ${i % 2 ? "var(--pink)" : "var(--dark)"}`, background: "#fff", color: "var(--dark)" }}
          >
            <div style={{ position: "relative", aspectRatio: "4 / 3", background: "var(--lav-light)", borderBottom: "var(--border)" }}>
              {e.image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={e.image} alt={e.imageAlt ?? ""} loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: e.imagePosition ?? "center", display: "block" }} />
              )}
              <span className="holo-sticker" style={{ position: "absolute", left: 12, top: 12, transform: "rotate(-3deg)", fontSize: 12 }}>📍 {eventCity(e)}</span>
            </div>
            <div className="flex flex-col flex-1" style={{ padding: "18px 20px 20px", gap: 8 }}>
              <span style={{ fontFamily: pp, fontSize: 19, fontWeight: 800, lineHeight: 1.2 }}>{e.title}</span>
              <span style={{ fontSize: 15, fontWeight: 700, lineHeight: 1.4 }}>{e.dateLabel}</span>
              {e.venue && <span style={{ fontSize: 15, lineHeight: 1.4 }}>{e.venue.name}</span>}
              <span style={{ fontSize: 15, fontWeight: 700, lineHeight: 1.4 }}>{e.priceText ?? `$${e.price}`}</span>
              <span className="btn-pink" style={{ marginTop: "auto", alignSelf: "flex-start", background: "var(--pink)", color: "#fff", fontFamily: pp, fontSize: 13, fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase", padding: "12px 18px" }}>
                {e.cta}
              </span>
            </div>
          </Link>
        ))}
      </div>
      <p style={{ fontSize: 15, fontWeight: 700, margin: "18px 0 0", color: "var(--dark)" }}>
        Want the coven in your city? <Link href="/irl-host" style={{ color: "var(--dark)", textDecoration: "underline" }}>Apply to host it →</Link>
      </p>
    </section>
  );
}
