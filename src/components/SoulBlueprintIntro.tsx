// "Your chart is your soul blueprint", from Betty's Sag workshop deck (slide 4), in her words.
// Sits on /chart above the birth details form, so she knows why a chart matters before she fills it in.

import WorkshopClip from "@/components/WorkshopClip";

const pp = "var(--font-poppins), Poppins, sans-serif";

const cardStyle: React.CSSProperties = { background: "#fff", color: "var(--dark)", border: "var(--border)", borderRadius: 18, padding: "18px 20px" };

export default function SoulBlueprintIntro() {
  return (
    <section className="px-5 md:px-8 py-12 md:py-14" style={{ background: "var(--lav)", borderBottom: "var(--border)" }}>
      <div className="max-w-2xl mx-auto">
        <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--dark)", marginBottom: 12 }}>🧬 your soul blueprint</div>
        <h2 style={{ fontFamily: pp, fontSize: "clamp(28px, 5vw, 42px)", fontWeight: 800, letterSpacing: "-1px", lineHeight: 1.02, color: "var(--dark)", marginBottom: 14 }}>
          your chart is your <span style={{ background: "#fff", padding: "0 8px", border: "var(--border)", display: "inline-block", transform: "rotate(-1.5deg)" }}>soul blueprint.</span>
        </h2>
        <p style={{ fontSize: 17, lineHeight: 1.6, fontWeight: 600, color: "var(--dark)", marginBottom: 20 }}>
          Your astrology is a snapshot of the planets at the exact moment you arrived, and your Human Design shows the mechanics of how your energy works. Together they&apos;re the blueprint you came in with: how you love, earn, decide and shine.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div style={cardStyle}>
            <div style={{ fontFamily: pp, fontWeight: 800, fontSize: 16 }}>🪐 your astrology</div>
            <p style={{ fontSize: 15, lineHeight: 1.55, margin: "6px 0 0" }}>Where every planet was the second you arrived, and what that says about who you&apos;re here to become.</p>
          </div>
          <div style={cardStyle}>
            <div style={{ fontFamily: pp, fontWeight: 800, fontSize: 16 }}>✨ your human design</div>
            <p style={{ fontSize: 15, lineHeight: 1.55, margin: "6px 0 0" }}>The neutrino stream passing through you at birth, and about three months before it, stamps your design into you. Think of it as your soul contract for this lifetime.</p>
          </div>
        </div>
        <p style={{ fontFamily: pp, fontWeight: 800, fontSize: 18, color: "var(--dark)", margin: "22px 0 0" }}>
          🦋 the whole point: to become the most of you that you can possibly be. 💖
        </p>
        <WorkshopClip src="/clips/sag-workshop/soul-blueprint.mp4" label="Betty on why your chart is your soul blueprint" />
      </div>
    </section>
  );
}
