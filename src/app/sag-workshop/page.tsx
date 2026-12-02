import type { Metadata } from "next";
import Link from "next/link";
import { OfferHero, Band, WaitlistBand, HeroArt } from "@/components/Offer";

// The free Sagittarius SZN workshop: a free live online workshop on Sunday 6th of December 2026, a sales
// workshop for the coven. Registration runs through the waitlist (offer "sag-workshop", Solstral list
// "♐ Free Sag SZN Workshop 6 Dec"). It starts at 5:30pm Mexico City (23:30 UTC): 3:30pm LA, 6:30pm
// New York, 11:30pm UK, 10:30am Monday in Sydney.

export const metadata: Metadata = {
  title: "The Free Sag SZN Workshop with Betty, Sunday 6th of December",
  description:
    "A free live Sagittarius season workshop with Betty Andrews on Sunday 6th of December at 3:30pm LA / 6:30pm New York / 11:30pm UK: where you're built to go BIG in your birth chart, your Jupiter luck zone and your 2027 big life vision. Save your free spot.",
  alternates: { canonical: "/sag-workshop" },
  openGraph: {
    title: "The Free Sag SZN Workshop ♐ Sunday 6th of December",
    description: "A free live Sagittarius season workshop with Betty. Save your spot.",
    url: "/sag-workshop",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

const pp = "var(--font-poppins), Poppins, sans-serif";

const TIMES = "3:30pm LA · 5:30pm Mexico City · 6:30pm New York · 11:30pm UK · 10:30am Monday in Sydney";

// What we cover live. Each card does its own job, so no two read alike.
const COVER = [
  ["♐", "Where Sagittarius lives in your chart", "Every single chart has Sagittarius in it somewhere, and the house it rules is the part of your life that's begging to go BIGGER. We find yours, so you know exactly where to stop playing it safe."],
  ["🍀", "Jupiter, your luck planet", "Sagittarius is ruled by Jupiter, the planet of luck, growth and abundance. Where it sits in your birth chart is where life says yes to you most easily, and we read it straight from your chart."],
  ["✈️", "Your 9th house of adventure", "The 9th house is Sagittarius' natural home: travel, study, big beliefs and the experiences that make you a whole new woman. We look at what yours says about the adventures that are actually yours to have."],
  ["🔮", "Your 2027 lucky zone", "Jupiter is moving through a brand new part of your chart going into 2027, which shows where growth wants to find you next year, so you can point your energy straight at it."],
  ["🖤", "The belief keeping you small", "Sagittarius is the sign of truth, so we get honest about the story that keeps your big dream on the back burner, then work through it with a live exercise based on your chart."],
  ["🗺️", "Your big life vision", "We finish by writing your big life vision for 2027 together, live, so you leave Sag SZN with a plan that genuinely excites you instead of a vague someday list."],
];

// What she walks away with.
const GET = [
  ["Your Sagittarius house", "The exact part of your life where you're built to dream bigger, read from your own chart."],
  ["Your luck map", "Where Jupiter brings you luck in your birth chart, plus where it's growing things for you in 2027."],
  ["Your big life vision", "Written down by Sunday night, so 2027 starts with a plan you're obsessed with."],
  ["A live shadow work exercise", "To clear the belief that's been keeping your biggest dream on hold."],
  ["Your free birth chart", "On MY SZN, so you can follow along with your own placements as we go."],
  ["A whole room of big dreamers", "Live with me and a room full of women who want BIG lives too."],
];

// She should see herself in at least three of these.
const FIT = [
  "You have a big dream you've been sitting on, and 2027 feels like the year you finally go for it.",
  "You're craving more freedom, more adventure and a life that feels waaaay bigger than your current routine.",
  "You keep waiting for perfect timing (or permission) before you say yes to what you actually want.",
  "You love astrology and you want to know where luck lives in YOUR chart.",
  "You want to end 2026 excited about what's next, with a plan to match.",
];

const FAQS = [
  ["Is it really free?", "Totally free, babe. Save your spot with your details and your joining link comes straight to your inbox."],
  ["What time is it?", `Sunday 6th of December at ${TIMES}. Your joining link comes by email before we go live.`],
  ["Do I have to be a Sagittarius?", "Not at all. Sagittarius season lights up every chart, because everybody has Sagittarius and Jupiter somewhere, so this is for every sign. Sag suns and risings, it's your birthday season, so expect to feel VERY seen."],
  ["Where does it happen?", "Live online, from wherever you're cosiest. Bring a notebook, a drink you love and your biggest, wildest dream."],
  ["Why do you ask for my birth details?", "So I can show you where Sagittarius and Jupiter sit in YOUR chart. They're stored privately and never shown anywhere public."],
  ["I don't know my birth time. Can I still come?", "YES. Tick the box when you sign up and you'll still get everything that comes from your planets and signs."],
  ["Do I need to know astrology?", "Not even a little. Everything is explained in plain English, step by step, and you can grab your free birth chart on MY SZN before Sunday."],
];

const card = { border: "2px solid var(--dark)", borderRadius: 18, background: "#fff", padding: "20px 20px 22px", color: "var(--dark)" } as const;

export default function SagWorkshopPage() {
  return (
    <>
      <OfferHero
        offer="sag-workshop"
        art={<HeroArt src="/sagittarius-unicorn.webp" />}
        tone="pink"
        kicker="free live workshop · sunday 6th of december"
        title="your big life"
        accent="starts sunday."
        intro={
          <>
            <p style={{ margin: "0 0 12px" }}>Sagittarius season is the luckiest, most expansive stretch of the whole year, when the universe hands everybody a little extra faith and a LOT more appetite for adventure, so it&apos;s the perfect moment to decide how big you want your life to get in 2027.</p>
            <p style={{ margin: 0, fontWeight: 500 }}>This is my free live Sag SZN workshop, where we find where you&apos;re built to go BIG in your birth chart, read your Jupiter luck zone, clear the belief that&apos;s been holding you back and write your big life vision for 2027 together.</p>
            <div className="flex flex-wrap gap-3" style={{ marginTop: 20 }}>
              {["✨ 100% free", "♐ sag szn", "🍀 your luck planet", "💻 live online"].map((t) => (
                <span key={t} className="holo-sticker">{t}</span>
              ))}
            </div>
            <div className="holo-edge" style={{ marginTop: 22, background: "#fff", border: "2px solid var(--dark)", borderRadius: 16, padding: "16px 20px", maxWidth: 620, color: "var(--dark)" }}>
              <div style={{ fontFamily: pp, fontSize: 17, fontWeight: 800, lineHeight: 1.3 }}>🗓️ Sunday 6th of December</div>
              <p style={{ margin: "6px 0 0", fontSize: 15, lineHeight: 1.6, fontWeight: 600 }}>{TIMES}</p>
            </div>
          </>
        }
      />

      <Band tag="sound familiar" title="you're meant for a bigger life," accent="you can feel it.">
        <p>There&apos;s a version of your life with more travel, more freedom, more money and waaaay more fun in it, and you can picture her sooo clearly, yet somehow another year has gone by with that dream sitting on the back burner.</p>
        <p>You&apos;ve been waiting for the right moment, the right amount of money or a sign from the universe before you go for it, which is a very polite way of staying exactly where you are.</p>
        <p><strong>Consider Sag SZN your sign. On Sunday we find where luck and expansion live in your chart and turn that big dream into your plan for 2027.</strong></p>
      </Band>

      <Band tone="lav" wide tag="what we get into" title="sunday is all" accent="big life magic.">
        <p>Everything Sagittarius season means for you, read straight from your own birth chart.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4" style={{ marginTop: 26 }}>
          {COVER.map(([e, t, b]) => (
            <div key={t} className="holo-edge" style={card}>
              <span style={{ fontSize: 28 }}>{e}</span>
              <div style={{ fontFamily: pp, fontSize: 19, fontWeight: 800, lineHeight: 1.2, margin: "10px 0 6px" }}>{t}</div>
              <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6 }}>{b}</p>
            </div>
          ))}
        </div>
      </Band>

      <Band wide tag="what you get" title="you leave sunday" accent="with all of this.">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3" style={{ marginTop: 26 }}>
          {GET.map(([t, b]) => (
            <div key={t} className="flex items-start gap-3" style={{ ...card, padding: "16px 18px", background: "var(--pink-light)" }}>
              <span aria-hidden="true" style={{ flexShrink: 0, width: 26, height: 26, borderRadius: 7, border: "2px solid var(--dark)", background: "var(--pink)", color: "#fff", display: "grid", placeItems: "center", fontSize: 15, fontWeight: 800 }}>✓</span>
              <div>
                <div style={{ fontFamily: pp, fontSize: 16.5, fontWeight: 800, lineHeight: 1.25 }}>{t}</div>
                <p style={{ margin: "4px 0 0", fontSize: 15, lineHeight: 1.55 }}>{b}</p>
              </div>
            </div>
          ))}
        </div>
      </Band>

      <Band tone="lav" wide tag="you'll love it if" title="this workshop has your name" accent="ALL over it.">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" style={{ marginTop: 26 }}>
          {FIT.map((f) => (
            <div key={f} className="flex items-start gap-3" style={{ ...card, padding: "16px 18px" }}>
              <span aria-hidden="true" style={{ flexShrink: 0, width: 26, height: 26, borderRadius: 7, border: "2px solid var(--dark)", background: "var(--pink)", color: "#fff", display: "grid", placeItems: "center", fontSize: 15, fontWeight: 800 }}>✓</span>
              <p style={{ margin: 0, fontSize: 15.5, lineHeight: 1.6, fontWeight: 600 }}>{f}</p>
            </div>
          ))}
        </div>
      </Band>

      <Band tone="pinkLight" tag="bring your chart" title="get your birth chart," accent="free.">
        <p>You&apos;ll get SO much more out of Sunday with your chart in front of you, so you can find your own Sagittarius house, your Jupiter and your 9th house as we go.</p>
        <p>Pop in your birth date, time and place and your full birth chart is yours in seconds, totally free, right here on MY SZN.</p>
        <Link href="/chart" className="no-underline" style={{ display: "inline-block", marginTop: 10, background: "var(--dark)", color: "#fff", fontFamily: pp, fontSize: 15, fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase", padding: "20px 34px" }}>get my free birth chart</Link>
      </Band>

      <Band wide tag="faqs" title="the little" accent="details.">
        <div className="grid gap-3" style={{ marginTop: 26, maxWidth: 820 }}>
          {FAQS.map(([q, a]) => (
            <details key={q} style={{ ...card, padding: "16px 20px" }}>
              <summary style={{ fontFamily: pp, fontSize: 17, fontWeight: 800, cursor: "pointer" }}>{q}</summary>
              <p style={{ margin: "10px 0 0", fontSize: 15.5, lineHeight: 1.65 }}>{a}</p>
            </details>
          ))}
        </div>
      </Band>

      <WaitlistBand
        offer="sag-workshop"
        title="save your"
        accent="free spot. ♐"
        body={
          <>
            <p style={{ margin: "0 0 14px", color: "#fff", fontWeight: 800 }}>Sunday 6th of December, 3:30pm LA, 5:30pm Mexico City, 6:30pm New York, 11:30pm UK. Live online and totally free.</p>
            <p style={{ margin: "0 0 14px" }}>Pop your details in and your joining link comes straight to your inbox before we go live.</p>
            <p style={{ margin: 0, fontFamily: pp, fontWeight: 800, color: "#fff" }}>See you Sunday, big dreamer. 💜</p>
          </>
        }
        question="What's the big dream you want 2027 to make real?"
      />
    </>
  );
}
