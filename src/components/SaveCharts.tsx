"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import type { BirthData } from "@/types/chart";
import { encodeBirthData } from "@/lib/url-params";
import { useMember } from "@/lib/use-member";
import { track, EVENTS } from "@/lib/analytics";

const poppins = "var(--font-poppins), Poppins, sans-serif";
export const LEAD_EMAIL_KEY = "myszn_lead_email";

// Saving a free chart. There's no account behind it, so "saved" means she gets her own permanent
// link by email (and can copy it straight away): /results rebuilds BOTH charts from the birth
// details in that link, on any device. A logged-in member's chart already lives on her account, so
// she sees that instead of a form.
export default function SaveCharts({ birthData }: { birthData: BirthData }) {
  const { member, ready } = useMember();
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  // If she gave her email on the chart form, it's already filled in here.
  useEffect(() => {
    try {
      const saved = localStorage.getItem(LEAD_EMAIL_KEY);
      if (saved) setEmail((v) => v || saved);
    } catch {}
  }, []);

  const link = () => `${window.location.origin}/results?${encodeBirthData(birthData)}`;

  const send = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setState("sending");
    try {
      const res = await fetch("/api/save-chart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, birthData }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "That didn't send, try again in a sec");
      try { localStorage.setItem(LEAD_EMAIL_KEY, email.trim()); } catch {}
      setState("sent");
      track(EVENTS.LEAD, { source: "save-chart" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "That didn't send, try again in a sec");
      setState("idle");
    }
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link());
      setCopied(true);
      track(EVENTS.CTA_CLICK, { label: "copy_chart_link", location: "save_charts" });
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.prompt("Copy your chart link:", link());
    }
  };

  const btn: React.CSSProperties = {
    fontFamily: poppins,
    fontSize: 12,
    fontWeight: 800,
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    padding: "14px 22px",
    cursor: "pointer",
    border: "none",
    whiteSpace: "nowrap",
  };

  return (
    <section id="save-charts" className="px-5 md:px-8 py-12" style={{ background: "var(--dark)", scrollMarginTop: 80 }}>
      <div className="max-w-2xl mx-auto text-center" style={{ border: "2px solid var(--pink)", padding: "32px 22px" }}>
        <div className="tag mb-3" style={{ color: "var(--pink)" }}>☉ ◈ keep them forever</div>
        <h2 style={{ fontFamily: poppins, fontSize: "clamp(26px, 4.5vw, 38px)", fontWeight: 800, letterSpacing: "-1px", lineHeight: 1.05, color: "#fff", marginBottom: 12 }}>
          save <span className="pk">both your charts.</span>
        </h2>

        {ready && member ? (
          <>
            <p style={{ fontSize: 15, lineHeight: 1.7, color: "#fff", marginBottom: 18 }}>
              They&apos;re already saved to your account, babe, so they&apos;re waiting for you every time you log in.
            </p>
            <Link href="/my-chart" className="btn-pink">open my chart</Link>
          </>
        ) : state === "sent" ? (
          <p style={{ fontSize: 15, lineHeight: 1.7, color: "#fff" }}>
            Sent! Your birth chart and your Human Design are in your inbox at <strong>{email}</strong>. Star that
            email, because the link inside it opens both charts again any time. If it isn&apos;t there in a minute, peek in promotions or spam.
          </p>
        ) : (
          <>
            <p style={{ fontSize: 15, lineHeight: 1.7, color: "#fff", marginBottom: 20, maxWidth: 480, marginLeft: "auto", marginRight: "auto" }}>
              Pop your email in and I&apos;ll send you your own link, so your birth chart and your Human Design open right
              back up on any phone or laptop, with no password and nothing to sign up for.
            </p>
            <form onSubmit={send} className="flex flex-col sm:flex-row gap-3 justify-center" style={{ maxWidth: 480, margin: "0 auto" }}>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your email"
                aria-label="Your email"
                autoComplete="email"
                style={{ flex: 1, minWidth: 0, padding: "14px 16px", border: "1.5px solid #fff", background: "#fff", color: "#1a1a1a", fontSize: 15 }}
              />
              <button type="submit" disabled={state === "sending"} style={{ ...btn, background: "var(--pink)", color: "#fff" }}>
                {state === "sending" ? "sending..." : "email me my charts"}
              </button>
            </form>
            {error && <p role="alert" style={{ marginTop: 12, fontSize: 14, color: "var(--pink)", fontWeight: 700 }}>{error}</p>}
            <button
              type="button"
              onClick={copy}
              style={{ ...btn, marginTop: 14, background: "transparent", color: "#fff", border: "1.5px solid #fff", padding: "10px 18px", fontSize: 11 }}
            >
              {copied ? "link copied ✓" : "or copy my chart link"}
            </button>
          </>
        )}
      </div>
    </section>
  );
}
