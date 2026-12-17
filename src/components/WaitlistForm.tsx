"use client";

import { useState } from "react";
import { OFFERS, type OfferSlug } from "@/lib/offers";
import { signListEntries } from "@/lib/sign-lists";
import { track, EVENTS } from "@/lib/analytics";
import BirthDetailsFields, { type BirthDetails } from "@/components/BirthDetailsFields";

const pp = "var(--font-poppins), Poppins, sans-serif";

// The one waitlist form every offer page uses. Posts to /api/waitlist with the offer's slug, so the
// signup is saved in Supabase and tagged in Brevo for that offer only. The confirmation replaces the
// form in place; a repeat signup gets the same warm confirmation, never an error.

const CONFIRM: Record<OfferSlug, { title: string; body: string }> = {
  "baddie-coven-la": {
    title: "See you in LA, witch 🌴",
    body: "You're on the LA coven waitlist, which means the dates, the location and the price of our in-person coven land in your inbox before anybody else hears a whisper.",
  },
  "baddie-coven-nyc": {
    title: "See you in New York, baddie 🗽",
    body: "You're on the NYC coven waitlist, so the first Baddie Brunch date, the spot and the price land in your inbox before anybody else hears a whisper.",
  },
  "rich-btch-rising": {
    title: "YESSSS, you're on the list 💸",
    body: "Your rich b*tch era has officially been put on notice. You'll be the first to know the second your money report opens, so keep an eye on your inbox (and your bank balance, obviously).",
  },
  "rich-btch-rising-programme": {
    title: "YESSSS witch, you're on the list 💸",
    body: "Your rich b*tch era just got its very first spell. We open on Monday the 11th of January, and first pick of the 10 spots in Rich B*tch Rising lands in your inbox before anybody else hears a whisper, so keep an eye out (and maybe clear a little space on your altar).",
  },
  "bad-btch-report": {
    title: "OMGGGG you're in 💜",
    body: "Consider this your first act of taking up MORE space. The moment The Bad B*tch Report opens, you'll hear it from us before anyone else does.",
  },
  "baddie-coven": {
    title: "Welcome to the coven, witch 🦄",
    body: "Your name is written in the book (glitter pen, obviously). We'll send the doors, the dates and the first spell straight to your inbox before anyone else hears a thing.",
  },
  mastermind: {
    title: "Application received, babe 🪐",
    body: "Future you just did a little happy dance. I read every single application myself, and I'll be in touch to chat about your 2027 and whether one of the 8 spots is yours, so keep an eye on your inbox.",
  },
  retreat: {
    title: "Application received, babe 🌴",
    body: "OMG we're SO excited you applied. I read every single application myself, and I'll be in touch to chat about whether Tulum is your next chapter, so keep an eye on your inbox.",
  },
  book: {
    title: "SOOOO happy you're here 📚",
    body: "You're on the list for the MY SZN book. We'll tell you the moment there's a cover to swoon over, a date to circle and a way to get your hands on it.",
  },
  "money-workshop": {
    title: "YESSS, your spot is saved 💸",
    body: "See you on Sunday 15 November at 6pm UK, 1pm New York or 10am LA, babe. Your joining link is on its way to your inbox, so bring a notebook and your biggest money dreams.",
  },
  "sag-workshop": {
    title: "YESSS, your spot is saved ♐",
    body: "See you on Sunday 6th of December at 3:30pm LA, 5:30pm Mexico City, 6:30pm New York or 11:30pm UK, babe. Your joining link is on its way to your inbox, so find somewhere comfy for the hypnosis, Sag baddie.",
  },
  ...signListEntries((_s, info) => ({
    title: `YESSS, you're on the ${info.name} list ${info.glyph}`,
    body: `Every big ${info.name} date of 2027 lands in your inbox before it happens, babe, ${info.next}, so keep an eye out.`,
  })),
};

/** An application question. Answers are saved together in the signup's one answer field. */
export interface ApplicationQuestion {
  label: string;
  type?: "text" | "textarea" | "select";
  options?: string[];
  required?: boolean;
}

export default function WaitlistForm({
  offer,
  question,
  questions,
  submitLabel,
  tone = "light",
  noBirth = false,
}: {
  offer: OfferSlug;
  /** Optional extra question, saved alongside the signup. */
  question?: string;
  /** Turns the waitlist into an application (the retreat): several questions, saved as Q + A text. */
  questions?: ApplicationQuestion[];
  submitLabel?: string;
  tone?: "light" | "dark";
  /** Skip the birth fields (Rich B*tch Rising: name + email only, birth details come after she joins). */
  noBirth?: boolean;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [answer, setAnswer] = useState("");
  const [answers, setAnswers] = useState<string[]>(() => (questions ?? []).map(() => ""));
  const [birth, setBirth] = useState<BirthDetails>({ dateOfBirth: "", birthTime: "", birthTimeApproximate: false, location: null });
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");
  const dark = tone === "dark";
  const ink = dark ? "#fff" : "var(--dark)";

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    // Birth details are required on every waitlist (Betty, 13 Oct 2026).
    if (!noBirth && !birth.location) {
      setError("Pick your birth place from the list so we can find the exact spot, babe");
      setState("error");
      return;
    }
    setState("sending");
    setError("");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          offer,
          name,
          email,
          answer: questions
            ? questions.map((q, i) => `${q.label}\n${answers[i].trim() || "(left blank)"}`).join("\n\n")
            : answer,
          birth: noBirth ? undefined : birth,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Something glitched, try again in a sec");
      track(EVENTS.LEAD, { source: `waitlist-${offer}`, offer });
      setState("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something glitched, try again in a sec");
      setState("error");
    }
  }

  if (state === "done") {
    const c = CONFIRM[offer];
    return (
      <div role="status" style={{ border: "var(--border)", borderRadius: 20, background: dark ? "rgba(255,255,255,0.06)" : "#fff", padding: "28px 24px", color: ink }}>
        <div style={{ fontFamily: pp, fontSize: 26, fontWeight: 800, lineHeight: 1.15 }}>{c.title}</div>
        <p style={{ fontSize: 16, lineHeight: 1.7, marginTop: 12 }}>{c.body}</p>
      </div>
    );
  }

  const field: React.CSSProperties = {
    width: "100%",
    border: "var(--border)",
    borderRadius: 12,
    padding: "15px 16px",
    fontSize: 16, // 16px stops iOS zooming into the field
    background: "#fff",
    color: "var(--dark)",
  };
  const label: React.CSSProperties = { fontSize: 11, fontWeight: 800, letterSpacing: "0.12em", textTransform: "uppercase", color: ink, display: "block", marginBottom: 6 };

  return (
    <form onSubmit={submit} className="flex flex-col gap-4" style={{ maxWidth: 520 }}>
      <div>
        <label htmlFor={`wl-name-${offer}`} style={label}>first name</label>
        <input id={`wl-name-${offer}`} style={field} value={name} onChange={(e) => setName(e.target.value)} autoComplete="given-name" />
      </div>
      <div>
        <label htmlFor={`wl-email-${offer}`} style={label}>email</label>
        <input id={`wl-email-${offer}`} style={field} type="email" required value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" inputMode="email" />
      </div>
      {!noBirth && (
        <BirthDetailsFields
          value={birth}
          onChange={(patch) => setBirth((b) => ({ ...b, ...patch }))}
          labelStyle={label}
          inputStyle={field}
          noteColor={dark ? "rgba(255,255,255,0.85)" : "var(--grey)"}
        />
      )}
      {questions?.map((q, i) => {
        const id = `wl-q${i}-${offer}`;
        const set = (v: string) => setAnswers((a) => a.map((x, j) => (j === i ? v : x)));
        return (
          <div key={q.label}>
            <label htmlFor={id} style={label}>{q.label}{q.required ? "" : " (optional)"}</label>
            {q.type === "select" ? (
              <select id={id} style={field} required={q.required} value={answers[i]} onChange={(e) => set(e.target.value)}>
                <option value="">Pick one</option>
                {q.options?.map((o) => <option key={o} value={o}>{o}</option>)}
              </select>
            ) : q.type === "textarea" ? (
              <textarea id={id} style={{ ...field, minHeight: 90, resize: "vertical" }} required={q.required} value={answers[i]} onChange={(e) => set(e.target.value)} />
            ) : (
              <input id={id} style={field} required={q.required} value={answers[i]} onChange={(e) => set(e.target.value)} />
            )}
          </div>
        );
      })}
      {question && (
        <div>
          <label htmlFor={`wl-q-${offer}`} style={label}>{question} (optional)</label>
          <textarea id={`wl-q-${offer}`} style={{ ...field, minHeight: 90, resize: "vertical" }} value={answer} onChange={(e) => setAnswer(e.target.value)} />
        </div>
      )}
      <button
        type="submit"
        disabled={state === "sending"}
        style={{ background: "var(--pink)", color: "#fff", fontFamily: pp, fontSize: 15, fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase", padding: "20px 28px", border: "none", cursor: "pointer", opacity: state === "sending" ? 0.7 : 1 }}
      >
        {state === "sending" ? "sending..." : submitLabel ?? OFFERS[offer].cta}
      </button>
      {state === "error" && <p role="alert" style={{ fontSize: 14, fontWeight: 700, color: dark ? "#fff" : "var(--pink)" }}>{error}</p>}
    </form>
  );
}
