// Promo band for /saturn-neptune-direct, on the homepage and the Coven home.
// Time-sensitive: the copy is about the weekend of 10 to 12 Dec 2026, so it hides itself from 14 Dec 2026
// (Betty, 15 Dec 2026). The /saturn-neptune-direct page itself stays up.

import Link from "next/link";

const pp = "var(--font-poppins), Poppins, sans-serif";
const SHOW_UNTIL = Date.parse("2026-12-14T08:00:00Z");

export default function SaturnNeptuneBand({ inCoven = false }: { inCoven?: boolean }) {
  if (Date.now() >= SHOW_UNTIL) return null;
  const inner = (
    <Link
      href="/saturn-neptune-direct"
      className="no-underline grid grid-cols-1 md:grid-cols-[1fr_auto] items-center"
      style={{ background: "var(--pink)", color: "var(--dark)", border: "var(--border)", borderRadius: inCoven ? 26 : 0, boxShadow: inCoven ? "8px 8px 0 var(--dark)" : undefined, padding: "clamp(24px, 4vw, 40px)", gap: 18 }}
    >
      <div>
        <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--dark)", marginBottom: 10 }}>🪐 🫧 this weekend · aries</div>
        <div style={{ fontFamily: pp, fontWeight: 800, fontSize: "clamp(28px, 5vw, 52px)", lineHeight: 0.98, letterSpacing: "-1px" }}>
          saturn + neptune go direct.
        </div>
        <p style={{ fontSize: 16, lineHeight: 1.55, fontWeight: 600, margin: "12px 0 0", maxWidth: 640 }}>
          The two planets that rewrote 2026 turn forward in Aries on the 10th and 12th of December. The dream gets clearer and the work starts to stick. See where it lands in your chart.
        </p>
      </div>
      <span style={{ background: "var(--dark)", color: "#fff", fontFamily: pp, fontWeight: 800, fontSize: 14, letterSpacing: "0.08em", textTransform: "uppercase", padding: "16px 26px", justifySelf: "start", whiteSpace: "nowrap" }}>
        what it means for me →
      </span>
    </Link>
  );
  return inCoven ? inner : <section style={{ borderBottom: "var(--border)" }}>{inner}</section>;
}
