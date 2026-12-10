import type { Metadata } from "next";
import type { ReactNode } from "react";

// The Chiron Clinic (9 Dec 2026): a 2-hour 1:1 healing session on Zoom, $333, built around her Chiron
// placement, astrology and Human Design. Booked through the standard Baddie Session flow: the Stripe link
// lives on the "chiron-clinic" entry in lib/baddie-sessions.ts, birth details are taken on /order/details
// after payment, and the webhook sends the booking email + admin alert. Copy grew from Betty's Threads post.

const BUY = "https://buy.stripe.com/14AeVeaMDeUfgKmgpn7kc1i";
const PRICE = 333;
const HREF = "https://itsmyszn.com/chiron-clinic";
const IMAGE = "/coven/betty-witch-email.jpg";

export const metadata: Metadata = {
  title: { absolute: "The Chiron Clinic | A 2-Hour Healing Session With Betty | MY SZN" },
  description:
    "A deeply personalised 2-hour healing session with Betty, using your Chiron placement, astrology and Human Design to work through your wounds, shadow patterns and energetic blocks. $333 USD on Zoom.",
  alternates: { canonical: HREF },
  openGraph: {
    title: "The Chiron Clinic 🩷",
    description: "Two hours with Betty, healing your Chiron wound so you can hold MORE: more love, more money, more pleasure. $333 USD on Zoom.",
    url: HREF,
    type: "website",
    images: [IMAGE],
  },
};

const pp = "var(--font-poppins), Poppins, sans-serif";

const cta = (bg: string, ink = "#fff") => ({ display: "inline-block", background: bg, color: ink, fontFamily: pp, fontSize: 15, fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase" as const, padding: "20px 34px", border: "2px solid #fff", textAlign: "center" as const });

const MORE = ["More love.", "More money.", "More pleasure.", "More visibility.", "More freedom."];

const TOOLS = [
  { emoji: "🪐", title: "your chiron placement", bg: "var(--pink)", body: "Chiron shows the wound you came in with, the sign it wears and the house of life where it keeps showing up. We read yours first, because it explains a LOT about the patterns you keep repeating." },
  { emoji: "✨", title: "astrology + human design", bg: "var(--lav)", body: "Your whole chart and your Human Design become the map: where you hold back, how your energy is designed to work and what your body needs to feel safe enough to receive." },
  { emoji: "🧬", title: "ancestral narratives + identity", bg: "var(--pink-light)", body: "The stories you inherited about money, love, being seen and being too much, and the identity you built around them so you'd stay safe and liked." },
  { emoji: "🖤", title: "shadow work", bg: "var(--lav-light)", body: "The rage, the shame, the jealousy and the desire you were taught to swallow. We bring them into the light with curiosity and compassion, because that's where your power has been hiding." },
  { emoji: "🌀", title: "somatic + energy work", bg: "#fff", body: "We work with your body and your frequency as well as your mind, so the release lands in your nervous system and stays there long after we hang up." },
  { emoji: "🔮", title: "a little witchcraft", bg: "var(--pink)", body: "I'm a medicine woman as well as an astrologer, so expect ritual, intention and a personalised practice you take home to keep the work going." },
];

const FOR_YOU = [
  "You keep hitting the same ceiling with money, love or visibility and you're ready to know WHY.",
  "You've done the mindset work and something deeper still feels stuck.",
  "You get close to what you want, then something in you pulls the brakes.",
  "Being seen, receiving or asking for more makes your whole body tense up.",
  "You're fascinated by your chart and want to use it for actual healing, not just a fun fact.",
  "You're ready to put down the stories that were never yours to carry.",
];

const STEPS = [
  { n: "01", title: "Book your session.", body: `Your Chiron Clinic is $${PRICE} USD for two full hours with me on Zoom.` },
  { n: "02", title: "Share your details.", body: "Pop in your birth details straight after you pay, then reply to my email with your time zone, a few times that suit and what you want to heal." },
  { n: "03", title: "I get into your chart.", body: "Before we meet I spend hours with your Chiron, your astrology and your Human Design, so we go deep from the very first minute." },
  { n: "04", title: "Your healing session.", body: "Two hours together: your chart, your patterns, shadow work, somatic and energy work, and a little witchcraft. You keep the recording." },
  { n: "05", title: "Hold MORE.", body: "You leave with a personalised practice to keep the work moving through your body and your life." },
];

const FAQ = [
  ["Do I need to know my Chiron placement?", "Nope. Pop your birth details in after you pay and I'll find it, read it and explain it to you in everyday language."],
  ["Do I need to understand astrology or Human Design?", "Absolutely not. I do the interpreting. You just need to show up honest and curious."],
  ["What happens in the session?", "Two hours on Zoom, just you and me. We read your Chiron and your chart together, explore the patterns and stories underneath, then work with shadow work, somatic practices and energy work so the shift lands in your body as well as your head."],
  ["Will it get emotional?", "It might, babe, and that's welcome here. You're in control the whole time, we go at your pace and nothing gets forced open before you're ready."],
  ["Do I get a recording?", "YES. You keep the session recording plus a personalised practice to carry on with afterwards."],
  ["Can I book from anywhere in the world?", "Yes. It's all on Zoom and we'll find a time that works across our time zones."],
  ["Can I reschedule?", "Give me at least 48 hours' notice and we can move your session once. As preparation starts as soon as you book, sessions are non-refundable, subject to your applicable consumer rights."],
  ["Is this therapy?", "This is a spiritual healing, astrology and coaching experience. It isn't therapy, medical treatment or psychological care, and it doesn't replace professional support. If you're in crisis, please reach out to a medical professional or your local emergency services."],
] as const;

function Tag({ children, ink }: { children: ReactNode; ink?: string }) {
  return <div className="tag mb-5" style={ink ? { color: ink } : undefined}>{children}</div>;
}

function H2({ children, ink = "var(--dark)" }: { children: ReactNode; ink?: string }) {
  return <h2 className="display" style={{ fontSize: "clamp(32px, 5.5vw, 62px)", color: ink, lineHeight: 1 }}>{children}</h2>;
}

const copy = (ink = "var(--dark)") => ({ fontSize: 17, lineHeight: 1.75, color: ink, fontWeight: 500, margin: "0 0 14px" });

function Book({ label = `book my chiron clinic · $${PRICE}` }: { label?: string }) {
  return <a href={BUY} target="_blank" rel="noopener noreferrer" className="no-underline" style={cta("var(--pink)")}>{label}</a>;
}

export default function ChironClinicPage() {
  return (
    <>
      {/* Hero */}
      <section className="px-5 md:px-8 overflow-hidden" style={{ background: "var(--dark)", borderBottom: "var(--border)", paddingTop: 72, paddingBottom: 80 }}>
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 items-start">
          <div>
            <span className="holo-sticker" style={{ display: "inline-block", transform: "rotate(-2deg)" }}>🩷 new · 2-hour 1:1 healing session</span>
            <h1 className="display" style={{ fontSize: "clamp(48px, 7.5vw, 100px)", color: "#fff", lineHeight: 0.95, marginTop: 24 }}>
              the chiron
              <br />
              <span className="pk">clinic.</span>
            </h1>
            <p style={{ fontFamily: pp, fontWeight: 900, fontSize: "clamp(24px, 3vw, 34px)", color: "var(--pink)", margin: "22px 0 0", lineHeight: 1.1, textTransform: "uppercase", letterSpacing: "-0.01em" }}>Heal the wound. Hold the MORE.</p>
            <div style={{ fontSize: "clamp(16px, 1.8vw, 19px)", lineHeight: 1.65, color: "#fff", fontWeight: 600, maxWidth: 620, marginTop: 16 }}>
              <p style={{ margin: "0 0 12px" }}>A deeply personalised healing session where we use your astrology and Human Design to explore your wounds, shadow patterns, energetic blocks and subconscious conditioning.</p>
              <p style={{ margin: 0 }}>Two whole hours, just you and me, with curiosity, compassion and a little witchcraft. 🔮</p>
            </div>
            <div className="flex flex-col sm:flex-row flex-wrap gap-4" style={{ marginTop: 30 }}>
              <Book />
            </div>
            <p style={{ fontFamily: pp, fontSize: 15, fontWeight: 800, color: "#fff", marginTop: 16, letterSpacing: "0.03em", lineHeight: 1.5 }}>
              ${PRICE} USD · 2 hours on Zoom · recording included
            </p>
          </div>
          <div className="flex justify-center" style={{ position: "relative" }}>
            <div className="holo-edge" style={{ width: "min(420px, 86vw)", borderRadius: 24, overflow: "hidden", transform: "rotate(2deg)", boxShadow: "12px 14px 0 var(--pink)" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={IMAGE} alt="Betty in a pink witch hat, black satin dress and pink feather gloves" style={{ display: "block", width: "100%", height: "auto" }} />
            </div>
            <span className="holo-sticker" style={{ position: "absolute", top: -10, right: 4, zIndex: 5, transform: "rotate(7deg)", fontSize: 12 }}>✨ medicine woman mode</span>
          </div>
        </div>
      </section>

      {/* Why Chiron */}
      <section className="px-5 md:px-8" style={{ background: "var(--pink-light)", borderBottom: "var(--border)", paddingTop: 80, paddingBottom: 84 }}>
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-12 items-center">
          <div>
            <Tag>the wounded healer</Tag>
            <H2>your deepest wound <span className="pk">is where your power lives.</span></H2>
            <div style={{ marginTop: 26, maxWidth: 720 }}>
              <p style={copy()}>Chiron is the asteroid astrologers call the wounded healer. Its sign and house in your chart show the place you got hurt first, the place you still flinch, and the place you&apos;re most gifted at healing, in yourself and in everyone around you.</p>
              <p style={copy()}>Alongside being an astrologer and manifestation coach, I&apos;m a medicine woman, and exploring healing through spiritual and energetic work is one of my greatest loves. The Chiron Clinic is where all of it comes together for YOU.</p>
              <p style={{ ...copy(), fontWeight: 800 }}>We release the patterns that no longer serve you and build the internal capacity to hold MORE.</p>
            </div>
          </div>
          <div style={{ background: "var(--dark)", border: "var(--border)", borderRadius: 24, padding: "34px 30px", transform: "rotate(-1.5deg)", boxShadow: "12px 14px 0 var(--pink)" }}>
            {MORE.map((m) => (
              <p key={m} style={{ fontFamily: pp, fontSize: "clamp(26px, 3.4vw, 38px)", fontWeight: 900, lineHeight: 1.15, margin: "0 0 6px", color: "#fff", textTransform: "uppercase" }}>
                <span className="pk">✦</span> {m}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* What we work with */}
      <section className="px-5 md:px-8" style={{ background: "#fff", borderBottom: "var(--border)", paddingTop: 80, paddingBottom: 84 }}>
        <div className="max-w-6xl mx-auto">
          <Tag>inside your session</Tag>
          <H2>what we <span className="pk">work with.</span></H2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5" style={{ marginTop: 30 }}>
            {TOOLS.map((c) => (
              <div key={c.title} style={{ background: c.bg, color: "var(--dark)", border: "var(--border)", borderRadius: 22, padding: "26px 24px 28px" }}>
                <div style={{ fontSize: 30, lineHeight: 1 }}>{c.emoji}</div>
                <div className="display" style={{ fontSize: "clamp(24px, 2.6vw, 30px)", lineHeight: 1, marginTop: 12 }}>{c.title}</div>
                <p style={{ fontSize: 16, lineHeight: 1.65, marginTop: 12, fontWeight: 600, marginBottom: 0 }}>{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* For you if */}
      <section className="px-5 md:px-8" style={{ background: "var(--lav-light)", borderBottom: "var(--border)", paddingTop: 80, paddingBottom: 84 }}>
        <div className="max-w-4xl mx-auto">
          <Tag>this is for you if</Tag>
          <H2>you&apos;re ready to <span className="pk">receive BIGGER.</span></H2>
          <ul style={{ listStyle: "none", padding: 0, margin: "28px 0 0", display: "grid", gap: 12 }}>
            {FOR_YOU.map((i) => (
              <li key={i} style={{ fontSize: 17, lineHeight: 1.6, fontWeight: 600, color: "var(--dark)" }}>
                <span style={{ color: "var(--pink)", fontWeight: 800 }}>✦ </span>
                {i}
              </li>
            ))}
          </ul>
          <p style={{ ...copy(), marginTop: 26, fontWeight: 700 }}>You don&apos;t need to have it all worked out before you come. Bring the mess, babe, that&apos;s what the two hours are for. 💖</p>
        </div>
      </section>

      {/* Price */}
      <section id="book" className="px-5 md:px-8" style={{ background: "#fff", borderBottom: "var(--border)", paddingTop: 80, paddingBottom: 84 }}>
        <div className="max-w-3xl mx-auto">
          <div style={{ background: "var(--pink-light)", color: "var(--dark)", border: "2px solid var(--dark)", borderRadius: 22, padding: "30px 28px 32px" }}>
            <div style={{ fontFamily: pp, fontSize: 12, fontWeight: 800, letterSpacing: "0.16em", textTransform: "uppercase" }}>🩷 the chiron clinic</div>
            <div style={{ fontFamily: pp, fontSize: 56, fontWeight: 900, lineHeight: 1, marginTop: 12 }}>${PRICE} <span style={{ fontSize: "0.42em", letterSpacing: "0.08em" }}>USD</span></div>
            <ul style={{ listStyle: "none", padding: 0, margin: "18px 0 22px" }}>
              {["2 hours privately with me on Zoom", "Your Chiron placement read and explained", "Your astrology and Human Design as the healing map", "Shadow work, somatic practices and energy work", "Your session recording to keep", "A personalised practice to take home"].map((pt) => (
                <li key={pt} style={{ fontSize: 16, lineHeight: 1.5, fontWeight: 600, padding: "8px 0", borderTop: "1.5px solid var(--dark)" }}>✦ {pt}</li>
              ))}
            </ul>
            <a href={BUY} target="_blank" rel="noopener noreferrer" className="no-underline" style={{ ...cta("var(--pink)"), padding: "18px 20px", border: "2px solid var(--dark)", display: "block" }}>book my chiron clinic · ${PRICE}</a>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="px-5 md:px-8" style={{ background: "var(--lav-light)", borderBottom: "var(--border)", paddingTop: 80, paddingBottom: 84 }}>
        <div className="max-w-6xl mx-auto">
          <Tag>how it works</Tag>
          <H2>from booking <span className="pk">to holding MORE.</span></H2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4" style={{ marginTop: 32 }}>
            {STEPS.map((s) => (
              <div key={s.n} style={{ border: "var(--border)", borderRadius: 18, background: "#fff", padding: "22px 20px 24px", color: "var(--dark)" }}>
                <div style={{ fontFamily: pp, fontWeight: 900, fontSize: 34, lineHeight: 1, color: "var(--pink)" }}>{s.n}</div>
                <div style={{ fontFamily: pp, fontSize: 18, fontWeight: 800, lineHeight: 1.2, marginTop: 10 }}>{s.title}</div>
                <div style={{ fontSize: 15, lineHeight: 1.6, marginTop: 6 }}>{s.body}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Meet Betty */}
      <section className="px-5 md:px-8" style={{ background: "var(--pink-light)", borderBottom: "var(--border)", paddingTop: 80, paddingBottom: 84 }}>
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-[0.8fr_1.2fr] gap-10 items-center">
          <div className="flex justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/coven/betty-sparkle.jpg" alt="Betty Andrews, astrologer and founder of MY SZN, in a pink sequin two-piece" style={{ width: "min(340px, 80vw)", borderRadius: 24, border: "var(--border)", objectFit: "cover", aspectRatio: "4 / 5", boxShadow: "10px 12px 0 var(--pink)" }} />
          </div>
          <div>
            <Tag>your healer</Tag>
            <H2>hi, <span className="pk">I&apos;m Betty.</span> 💖</H2>
            <div style={{ marginTop: 22 }}>
              <p style={copy()}>I&apos;m an astrologer, manifestation coach, shadow work practitioner and medicine woman, and I&apos;m sooooo interested in the place where astrology, energetics, embodiment and healing meet.</p>
              <p style={copy()}>I&apos;ve spent years helping women make sense of their charts and their patterns, and I&apos;ve seen again and again that the biggest leaps in love and money come after the deepest healing.</p>
              <p style={{ fontFamily: pp, fontWeight: 900, fontSize: 22, textTransform: "uppercase", margin: "6px 0 0" }}>Let&apos;s go meet your Chiron.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-5 md:px-8" style={{ background: "#fff", borderBottom: "var(--border)", paddingTop: 80, paddingBottom: 84 }}>
        <div className="max-w-4xl mx-auto">
          <Tag>good to know</Tag>
          <H2>the things <span className="pk">you want to know.</span></H2>
          <div style={{ marginTop: 22 }}>
            {FAQ.map(([q, a]) => (
              <details key={q} style={{ borderTop: "var(--border)", padding: "18px 0", color: "var(--dark)" }}>
                <summary style={{ fontFamily: pp, fontWeight: 800, fontSize: 17, textTransform: "uppercase", letterSpacing: "0.02em", cursor: "pointer", listStyle: "none" }}>✦ {q}</summary>
                <p style={{ ...copy(), marginTop: 10, marginBottom: 0 }}>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-5 md:px-8 bg-glitter" style={{ paddingTop: 84, paddingBottom: 92 }}>
        <div className="max-w-4xl mx-auto">
          <h2 className="display" style={{ fontSize: "clamp(32px, 5vw, 58px)", color: "#fff", lineHeight: 1 }}>
            your chiron is calling, babe.
            <br />
            <span className="pk">your healing era starts here.</span> 🩷
          </h2>
          <div className="flex flex-col sm:flex-row flex-wrap gap-4" style={{ marginTop: 34 }}>
            <Book />
          </div>
          <p style={{ fontFamily: pp, fontSize: 15, fontWeight: 800, color: "#fff", marginTop: 18, lineHeight: 1.55 }}>
            ${PRICE} USD · 2 hours on Zoom · recording included
          </p>
        </div>
      </section>
    </>
  );
}
