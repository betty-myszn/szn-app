import type { Metadata } from "next";
import Link from "next/link";
import SaturnNeptuneForYou from "@/components/SaturnNeptuneForYou";
import { SN_DATES, SN_STORY, SN_PLANETS, SN_MOVES, SN_PROMPTS } from "@/lib/saturn-neptune-aries";

export const metadata: Metadata = {
  title: "Saturn + Neptune Direct in Aries, December 2026: What It Means for You",
  description:
    "Saturn turns direct at 7°55' Aries on 10 December 2026 and Neptune at 1°37' Aries on 12 December, as Jupiter turns retrograde in Leo. What it means, and what it means for your chart.",
  alternates: { canonical: "/saturn-neptune-direct" },
};

const pp = "var(--font-poppins), Poppins, sans-serif";
const tag: React.CSSProperties = { fontSize: 11, fontWeight: 800, letterSpacing: "0.16em", textTransform: "uppercase", marginBottom: 14 };
const h2: React.CSSProperties = { fontFamily: pp, fontSize: "clamp(30px, 5vw, 48px)", fontWeight: 800, letterSpacing: "-1px", lineHeight: 1.02, marginBottom: 18 };
const card: React.CSSProperties = { background: "#fff", color: "var(--dark)", border: "var(--border)", borderRadius: 18, padding: "20px 20px 18px" };

export default function SaturnNeptuneDirectPage() {
  return (
    <main>
      {/* Hero */}
      <section className="px-5 md:px-8 py-16 md:py-24" style={{ background: "var(--dark)", color: "#fff" }}>
        <div className="max-w-4xl mx-auto">
          <div style={{ ...tag, color: "var(--pink)" }}>🪐 🫧 december 2026 · aries</div>
          <h1 style={{ fontFamily: pp, fontSize: "clamp(40px, 8vw, 88px)", fontWeight: 800, letterSpacing: "-2px", lineHeight: 0.95, margin: 0 }}>
            saturn + neptune <span className="pk">go direct.</span>
          </h1>
          <p style={{ fontSize: "clamp(17px, 2.4vw, 21px)", lineHeight: 1.6, fontWeight: 600, marginTop: 22, maxWidth: 720 }}>
            The two planets that rewrote 2026 both turn forward in Aries this weekend, within two days of each other. The dream you&apos;ve been seeing gets clearer, and the work you put into it finally starts to stick.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3" style={{ marginTop: 30 }}>
            {SN_DATES.map((d) => (
              <div key={d.name} style={{ border: "2px solid #fff", borderRadius: 16, padding: "14px 16px" }}>
                <div style={{ fontFamily: pp, fontWeight: 800, fontSize: 16 }}>{d.emoji} {d.name}</div>
                <div style={{ fontSize: 14, lineHeight: 1.5, marginTop: 4 }}>{d.when}</div>
                <div style={{ fontSize: 14, lineHeight: 1.5, fontWeight: 800, color: "var(--pink)" }}>{d.where}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* For you, high up the page so nobody has to scroll for it */}
      <section className="px-5 md:px-8 py-14 md:py-20" style={{ background: "var(--pink)", borderTop: "var(--border)", borderBottom: "var(--border)" }}>
        <div className="max-w-3xl mx-auto">
          <div style={{ ...tag, color: "var(--dark)" }}>✨ what it means for you</div>
          <h2 style={{ ...h2, color: "var(--dark)" }}>where it lands in your chart.</h2>
          <SaturnNeptuneForYou />
        </div>
      </section>

      {/* The story so far */}
      <section className="px-5 md:px-8 py-14 md:py-20" style={{ background: "var(--lav)", borderBottom: "var(--border)" }}>
        <div className="max-w-5xl mx-auto">
          <div style={{ ...tag, color: "var(--dark)" }}>📖 the story of 2026</div>
          <h2 style={{ ...h2, color: "var(--dark)" }}>how we got here.</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {SN_STORY.map((s) => (
              <div key={s.t} style={card}>
                <div style={{ fontFamily: pp, fontWeight: 800, fontSize: 17, marginBottom: 6 }}>{s.t}</div>
                <p style={{ fontSize: 15, lineHeight: 1.55, margin: 0 }}>{s.b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The three planets */}
      <section className="px-5 md:px-8 py-14 md:py-20" style={{ background: "#fff", borderBottom: "var(--border)" }}>
        <div className="max-w-4xl mx-auto">
          <div style={{ ...tag, color: "var(--dark)" }}>🔭 the planets</div>
          <h2 style={{ ...h2, color: "var(--dark)" }}>what each one is doing.</h2>
          <div className="grid gap-4">
            {SN_PLANETS.map((p) => (
              <details key={p.name} style={{ ...card, padding: "18px 22px" }}>
                <summary style={{ fontFamily: pp, fontWeight: 800, fontSize: 19, cursor: "pointer" }}>
                  {p.emoji} {p.name}: <span className="pk">{p.line}</span>
                </summary>
                <p style={{ fontSize: 16, lineHeight: 1.6, margin: "12px 0 0" }}>{p.body}</p>
                <p style={{ fontSize: 15, lineHeight: 1.55, margin: "10px 0 0" }}><strong>☀️ at its best:</strong> {p.light}</p>
                <p style={{ fontSize: 15, lineHeight: 1.55, margin: "6px 0 0" }}><strong>🌑 watch for:</strong> {p.shadow}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* What to do */}
      <section className="px-5 md:px-8 py-14 md:py-20" style={{ background: "var(--pink-light)", borderBottom: "var(--border)" }}>
        <div className="max-w-5xl mx-auto">
          <div style={{ ...tag, color: "var(--dark)" }}>🧱 your moves</div>
          <h2 style={{ ...h2, color: "var(--dark)" }}>what to do this weekend.</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {SN_MOVES.map((m) => (
              <div key={m.t} style={card}>
                <div style={{ fontSize: 26 }} aria-hidden="true">{m.emoji}</div>
                <div style={{ fontFamily: pp, fontWeight: 800, fontSize: 17, margin: "6px 0" }}>{m.t}</div>
                <p style={{ fontSize: 15, lineHeight: 1.55, margin: 0 }}>{m.b}</p>
              </div>
            ))}
          </div>
          <div style={{ ...card, marginTop: 20 }}>
            <div style={{ fontFamily: pp, fontWeight: 800, fontSize: 17, marginBottom: 10 }}>✍️ journal prompts</div>
            <ul style={{ margin: 0, paddingLeft: 20, display: "grid", gap: 8 }}>
              {SN_PROMPTS.map((q) => <li key={q} style={{ fontSize: 16, lineHeight: 1.5 }}>{q}</li>)}
            </ul>
          </div>
        </div>
      </section>

      {/* Close */}
      <section className="px-5 md:px-8 py-16 md:py-20 text-center" style={{ background: "var(--dark)", color: "#fff" }}>
        <div className="max-w-2xl mx-auto">
          <h2 style={{ ...h2, color: "#fff" }}>read 2027 against <span className="pk">your chart.</span></h2>
          <p style={{ fontSize: 17, lineHeight: 1.6, fontWeight: 600, marginBottom: 26 }}>
            Inside the Bad B*tch Coven every transit is read through your own houses, with a live coven circle with me every month and a coven of baddies building alongside you.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/baddie-coven" className="btn-pink no-underline">join the coven</Link>
            <Link href="/blog/saturn-neptune-direct-aries-2026" className="no-underline" style={{ border: "2px solid #fff", color: "#fff", borderRadius: 999, padding: "14px 22px", fontFamily: pp, fontWeight: 800 }}>read the full guide →</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
