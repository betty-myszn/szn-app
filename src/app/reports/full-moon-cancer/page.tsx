import type { Metadata } from "next";
import type { ReactNode } from "react";
import { OfferCards } from "@/components/Offer";
import { BBR_REVIEWS, RBR_REVIEWS } from "@/lib/report-reviews";
import { OG_IMAGE } from "@/lib/site";

// CANCER FULL MOON REPORT: the Cancer Full Moon report + ancestral healing, inner child + manifestation
// manifestation activation, sold as one offer (Betty's campaign brief, 17 Dec 2026). $66, only 10.
// Swiss Ephemeris: full moon exact 24 Dec 2026 01:28 UTC = 23 Dec, 8:28pm New York (2°13' Cancer, Sun 2°13' Capricorn),
// Neptune 1°39' Aries square both within a degree, Mercury enters Capricorn 25 Dec 1:22pm, Capricorn New Moon
// 7 Jan 2027 3:00pm New York, Mars stations retrograde in Virgo 10 Jan 2027.
// Stripe Payment Link plink_1UnjqGJ6s9fRhiJoqB1Vgiqo (price_1UnjqFJ6s9fRhiJonQLlcqTf) stops itself after 10 sales; birth details
// are collected on /order/details straight after payment, and the webhook sends template 97 (src/lib/email/bad-btch-report.ts).

export const metadata: Metadata = {
  title: "Cancer Full Moon Report + Ancestral Healing, Inner Child + Manifestation Activation",
  description:
    "The last full moon of 2026 is in Cancer. Your personalised Cancer Full Moon report written from your birth chart, plus Betty's ancestral healing, inner child work and manifestation activation. $66, only 10.",
  alternates: { canonical: "/reports/full-moon-cancer" },
  openGraph: {
    title: "Your Cancer Full Moon Report ♋️🌕",
    description: "Release the emotional inheritance you don't want to carry into 2027. Personalised report + ancestral healing, inner child work and manifestation activation.",
    url: "/reports/full-moon-cancer",
    type: "website",
    images: [OG_IMAGE],
  },
  twitter: { card: "summary_large_image" },
};

const pp = "var(--font-poppins), Poppins, sans-serif";
const BUY_URL = "https://buy.stripe.com/8x27sM7AreUf9hU4GF7kc1m";
// Update TAKEN by hand as reports sell.
const TOTAL = 10;
const TAKEN = 0;
const LEFT = TOTAL - TAKEN;
const LEFT_LABEL = TAKEN === 0 ? `only ${TOTAL} spots` : `only ${LEFT} of ${TOTAL} left`;

const cta = { display: "inline-block", background: "var(--pink)", color: "#fff", fontFamily: pp, fontSize: 15, fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase" as const, padding: "20px 34px" };

function Buy({ label, onDark = false, top = 30 }: { label: string; onDark?: boolean; top?: number }) {
  return (
    <a href={BUY_URL} target="_blank" rel="noopener noreferrer" className="no-underline btn-pink" style={{ ...cta, border: onDark ? "2px solid #fff" : "var(--border)", marginTop: top }}>
      {label}
    </a>
  );
}

function Section({ bg, ink = "var(--dark)", tag, children, glitter = false }: { bg: string; ink?: string; tag?: string; children: ReactNode; glitter?: boolean }) {
  return (
    <section className={`px-5 md:px-8${glitter ? " bg-glitter" : ""}`} style={{ background: glitter ? undefined : bg, color: ink, borderBottom: "var(--border)", paddingTop: 76, paddingBottom: 80 }}>
      <div className="max-w-6xl mx-auto">
        {tag && <div className="mb-5"><span className="holo-sticker" style={{ transform: "rotate(-2deg)" }}>{tag}</span></div>}
        {children}
      </div>
    </section>
  );
}

const h2 = (ink: string) => ({ fontSize: "clamp(34px, 6vw, 72px)", color: ink, lineHeight: 0.98, margin: 0 });

// Her campaign lines, set big as editorial pull quotes between sections.
function PullQuote({ children, bg = "var(--pink)", ink = "#fff" }: { children: ReactNode; bg?: string; ink?: string }) {
  return (
    <section className="px-5 md:px-8" style={{ background: bg, borderBottom: "var(--border)", paddingTop: 56, paddingBottom: 60 }}>
      <p className="display max-w-5xl mx-auto" style={{ fontSize: "clamp(28px, 4.6vw, 54px)", lineHeight: 1.05, color: ink, margin: "0 auto", textAlign: "center" }}>{children}</p>
    </section>
  );
}

function Facts() {
  const items = ["$66 USD", LEFT_LABEL, "in your inbox in 48 hours"];
  return (
    <div className="flex flex-wrap gap-2" style={{ marginTop: 20 }}>
      {items.map((t, i) => (
        <span key={t} style={{ fontFamily: pp, fontWeight: 800, fontSize: 14, letterSpacing: "0.08em", textTransform: "uppercase", border: "2px solid #fff", borderRadius: 999, padding: "9px 15px", background: i === 0 ? "var(--pink)" : "transparent", color: "#fff" }}>
          {t}
        </span>
      ))}
      {TAKEN > 0 && <Spots />}
    </div>
  );
}

// One square per spot, the taken ones filled, shown once the first one sells.
function Spots() {
  return (
    <div style={{ marginTop: 22, width: "100%" }}>
      <div style={{ display: "grid", gridTemplateColumns: `repeat(${TOTAL}, minmax(0, 1fr))`, gap: 6, maxWidth: 380 }}>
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

const ASTROLOGY = [
  { emoji: "🌕", t: "The exact moment", b: "The full moon lands at 2°13' Cancer at 8:28pm New York time on Wednesday the 23rd of December (5:28pm in LA, 1:28am on the 24th in the UK), with the Sun opposite at 2°13' Capricorn. It's the last full moon of 2026." },
  { emoji: "♋️", t: "Cancer is where you come from", b: "Cancer rules childhood, ancestry, mothering, family, emotional security and belonging, and the Moon is at home here, so this moon goes straight to the roots of what you learned about love, safety and what you're allowed to have." },
  { emoji: "🏛️", t: "Your roots hold up your success", b: "The Sun sits in Capricorn, the sign of career, money and legacy, right across from the Moon in Cancer, so this moon shows you how your emotional foundations shape how high you let yourself climb." },
  { emoji: "🌊", t: "Neptune squares it within a degree", b: "Neptune at 1°39' Aries squares the Moon and the Sun, so the illusions dissolve: the idealised family story, the version you wish it had been and the emotional fog you've been living inside. Feel it all, and check the facts before any big decisions." },
  { emoji: "🎄", t: "It lands right at Christmas", b: "This is the week so many of us are back at the family table, slipping into the same old roles within ten minutes of walking in, which makes it the perfect moment to see those roles clearly and choose which ones you're done playing." },
  { emoji: "🗓️", t: "Release first, then plant", b: "This full moon closes 2026, Mercury moves into Capricorn on Christmas Day and the Capricorn New Moon on the 7th of January is when you set your 2027 intentions, so you release now and plant into clean ground." },
];

const RECOGNITION = [
  "You feel a little guilty when your life gets better than the one you grew up in",
  "Money feels weirdly safer when it's tight, because struggle is what you know",
  "You still run big decisions past an imaginary family committee",
  "You're the fixer, the caretaker and the one who holds everyone together",
  "Receiving money, love, help or a compliment makes you itchy",
  "Part of you believes you have to suffer to deserve the good stuff",
  "You're still grieving the family dynamic you wish you'd had",
  "You manifest to prove you're worth something, more than for the pleasure of having it",
];

const REPORT = [
  "Your personal Cancer Full Moon forecast",
  "The house she lights up in YOUR chart",
  "The aspects she makes to your planets",
  "Your natal Moon + emotional blueprint",
  "Your 4th house, IC + emotional foundations",
  "Security, belonging + receiving",
  "Inherited beliefs + patterns to explore",
  "What the Neptune square shows you",
  "What you're releasing before 2027",
  "Your foundations for your next manifestation era",
  "Personalised shadow work + journal prompts",
  "Your Full Moon release ritual",
  "Affirmations written for your chart",
];

const ACTIVATION_STAGES = [
  ["The ancestral release", "Exploring inherited beliefs, generational patterns and unconscious loyalty to struggle."],
  ["The inner child healing", "Working with the childhood experiences and emotional conditioning that may have taught you to shrink, sacrifice or fear receiving more."],
  ["The expansion", "Connecting with your future self and expanding your emotional capacity to experience a BIGGGGG life in 2027."],
] as const;

const JOURNEY = [
  { t: "explore", bg: "#fff", ink: "var(--dark)", items: ["Your mother wound and how to reparent yourself, if that's part of your story", "The roles you were given in your family", "What emotional security means to YOU", "The relationships and family dynamics you wish had been different, and the grief that comes with that"] },
  { t: "release", bg: "var(--dark)", ink: "#fff", items: ["The guilt of having a better life than the one you inherited", "Your loyalty to financial and emotional struggle", "Needing your family's approval", "The belief that suffering makes you more deserving", "Your job as everyone's emotional caretaker", "The identities you took on to feel safe, loved and accepted"] },
  { t: "cultivate", bg: "var(--pink)", ink: "#fff", items: ["Emotional security that lives inside YOU", "Being comfortable receiving money, love, pleasure and support", "Permission to be more successful than the generations before you", "Manifesting from desire, with nothing left to prove"] },
];

// Betty's campaign one-liners (17 Dec 2026), set as a wall of statement cards.
const VIBES = [
  "This Cancer Full Moon is your permission slip to resign from the unpaid position of family emotional support animal.",
  "Leave the generational trauma under the Christmas tree. You don't need to take it into 2027. 🎄",
  "This Cancer Full Moon is asking you to stop confusing emotional familiarity with emotional safety. OOOOF.",
  "You can love your family without making their limitations the blueprint for your future.",
  "Imagine how much energy you'd have for manifesting your dream life if you stopped managing the emotions of fully grown adults.",
  "Your 2027 manifestations require you to stop seeking permission from people who are terrified of your expansion.",
  "Being the woman who breaks the generational curse might also mean being the woman who gets called selfish. Be her anyway. 💅",
  "The Cancer Full Moon is giving BIGGGG \"I'm no longer available for emotional responsibilities that aren't mine\" energy.",
];
const VIBE_LOOKS = [
  { bg: "var(--dark)", ink: "#fff" },
  { bg: "var(--pink)", ink: "#fff" },
  { bg: "#fff", ink: "var(--dark)" },
  { bg: "var(--lav)", ink: "var(--dark)" },
];

const REVIEWS = [
  { ...BBR_REVIEWS[0], report: "The Bad B*tch Report" },
  { ...RBR_REVIEWS[0], report: "Rich B*tch Rising" },
  { ...BBR_REVIEWS[1], report: "The Bad B*tch Report" },
];

const FAQ = [
  ["Is my report really personalised?", "Every single one is written by hand from YOUR birth chart: the exact house this full moon lands in for you, the aspects she makes to your planets, your own natal Moon and your 4th house. Two Cancers get two completely different reports."],
  ["What do I need to give you?", "Your date, time and place of birth. You add them on the page straight after paying, and there's a box to tick if you don't know your birth time, in which case your signs stay accurate and I work with everything else."],
  ["When does my report arrive?", "Your personalised PDF lands in your inbox within 48 hours of your birth details arriving, and a confirmation email hits the second you pay."],
  ["How do I get the activation?", "It's recorded by me and sent to your inbox, so you can press play on the night of the full moon or whenever you have space to drop in, and it's yours to keep."],
  ["Do I need a difficult family history for this to work?", "Not at all, babe. Mother wounds, family roles and inherited money stories are offered as places to explore, and plenty of women with lovely families still carry a few rules that were never theirs. Take what fits and leave the rest."],
  ["Is this therapy?", "No. This is astrology, shadow work, inner child work and manifestation, made with love, and it sits beautifully alongside therapy without replacing it. If something heavy comes up, please take it to a professional you trust."],
] as const;

export default function CancerFullMoonReportPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="px-5 md:px-8" style={{ background: "var(--dark)", borderBottom: "var(--border)", paddingTop: 44, paddingBottom: 56 }}>
        <div className="max-w-6xl mx-auto grid md:grid-cols-[1.15fr_1fr] gap-10 items-center">
          <div>
            <span className="holo-sticker" style={{ transform: "rotate(-2deg)" }}>♋️🌕 the cancer full moon · 23rd of december</span>
            <p style={{ fontFamily: pp, fontWeight: 800, fontSize: "clamp(17px, 1.7vw, 21px)", letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--pink)", lineHeight: 1.2, margin: "22px 0 0" }}>your cancer full moon report</p>
            <h1 className="display" style={{ fontSize: "clamp(34px, 4.2vw, 58px)", color: "#fff", lineHeight: 0.98, marginTop: 10 }}>
              <span style={{ textTransform: "none" }}>Cancer Full Moon:</span> stop playing small for them in 2026. <span className="pk">You&apos;re here to play <span style={{ textTransform: "uppercase" }}>BIGGGGG</span> in 2027.</span>
            </h1>
            <div style={{ color: "#fff", fontSize: 17, lineHeight: 1.65, marginTop: 18, maxWidth: 560 }}>
              <p style={{ color: "#fff", margin: "0 0 6px", fontFamily: pp, fontWeight: 800, fontSize: 20, lineHeight: 1.35 }}>You&apos;ve played small for long enough, babe.</p>
              <p style={{ color: "#fff", margin: 0 }}>Leave the inherited limitations, emotional guilt and need for approval in 2026. We&apos;re entering 2027 ready to play BIGGER, hold MORE and manifest the extraordinary lives we actually f*cking want.</p>
            </div>
            <Facts />
            <Buy label="🌕 claim my full moon report" onDark top={20} />
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/cancer-full-moon-crab.webp" alt="A hot pink crab outlined in silver glitter over a sparkling full moon" className="w-full" style={{ display: "block", maxWidth: 520, height: "auto", justifySelf: "center" }} />
        </div>
      </section>

      {/* 1b. Intro band */}
      <section className="px-5 md:px-8" style={{ background: "var(--lav-light)", color: "var(--dark)", borderBottom: "var(--border)", paddingTop: 72, paddingBottom: 76 }}>
        <div className="max-w-6xl mx-auto grid md:grid-cols-[1fr_1.1fr] gap-10 md:gap-14 items-start">
          <div>
            <span className="holo-sticker" style={{ transform: "rotate(-2deg)" }}>why this full moon 🌕</span>
            <p style={{ fontFamily: pp, fontWeight: 800, fontSize: "clamp(24px, 2.6vw, 34px)", lineHeight: 1.25, margin: "22px 0 0", color: "var(--dark)" }}>
              We&apos;re ending 2026 with a Cancer Full Moon, because apparently the universe wants us to unpack our entire childhood before entering our <span className="pk">RICH B*TCH era.</span> 💅
            </p>
          </div>
          <div style={{ fontSize: 18, lineHeight: 1.7, color: "var(--dark)", background: "#fff", border: "var(--border)", borderRadius: 24, padding: "28px 28px" }}>
            <p style={{ margin: "0 0 16px", color: "var(--dark)" }}>It&apos;s time to resign from your unpaid role as the family therapist, release your loyalty to inherited struggle and stop feeling guilty about wanting a BIGGGGG, beautiful, ridiculously abundant life.</p>
            <p style={{ margin: "0 0 16px", color: "var(--dark)" }}>The final Cancer Full Moon of 2026 is your invitation to release that sh*t and become the woman who feels safe receiving EVERYTHING she desires.</p>
            <p style={{ margin: "0 0 16px", color: "var(--dark)" }}>Get your personalised Cancer Full Moon report, written from YOUR birth chart, alongside my ancestral healing, inner child work and manifestation activation to help you release the old emotional programming and feel safe receiving sooooo much MORE.</p>
            <p style={{ margin: "0 0 18px", color: "var(--dark)" }}>We&apos;re entering 2027 emotionally liberated, financially ambitious, unapologetically powerful and spectacularly unavailable for generational dysfunction.</p>
            <p style={{ margin: 0, fontFamily: pp, fontWeight: 800, fontSize: 22, lineHeight: 1.3, color: "var(--pink)" }}>Because babe, you&apos;ve got a whole f*cking life to manifest.</p>
          </div>
        </div>
      </section>

      <PullQuote>
        we&apos;re entering 2027 emotionally liberated, financially ambitious and <span style={{ color: "var(--dark)" }}>spectacularly unavailable for generational dysfunction.</span>
      </PullQuote>

      {/* 2. Why this full moon */}
      <Section bg="#fff" tag="the astrology ✨">
        <h2 className="display" style={h2("var(--dark)")}>why ending 2026 in cancer is <span className="pk">a BIG deal.</span></h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4" style={{ marginTop: 30 }}>
          {ASTROLOGY.map((a, i) => (
            <div key={a.t} style={{ background: i % 3 === 1 ? "var(--lav-light)" : i % 3 === 2 ? "var(--pink-light)" : "#fff", border: "var(--border)", borderRadius: 22, padding: "24px 22px", color: "var(--dark)" }}>
              <div style={{ fontFamily: pp, fontSize: 20, fontWeight: 800, lineHeight: 1.2 }}><span style={{ marginRight: 8 }}>{a.emoji}</span>{a.t}</div>
              <p style={{ fontSize: 15.5, lineHeight: 1.6, margin: "10px 0 0", color: "var(--dark)" }}>{a.b}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* 3. Recognition */}
      <Section bg="var(--lav-light)" tag="does this sound familiar? 🖤">
        <h2 className="display" style={h2("var(--dark)")}>this moon might be <span className="pk">calling you if...</span></h2>
        <div className="grid md:grid-cols-2 gap-3" style={{ marginTop: 28 }}>
          {RECOGNITION.map((r) => (
            <div key={r} style={{ background: "#fff", border: "var(--border)", borderRadius: 18, padding: "16px 18px", fontFamily: pp, fontWeight: 700, fontSize: 16, lineHeight: 1.4, color: "var(--dark)", display: "flex", gap: 12 }}>
              <span style={{ color: "var(--pink)" }}>✦</span><span>{r}</span>
            </div>
          ))}
        </div>
        <p style={{ fontSize: 17, lineHeight: 1.7, marginTop: 24, maxWidth: 760, color: "var(--dark)" }}>Not every one of these will be yours, and you don&apos;t need a dramatic backstory for this moon to land. They&apos;re simply places to look, babe, because most of us picked up a few rules about love, money and safety long before we were old enough to agree to them.</p>
      </Section>

      <PullQuote bg="var(--dark)">
        some of you are about to discover how much more magical life becomes when you <span className="pk">stop auditioning for your family&apos;s approval.</span>
      </PullQuote>

      <Section bg="#fff" tag="the vibe 🌕">
        <h2 className="display" style={h2("var(--dark)")}>the final full moon <span className="pk">of 2026 says...</span></h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4" style={{ marginTop: 30 }}>
          {VIBES.map((v, i) => {
            const look = VIBE_LOOKS[i % VIBE_LOOKS.length];
            return (
              <div key={v} style={{ background: look.bg, color: look.ink, border: "var(--border)", borderRadius: 22, padding: "22px 20px", fontFamily: pp, fontWeight: 800, fontSize: 18, lineHeight: 1.35, transform: `rotate(${i % 2 ? 1 : -1}deg)` }}>
                {v}
              </div>
            );
          })}
        </div>
      </Section>

      {/* 4. Conditioning + manifestation */}
      <Section bg="var(--dark)" ink="#fff" glitter tag="the inheritance 🌊">
        <div className="grid lg:grid-cols-[1.4fr_1fr] gap-10 items-center">
        <div>
        <h2 className="display" style={h2("#fff")}>your ancestors survived so you could <span className="pk">THRIIIIIVE.</span></h2>
        <div style={{ fontSize: 18, lineHeight: 1.7, marginTop: 24, maxWidth: 760, color: "#fff" }}>
          <p style={{ margin: "0 0 14px", color: "#fff" }}>You don&apos;t have to inherit the financial struggles, the dysfunctional relationships, the emotional suppression or the limiting beliefs of the generations before you. You&apos;re allowed to make obscene amounts of money, experience extraordinary love, prioritise your pleasure and build a life the women in your family could only have dreamed of.</p>
          <p style={{ margin: "0 0 14px", color: "#fff" }}>Breaking the pattern also means facing the guilt that can come with outgrowing it, releasing your unconscious loyalty to struggle and giving yourself permission to receive more without feeling like you&apos;re betraying anyone.</p>
          <p style={{ margin: "0 0 14px", color: "#fff" }}>The emotional conditioning you grew up with sets the ceiling on what feels safe to receive, so you can write the biggest manifestation list of your life and still find yourself sabotaging the money, the love or the visibility the second it gets close, purely because it feels unfamiliar.</p>
          <p style={{ margin: "0 0 14px", color: "#fff" }}>Stop romanticising inherited struggle. When you release the guilt, the loyalty to hardship and the need for permission, you get to manifest from pure desire, with nothing left to prove to anyone.</p>
          <p style={{ margin: 0, color: "#fff", fontFamily: pp, fontWeight: 800, fontSize: 20, lineHeight: 1.4 }}>Your future doesn&apos;t have to be a continuation of your family&apos;s emotional history. You can honour the women who came before you without repeating their sacrifices. 💜</p>
        </div>
        <Buy label="I'm ready to break the cycle" onDark />
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/eclipse-moon.png" alt="A silver full moon with a sparkling glitter moon passing across it" className="w-full" style={{ display: "block", height: "auto", maxWidth: 480, justifySelf: "center" }} />
        </div>
      </Section>

      {/* 5 + 6. What's inside */}
      <Section bg="var(--pink-light)" tag="what's inside, baddie? ✨">
        <h2 className="display" style={h2("var(--dark)")}>two parts, <span className="pk">one full moon.</span></h2>
        <div className="grid gap-5" style={{ marginTop: 30 }}>
          <div className="grid lg:grid-cols-[0.8fr_1.6fr] gap-6 lg:gap-10" style={{ background: "#fff", border: "var(--border)", borderRadius: 24, padding: "30px 28px", color: "var(--dark)" }}>
            <div>
            <div className="flex items-baseline gap-3">
              <span className="display" style={{ fontSize: 48, lineHeight: 0.9, color: "var(--pink)" }}>01</span>
              <span style={{ fontFamily: pp, fontSize: 22, fontWeight: 800, lineHeight: 1.2 }}>📕 Your personalised Cancer Full Moon report</span>
            </div>
            <p style={{ fontSize: 16, lineHeight: 1.6, margin: "12px 0 16px", color: "var(--dark)" }}>Written by hand from YOUR birth chart, every interpretation grounded in your actual placements and aspects, as a designed PDF that&apos;s yours forever.</p>
            </div>
            <div className="grid sm:grid-cols-2 gap-x-6 gap-y-3 content-start">
              {REPORT.map((r, i) => (
                <div key={r} style={{ display: "flex", gap: 10, alignItems: "baseline", fontSize: 15, lineHeight: 1.4, fontWeight: 600, color: "var(--dark)" }}>
                  <span style={{ fontFamily: pp, fontWeight: 800, color: "var(--pink)", minWidth: 22 }}>{String(i + 1).padStart(2, "0")}</span>{r}
                </div>
              ))}
            </div>
          </div>
          <div className="grid lg:grid-cols-2 gap-6 lg:gap-10" style={{ background: "var(--dark)", border: "var(--border)", borderRadius: 24, padding: "30px 28px", color: "#fff" }}>
            <div>
            <div className="flex items-baseline gap-3">
              <span className="display" style={{ fontSize: 48, lineHeight: 0.9, color: "var(--pink)" }}>02</span>
              <span style={{ fontFamily: pp, fontSize: 22, fontWeight: 800, lineHeight: 1.2, color: "#fff" }}>🪩 Ancestral healing, inner child work + manifestation activation</span>
            </div>
            <p style={{ fontSize: 16, lineHeight: 1.6, margin: "12px 0 12px", color: "#fff" }}>Generations of women were taught to sacrifice, survive, stay small and put everybody else&apos;s needs before their own, and so much of the life you&apos;re living now was shaped by them.</p>
            <p style={{ fontSize: 16, lineHeight: 1.6, margin: "0 0 12px", color: "#fff" }}>Through guided ancestral work, inner child healing and manifestation practices, we&apos;re exploring the inherited emotional patterns, scarcity beliefs and unconscious family loyalties that are limiting your capacity to receive MORE.</p>
            <p style={{ fontSize: 16, lineHeight: 1.6, margin: "0 0 12px", color: "#fff" }}>We&apos;re giving the little girl within you permission to dream BIGGGGG, while expanding your capacity as an adult to hold more wealth, love, success, visibility, pleasure and freedom in 2027.</p>
            <p style={{ fontSize: 16, lineHeight: 1.6, margin: "0 0 14px", color: "#fff" }}>You get to honour your ancestors without repeating their struggles, and you get to create a life that goes beyond what previous generations believed was possible.</p>
            <p style={{ fontFamily: pp, fontWeight: 800, fontSize: 18, lineHeight: 1.4, margin: 0, color: "var(--pink)" }}>Because babe, your inheritance doesn&apos;t have to be your destiny.</p>
            </div>
            <div>
            <p style={{ fontFamily: pp, fontWeight: 800, fontSize: 14, letterSpacing: "0.12em", textTransform: "uppercase", margin: "4px 0 10px", color: "var(--pink)" }}>the three stages</p>
            <div className="grid gap-3">
              {ACTIVATION_STAGES.map(([t, b], i) => (
                <div key={t} style={{ border: "2px solid #fff", borderRadius: 16, padding: "14px 16px" }}>
                  <div style={{ fontFamily: pp, fontWeight: 800, fontSize: 17, color: "#fff" }}><span style={{ color: "var(--pink)" }}>{String(i + 1).padStart(2, "0")}</span> {t}</div>
                  <p style={{ fontSize: 15, lineHeight: 1.55, margin: "6px 0 0", color: "#fff" }}>{b}</p>
                </div>
              ))}
            </div>
            </div>
          </div>
        </div>
        <Buy label="🌕 claim my full moon report" />
      </Section>

      {/* 7. Explore, release, cultivate */}
      <Section bg="#fff" tag="the journey 🌕">
        <h2 className="display" style={h2("var(--dark)")}>what you&apos;ll explore, release <span className="pk">+ cultivate.</span></h2>
        <div className="grid md:grid-cols-3 gap-4" style={{ marginTop: 30 }}>
          {JOURNEY.map((j) => (
            <div key={j.t} style={{ background: j.bg, color: j.ink, border: "var(--border)", borderRadius: 22, padding: "24px 22px" }}>
              <div className="display" style={{ fontSize: 40, lineHeight: 1, color: j.bg === "var(--pink)" ? "var(--dark)" : "var(--pink)" }}>{j.t}</div>
              <ul style={{ margin: "14px 0 0", paddingLeft: 18, fontSize: 15.5, lineHeight: 1.65, color: j.ink }}>
                {j.items.map((it) => <li key={it} style={{ marginBottom: 6 }}>{it}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* 8. Why before 2027 */}
      <Section bg="var(--pink)" ink="#fff" tag="before 2027 🗓️">
        <div className="grid lg:grid-cols-[1.35fr_1fr] gap-10 items-center">
        <div>
        <h2 className="display" style={h2("#fff")}>we&apos;re leaving it <span style={{ color: "var(--dark)" }}>in 2026.</span></h2>
        <div style={{ fontSize: 18, lineHeight: 1.7, marginTop: 24, maxWidth: 780, color: "#fff" }}>
          <p style={{ margin: "0 0 14px", color: "#fff" }}>This Cancer Full Moon, we&apos;re releasing the guilt associated with having a life that&apos;s significantly better than the one we inherited, because whatever you don&apos;t release now has a sneaky habit of following you straight into your 2027 manifestations.</p>
          <p style={{ margin: "0 0 14px", color: "#fff" }}>The Capricorn New Moon on the 7th of January is where your 2027 intentions get planted, and Mars turns retrograde three days later, so the two weeks after this full moon are your window to clear the ground, rest and decide who you&apos;re becoming.</p>
          <p style={{ margin: 0, color: "#fff", fontFamily: pp, fontWeight: 800, fontSize: 20, lineHeight: 1.4 }}>We&apos;re leaving the generational baggage in 2026 because we&apos;ve got some BIGGGGG lives to live. 💸</p>
        </div>
        <div style={{ background: "#fff", border: "var(--border)", borderRadius: 22, padding: "22px 22px", marginTop: 28, maxWidth: 780, color: "var(--dark)" }}>
          <div style={{ fontFamily: pp, fontWeight: 800, fontSize: 13, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--pink)" }}>✦ your first journal prompt</div>
          <p style={{ fontFamily: pp, fontWeight: 800, fontSize: 20, lineHeight: 1.4, margin: "10px 0 0", color: "var(--dark)" }}>What would you allow yourself to manifest if you no longer felt emotionally obligated to remain the woman everybody else expects you to be?</p>
        </div>
        <Buy label="I'm ready to receive more" onDark />
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/signs/cancer.jpg" alt="A woman in profile with a gold crab in her hair, a gold moon behind her and the word Cancer across a shell" className="w-full" style={{ display: "block", height: "auto", border: "var(--border)", borderRadius: 24, transform: "rotate(2deg)" }} />
        </div>
      </Section>

      {/* Reviews (real, from Betty's other hand-written reports) */}
      <Section bg="var(--pink-light)" tag="✦ the reviews">
        <h2 className="display" style={h2("var(--dark)")}>what baddies say about <span className="pk">my reports. 💜</span></h2>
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
      </Section>

      {/* 9. Purchase */}
      <section id="buy" className="px-5 md:px-8 bg-glitter" style={{ paddingTop: 84, paddingBottom: 92, borderBottom: "var(--border)", scrollMarginTop: 80 }}>
        <div className="max-w-6xl mx-auto grid lg:grid-cols-[1.3fr_1fr] gap-10 items-center" style={{ color: "#fff" }}>
          <div>
          <p style={{ fontFamily: pp, fontWeight: 800, fontSize: 14, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--pink)", margin: 0 }}>your cancer full moon report</p>
          <h2 className="display" style={{ fontSize: "clamp(34px, 6vw, 68px)", color: "#fff", lineHeight: 1, marginTop: 10 }}>
            everything you get <span className="pk">for $66.</span>
          </h2>
          <ul style={{ margin: "24px 0 0", padding: 0, listStyle: "none", fontSize: 18, lineHeight: 1.6 }}>
            {[
              "Your personalised Cancer Full Moon report, written by hand from your birth chart (13 sections, in your inbox within 48 hours)",
              "The ancestral healing, inner child work + manifestation activation, recorded by me",
              "Your personalised shadow work, journal prompts, release ritual and affirmations",
            ].map((t) => (
              <li key={t} style={{ display: "flex", gap: 12, marginBottom: 10, color: "#fff" }}><span style={{ color: "var(--pink)", fontWeight: 800 }}>✦</span><span>{t}</span></li>
            ))}
          </ul>
          </div>
          <div style={{ background: "#fff", border: "var(--border)", borderRadius: 24, padding: "30px 28px", color: "var(--dark)" }}>
          <div className="display" style={{ fontSize: 72, lineHeight: 0.9, color: "var(--pink)" }}>$66</div>
          <p style={{ fontFamily: pp, fontWeight: 800, fontSize: 15, letterSpacing: "0.08em", textTransform: "uppercase", margin: "10px 0 0", color: "var(--dark)" }}>{LEFT_LABEL} · in your inbox in 48 hours</p>
          <p style={{ margin: "16px 0 0", color: "var(--dark)", fontSize: 17, lineHeight: 1.6 }}>
            {TAKEN === 0
              ? <>Only {TOTAL} spots, babe, because I&apos;m writing every single report by hand from your chart.</>
              : <>Only {LEFT} of {TOTAL} left ({TAKEN} already taken), babe, because I&apos;m writing every single report by hand from your chart.</>}
          </p>
          <Buy label="🌕 claim my full moon report" top={22} />
          </div>
        </div>
      </section>

      {/* 10. FAQ */}
      <Section bg="#fff" tag="✦ your questions">
        <div className="grid lg:grid-cols-[0.8fr_1.6fr] gap-8 lg:gap-14 items-start">
        <div>
        <h2 className="display" style={h2("var(--dark)")}>the <span className="pk">details.</span></h2>
        <p style={{ fontSize: 17, lineHeight: 1.6, margin: "18px 0 0", color: "var(--dark)" }}>Anything else, hit reply on your confirmation email and I&apos;ll answer you myself. 💌</p>
        </div>
        <div style={{ borderBottom: "var(--border)" }}>
          {FAQ.map(([q, a]) => (
            <details key={q} style={{ borderTop: "var(--border)", padding: "18px 0", color: "var(--dark)" }}>
              <summary style={{ fontFamily: pp, fontWeight: 800, fontSize: 17, textTransform: "uppercase", letterSpacing: "0.02em", cursor: "pointer", listStyle: "none" }}>✦ {q}</summary>
              <p style={{ fontSize: 16, lineHeight: 1.65, marginTop: 10, marginBottom: 0, color: "var(--dark)" }}>{a}</p>
            </details>
          ))}
        </div>
        </div>
      </Section>

      {/* 11. Final CTA */}
      <section className="px-5 md:px-8" style={{ background: "var(--dark)", borderBottom: "var(--border)", paddingTop: 88, paddingBottom: 96 }}>
        <div className="max-w-6xl mx-auto grid lg:grid-cols-[1.3fr_1fr] gap-10 items-center" style={{ color: "#fff" }}>
          <div>
          <h2 className="display" style={{ fontSize: "clamp(36px, 5vw, 68px)", color: "#fff", lineHeight: 0.98, margin: 0 }}>
            you don&apos;t owe your past <span className="pk">another year of your life.</span>
          </h2>
          <div style={{ fontSize: 19, lineHeight: 1.7, marginTop: 26, maxWidth: 720 }}>
            <p style={{ margin: "0 0 14px", color: "#fff" }}>You&apos;re allowed to become the wealthy, wildly happy, emotionally liberated woman who changes the trajectory of her lineage.</p>
            <p style={{ margin: "0 0 14px", color: "#fff" }}>The wealthy, wildly fulfilled, deeply loved woman gets to be YOUUUUU.</p>
            <p style={{ margin: "0 0 14px", color: "#fff", fontFamily: pp, fontWeight: 800, fontSize: 21 }}>The final assignment of 2026: stop abandoning yourself in exchange for belonging. 🌕</p>
            <p style={{ margin: 0, color: "#fff", fontWeight: 800 }}>Let this final full moon be the moment you give yourself permission to create something entirely different. 🌕</p>
          </div>
          <Buy label="🌕 I'm leaving it in 2026" onDark top={30} />
          <p style={{ fontFamily: pp, fontWeight: 800, fontSize: 15, color: "#fff", marginTop: 16 }}>$66 USD · {LEFT_LABEL} · report + inner child activation</p>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/cancer-full-moon-crab.webp" alt="A hot pink crab outlined in silver glitter over a sparkling full moon" className="w-full" style={{ display: "block", height: "auto", maxWidth: 460, justifySelf: "center" }} />
        </div>
      </section>

      <OfferCards />
      {/* Phone only: the button stays in reach while she reads. */}
      <div className="md:hidden" style={{ height: 76 }} aria-hidden />
      <div className="flex md:hidden" style={{ position: "fixed", left: 0, right: 0, bottom: 0, zIndex: 40, background: "var(--dark)", borderTop: "2px solid #fff", padding: "10px 14px calc(10px + env(safe-area-inset-bottom))", alignItems: "center", gap: 12 }}>
        <div style={{ color: "#fff", fontFamily: pp, fontWeight: 800, fontSize: 13, lineHeight: 1.25, flex: 1 }}>
          Cancer Full Moon Report<br /><span style={{ color: "var(--pink)" }}>$66 · {LEFT_LABEL}</span>
        </div>
        <a href={BUY_URL} target="_blank" rel="noopener noreferrer" className="no-underline" style={{ background: "var(--pink)", color: "#fff", fontFamily: pp, fontWeight: 800, fontSize: 14, letterSpacing: "0.06em", textTransform: "uppercase", padding: "14px 18px", border: "2px solid #fff", whiteSpace: "nowrap" }}>
          claim my spot
        </a>
      </div>
    </>
  );
}
