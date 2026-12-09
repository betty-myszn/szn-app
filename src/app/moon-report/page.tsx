import type { Metadata } from "next";
import { Band, OfferCards } from "@/components/Offer";
import { BBR_REVIEWS, RBR_REVIEWS } from "@/lib/report-reviews";
import { OG_IMAGE } from "@/lib/site";

// The Sagittarius New Moon report (4 Dec 2026), modelled on the Gemini Full Moon report: $66, only 15, hand-made
// PDF within 48 hours, plus Betty's recorded New Moon activation sent to every buyer.
// New moon exact 9 Dec 2026 00:51 UTC = 8 Dec, 19:51 Eastern (16° Sagittarius, swisseph).
// Stripe Payment Link plink_1UiycNJ6s9fRhiJonMCuPue2 ($66; the $55 plink_1UiyO6J6s9fRhiJoBVMPd7mR was retired unsold) stops itself after 15 sales; birth details are collected on
// /order/details straight after payment, and the webhook sends template 96 (src/lib/email/bad-btch-report.ts).

export const metadata: Metadata = {
  title: "The Sagittarius New Moon: Say Yes to the Big Life, Personalised Astrology Report + Activation",
  description:
    "Your personalised Sagittarius New Moon report, written from your birth chart, plus Betty's recorded New Moon activation. $66, only 8 of 15 left, in your inbox within 48 hours.",
  alternates: { canonical: "/moon-report" },
  openGraph: {
    title: "The Sagittarius New Moon: Say Yes to the Big Life ♐️🌑",
    description: "Your personalised new moon report + Betty's recorded activation, for the baddie who's ready to go BIGGERRR.",
    url: "/moon-report",
    type: "website",
    images: [OG_IMAGE],
  },
  twitter: { card: "summary_large_image" },
};

const pp = "var(--font-poppins), Poppins, sans-serif";
const BUY_URL = "https://buy.stripe.com/eVq28sbQH3bx0Lo4GF7kc1a";
// Update TAKEN by hand as reports sell (7 sold by 8 Dec 2026: Maurah, Tiffany, Charlotte, Katie, Barbara, Meagan, Sheri).
const TOTAL = 15;
const TAKEN = 7;
const LEFT = TOTAL - TAKEN;

const SECTIONS = [
  { emoji: "🎧", title: "Your New Moon Activation", body: "A guided activation recorded by me for this new moon, sent straight to your inbox, so you can press play, drop in and plant your wish with me on the night." },
  { emoji: "♐️", title: "Where She Lands in YOUR Chart", body: "The exact area of your life this Sagittarius New Moon lights up in your birth chart, and the planets of yours she's setting off." },
  { emoji: "🏹", title: "Your Big Life Wish", body: "Where to aim your biggest intention this moon so it actually lands: the trip, the move, the offer, the version of you who stopped asking permission." },
  { emoji: "🖤", title: "The Small Life Story", body: "The beliefs and old rules that taught you to want less, keep it realistic and wait until you feel qualified, named so you can drop them." },
  { emoji: "💸", title: "Your Rich B*tch Expansion", body: "Where Jupiter, Sagittarius's planet, is opening up money, opportunities and luck for you in your chart this season." },
  { emoji: "🔮", title: "Your New Moon Ritual", body: "A step-by-step ritual written for your placement, to do on the night or any time that week, so your wish goes in with intention." },
  { emoji: "🪩", title: "Your Quantum Leap Codes", body: "Personalised shadow work, journal prompts and affirmations to start living as the woman who already has the big life." },
  { emoji: "✨", title: "Your Next Two Weeks", body: "What to do between the new moon and the Cancer Full Moon on the 23rd of December, so you walk into 2027 already moving." },
];

// Reviews of Betty's other hand-written reports (word for word from report-reviews.ts), each labelled with its report.
const REVIEWS = [
  { ...BBR_REVIEWS[0], report: "The Bad B*tch Report" },
  { ...RBR_REVIEWS[0], report: "Rich B*tch Rising" },
  { ...BBR_REVIEWS[1], report: "The Bad B*tch Report" },
];

const STEPS = [
  { n: "01", t: "Grab your report", b: "Tap the button and pay $66 on the secure Stripe checkout." },
  { n: "02", t: "Pop in your birth details", b: "Straight after paying, add your date, time and place of birth (there's a box to tick if you don't know your time)." },
  { n: "03", t: "Your activation + report land", b: "My recorded New Moon activation comes to your inbox for the night, and your personalised PDF report arrives within 48 hours." },
];

const LOOKS = [
  { bg: "#fff", ink: "var(--dark)" },
  { bg: "var(--dark)", ink: "#fff" },
  { bg: "var(--pink-light)", ink: "var(--dark)" },
  { bg: "var(--lav-light)", ink: "var(--dark)" },
];

const cta = { display: "inline-block", background: "var(--pink)", color: "#fff", fontFamily: pp, fontSize: 15, fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase" as const, padding: "20px 40px" };

function Facts() {
  const items = ["$66 USD", `only ${LEFT} of ${TOTAL} left`, "recorded activation + personalised PDF", "report in your inbox within 48 hours"];
  return (
    <div className="flex flex-wrap gap-2" style={{ marginTop: 22 }}>
      {items.map((t, i) => (
        <span key={t} style={{ fontFamily: pp, fontWeight: 800, fontSize: 13, letterSpacing: "0.08em", textTransform: "uppercase", border: "2px solid #fff", borderRadius: 999, padding: "8px 14px", background: i === 0 ? "var(--pink)" : "transparent", color: "#fff" }}>
          {t}
        </span>
      ))}
      <Spots />
    </div>
  );
}

// 15 squares, the taken ones filled, so "only 13 left" is something she can see (same as Rich B*tch Rising).
function Spots() {
  return (
    <div style={{ marginTop: 22, width: "100%" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(15, minmax(0, 1fr))", gap: 6, maxWidth: 520 }}>
        {Array.from({ length: TOTAL }, (_, i) => (
          <div key={i} style={{ aspectRatio: "1", borderRadius: 6, border: "2px solid #fff", background: i < TAKEN ? "var(--pink)" : "transparent", display: "grid", placeItems: "center", fontSize: 12, fontWeight: 800, color: "#fff" }}>
            {i < TAKEN ? "✕" : ""}
          </div>
        ))}
      </div>
      <div style={{ fontFamily: pp, fontWeight: 800, fontSize: 15, letterSpacing: "0.08em", textTransform: "uppercase", color: "#fff", marginTop: 12 }}>
        {TAKEN} taken · <span style={{ color: "var(--pink)" }}>{LEFT} left</span>
      </div>
    </div>
  );
}

export default function NewMoonSagittariusPage() {
  return (
    <>
      <section className="px-5 md:px-8" style={{ background: "var(--dark)", borderBottom: "var(--border)", paddingTop: 64, paddingBottom: 72 }}>
        <div className="max-w-6xl mx-auto grid md:grid-cols-[1.15fr_1fr] gap-10 items-center">
          <div>
            <span className="holo-sticker" style={{ transform: "rotate(-2deg)" }}>♐️🌑 the sagittarius new moon · 8th of december</span>
            <h1 className="display" style={{ fontSize: "clamp(42px, 7vw, 88px)", color: "#fff", lineHeight: 0.95, marginTop: 22 }}>
              say yes to the <span className="pk">big life.</span>
            </h1>
            <div style={{ color: "#fff", fontSize: 17, lineHeight: 1.7, marginTop: 22, maxWidth: 580 }}>
              <p style={{ color: "#fff", margin: "0 0 14px", fontFamily: pp, fontWeight: 800 }}>Your personalised new moon report, written from YOUR birth chart, plus a New Moon activation recorded by me. ♐️🌑💸</p>
              <p style={{ color: "#fff", margin: "0 0 14px" }}>The Sagittarius New Moon is the moon for going BIGGERRR: the trip, the move, the offer, the money, the version of you who stopped asking permission.</p>
              <p style={{ color: "#fff", margin: 0 }}>Your chart shows exactly where to plant that wish, and the activation walks you through planting it with me, so you walk into 2027 already living bigger.</p>
            </div>
            <Facts />
            <a href={BUY_URL} target="_blank" rel="noopener noreferrer" className="no-underline btn-pink" style={{ ...cta, border: "2px solid #fff", marginTop: 26 }}>
              🌑 get my report
            </a>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/sagittarius-unicorn.webp" alt="A pink-maned unicorn with the Sagittarius glyph on her hip" className="w-[78%] md:w-full" style={{ display: "block", maxWidth: 480, height: "auto", justifySelf: "center" }} />
        </div>
      </section>

      <Band wide tone="lav" tag="what's inside, baddie? ✨" title="what's inside," accent="baddie?">
        <div className="grid md:grid-cols-2 gap-4" style={{ marginTop: 30 }}>
          {SECTIONS.map((s, n) => {
            const look = LOOKS[n % LOOKS.length];
            return (
              <div key={s.title} style={{ background: look.bg, color: look.ink, border: "var(--border)", borderRadius: 22, padding: "24px 22px" }}>
                <div className="flex items-baseline gap-3">
                  <span className="display" style={{ fontSize: 44, lineHeight: 0.9, color: "var(--pink)" }}>{String(n + 1).padStart(2, "0")}</span>
                  <span style={{ fontFamily: pp, fontSize: 21, fontWeight: 800, lineHeight: 1.2, color: look.ink }}><span style={{ marginRight: 8 }}>{s.emoji}</span>{s.title}</span>
                </div>
                <p style={{ fontSize: 16, lineHeight: 1.6, margin: "12px 0 0", color: look.ink }}>{s.body}</p>
              </div>
            );
          })}
        </div>
        <a href={BUY_URL} target="_blank" rel="noopener noreferrer" className="no-underline btn-pink" style={{ ...cta, border: "var(--border)", marginTop: 30 }}>
          🌑 I want all eight
        </a>
      </Band>

      <Band wide tag="three easy steps 🌑" title="how it" accent="works.">
        <div className="grid md:grid-cols-3 gap-4" style={{ marginTop: 26 }}>
          {STEPS.map((st) => (
            <div key={st.n} style={{ background: "#fff", border: "var(--border)", borderRadius: 20, padding: "22px 20px" }}>
              <div className="display" style={{ fontSize: 44, lineHeight: 0.9, color: "var(--pink)" }}>{st.n}</div>
              <div style={{ fontFamily: pp, fontSize: 20, fontWeight: 800, lineHeight: 1.2, marginTop: 10 }}>{st.t}</div>
              <p style={{ fontSize: 15.5, lineHeight: 1.6, margin: "8px 0 0" }}>{st.b}</p>
            </div>
          ))}
        </div>
      </Band>

      <section className="px-5 md:px-8" style={{ background: "var(--pink-light)", borderBottom: "var(--border)", paddingTop: 72, paddingBottom: 76 }}>
        <div className="max-w-6xl mx-auto">
          <div className="mb-5"><span className="holo-sticker" style={{ transform: "rotate(-2deg)" }}>✦ the reviews</span></div>
          <h2 className="display" style={{ fontSize: "clamp(32px, 5.5vw, 62px)", color: "var(--dark)", lineHeight: 1 }}>
            what baddies say about <span className="pk">my reports. 💜</span>
          </h2>
          <div className="flex md:grid md:grid-cols-3 gap-4 overflow-x-auto md:overflow-visible snap-x snap-mandatory scroll-px-5 -mx-5 px-5 md:mx-0 md:px-0" style={{ marginTop: 28, paddingBottom: 6, scrollbarWidth: "none" }}>
            {REVIEWS.map((r) => (
              <figure key={r.name} className="snap-start shrink-0 w-[84%] md:w-auto" style={{ margin: 0, background: "#fff", border: "var(--border)", borderRadius: 18, padding: "22px 22px 24px", display: "flex", flexDirection: "column", color: "var(--dark)" }}>
                <div style={{ fontFamily: pp, fontWeight: 800, fontSize: 44, lineHeight: 0.6, color: "var(--pink)" }}>&ldquo;</div>
                <div style={{ fontFamily: pp, fontWeight: 800, fontSize: 19, lineHeight: 1.3, marginTop: 12 }}>{r.head}</div>
                <blockquote style={{ margin: "12px 0 0", fontSize: 15, lineHeight: 1.65 }}>{r.body}</blockquote>
                <figcaption style={{ marginTop: "auto", paddingTop: 16, fontFamily: pp, fontWeight: 800, fontSize: 15 }}>
                  {r.name} <span style={{ fontWeight: 600 }}>| on {r.report}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <a href={BUY_URL} target="_blank" rel="noopener noreferrer" className="no-underline btn-pink" style={{ ...cta, border: "var(--border)", marginTop: 30 }}>
            🌑 get my report · $66
          </a>
        </div>
      </section>

      <section id="buy" className="px-5 md:px-8 bg-glitter" style={{ paddingTop: 84, paddingBottom: 92, borderBottom: "var(--border)", scrollMarginTop: 80 }}>
        <div className="max-w-3xl mx-auto" style={{ color: "#fff" }}>
          <h2 className="display" style={{ fontSize: "clamp(34px, 6vw, 68px)", color: "#fff", lineHeight: 1 }}>
            the trip. the move. the money. <span className="pk">the big f*cking life.</span>
          </h2>
          <div style={{ fontSize: 18, lineHeight: 1.7, marginTop: 22 }}>
            <p style={{ margin: "0 0 12px", color: "#fff" }}>Only {LEFT} of {TOTAL} left ({TAKEN} already taken), babe, because I&apos;m writing every single one by hand from your chart.</p>
            <p style={{ margin: 0, color: "#fff", fontWeight: 800 }}>Your birth chart. Your wish. Your big life.</p>
          </div>
          <a href={BUY_URL} target="_blank" rel="noopener noreferrer" className="no-underline btn-pink" style={{ ...cta, border: "2px solid #fff", marginTop: 28 }}>
            get my report
          </a>
          <p style={{ fontFamily: pp, fontWeight: 800, fontSize: 16, color: "#fff", marginTop: 18 }}>$66 USD | Personalised new moon report + recorded activation</p>
          <Facts />
        </div>
      </section>

      <OfferCards />
      {/* Phone only: the button stays in reach while she reads the eight cards. */}
      <div className="md:hidden" style={{ height: 76 }} aria-hidden />
      <div className="md:hidden" style={{ position: "fixed", left: 0, right: 0, bottom: 0, zIndex: 40, background: "var(--dark)", borderTop: "2px solid #fff", padding: "10px 14px calc(10px + env(safe-area-inset-bottom))", display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ color: "#fff", fontFamily: pp, fontWeight: 800, fontSize: 13, lineHeight: 1.25, flex: 1 }}>
          Sagittarius New Moon report<br /><span style={{ color: "var(--pink)" }}>$66 · only {LEFT} of {TOTAL} left</span>
        </div>
        <a href={BUY_URL} target="_blank" rel="noopener noreferrer" className="no-underline" style={{ background: "var(--pink)", color: "#fff", fontFamily: pp, fontWeight: 800, fontSize: 14, letterSpacing: "0.06em", textTransform: "uppercase", padding: "14px 18px", border: "2px solid #fff", whiteSpace: "nowrap" }}>
          get my report
        </a>
      </div>
    </>
  );
}
