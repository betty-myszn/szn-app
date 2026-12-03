import Link from "next/link";
import { Band } from "@/components/Offer";
import { covenIsOpen } from "@/lib/coven-launch";
import { SESSION_OPTIONS } from "@/lib/baddie-sessions";

// The upsell block every free workshop / free event landing page carries (Betty, 3 Dec 2026: "always
// do this on any landing pages for free things"): the Bad B*tch Coven and a 1:1 Baddie Session.
// Buttons go to each offer's own sales page, which handles checkout and the founding window, so this
// never sends her to the wrong waitlist form. Prices come from the offer configs, never typed here.

const pp = "var(--font-poppins), Poppins, sans-serif";
const card = { border: "2px solid var(--dark)", borderRadius: 22, background: "#fff", padding: "26px 24px", color: "var(--dark)", boxShadow: "8px 10px 0 var(--pink)" } as const;
const btn = { display: "inline-block", marginTop: 18, background: "var(--dark)", color: "#fff", fontFamily: pp, fontSize: 14, fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase", padding: "16px 26px" } as const;

export default function FreeEventUpsells({
  title = "this is just",
  accent = "the beginning.",
  intro = "When you're ready to go deeper than one free workshop, here's where we go next, babe.",
}: { title?: string; accent?: string; intro?: string }) {
  const session = SESSION_OPTIONS[0];
  const founding = covenIsOpen(Date.now());
  return (
    <Band tone="pinkLight" wide tag="go deeper with me" title={title} accent={accent}>
      <p>{intro}</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6" style={{ marginTop: 26 }}>
        <div className="holo-edge" style={card}>
          <span style={{ fontSize: 30 }}>🦄</span>
          <div style={{ fontFamily: pp, fontSize: 22, fontWeight: 800, lineHeight: 1.15, margin: "10px 0 8px" }}>The Bad B*tch Coven</div>
          <p style={{ margin: 0, fontSize: 15.5, lineHeight: 1.65 }}>Keep this energy going every single month. Inside the coven you get your own personalised platform built around YOUR chart and Human Design, a live coven workshop with me every month and a whole coven of baddies going after big lives right alongside you.</p>
          <p style={{ margin: "12px 0 0", fontSize: 15, lineHeight: 1.6, fontWeight: 800 }}>
            {founding ? "$44 a month founding price, locked in for as long as you stay, until midnight UK on Christmas Eve." : "Join the waitlist to hear the moment the coven opens again."}
          </p>
          <Link href="/baddie-coven" className="no-underline" style={btn}>{founding ? "join the coven" : "see the coven"}</Link>
        </div>
        <div className="holo-edge" style={card}>
          <span style={{ fontSize: 30 }}>💅</span>
          <div style={{ fontFamily: pp, fontSize: 22, fontWeight: 800, lineHeight: 1.15, margin: "10px 0 8px" }}>A Baddie Session with me</div>
          <p style={{ margin: 0, fontSize: 15.5, lineHeight: 1.65 }}>{session.minutes} minutes, one to one, built around your astrology and Human Design, with hypnosis, mindset work and energy work to rewire whatever is keeping you small. You leave with your recording, your own reports and an action plan for what comes next.</p>
          <p style={{ margin: "12px 0 0", fontSize: 15, lineHeight: 1.6, fontWeight: 800 }}>${session.priceUsd} for {session.minutes} minutes with me.</p>
          <Link href="/baddie-sessions" className="no-underline" style={btn}>book my session</Link>
        </div>
      </div>
    </Band>
  );
}
