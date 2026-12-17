import type { Metadata } from "next";
import { OfferHero, Band, Tiles, ForYouIf, OfferCards } from "@/components/Offer";
import WaitlistForm from "@/components/WaitlistForm";

// Rich B*tch Rising, the money mastermind. Reshaped by Betty 8 Dec 2026: a ROLLING monthly mastermind at
// $333 a month, opening Monday 11 January 2027. Every month: one group call, one 1:1 with Betty and the
// MY SZN platform. No report included. The price goes up later (new number not decided yet).
// Waitlist until launch. Replaces the old eight-week $888 programme.

export const metadata: Metadata = {
  title: "Rich B*tch Rising, the Money Mastermind",
  description:
    "Rich B*tch Rising is Betty's monthly money mastermind: a group call, a 1:1 with Betty and the MY SZN platform every month, using your birth chart, Human Design, shadow work and witchcraft to get you PAID. $333 a month, opening Monday the 11th of January 2027.",
  alternates: { canonical: "/rich-btch-rising" },
  openGraph: {
    title: "Rich B*tch Rising 💸",
    description: "The monthly money mastermind: a group call, a 1:1 with Betty and the platform, $333 a month. Opening the 11th of January.",
    url: "/rich-btch-rising",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

const pp = "var(--font-poppins), Poppins, sans-serif";

const PRICE = "$333 a month";
const START = "Monday the 11th of January";
const SPOTS = "10"; // founding spots, capped by Betty's 1:1 time (Betty, 16 Dec 2026)
const ONE_TO_ONE = "$333"; // matches a single Baddie Session (lib/baddie-sessions.ts)
const VALUE = "$1,000"; // Betty's total value figure, 9 Dec 2026

const TICKER = ["💸 rich b*tch rising", "the money mastermind", "a 1:1 with betty every month", "your 2027 money calendar", "astrology", "human design", "shadow work", "witchcraft", "$333 a month", "only 10 spots", "opens 11th january"];

function Ticker() {
  const row = TICKER.map((t, i) => (
    <span key={i} style={{ fontFamily: pp, fontSize: 14, fontWeight: 800, letterSpacing: "0.12em", textTransform: "uppercase", color: i % 2 ? "var(--pink)" : "#fff", padding: "0 22px" }}>
      {t} <span style={{ color: "#fff", paddingLeft: 22 }}>✦</span>
    </span>
  ));
  return (
    <div style={{ background: "var(--dark)", overflow: "hidden", padding: "14px 0", borderBottom: "var(--border)" }} aria-hidden>
      <div className="ticker-inner">{row}{row}{row}{row}</div>
    </div>
  );
}

const PATTERNS = [
  { e: "🧱", t: "The ceiling", b: "You hit the same number every year, however hard you work." },
  { e: "💸", t: "The leak", b: "It comes in easily and leaves even faster." },
  { e: "😬", t: "The flinch", b: "You feel a bit sick every time you name your price." },
];

const TOOLS = [
  { emoji: "🪐", title: "Astrology", body: "Your 2nd, 8th and 10th houses, Venus, Jupiter and Saturn show how you're built to earn, where money expands easily for you and where it asks for patience." },
  { emoji: "🧬", title: "Human Design", body: "Your type, strategy and authority show how you're designed to make money decisions, so you can stop copying hustle advice built for somebody else's energy." },
  { emoji: "🖤", title: "Shadow work", body: "The family money stories, the good-girl conditioning and the old money wound your Chiron points at, brought up gently and finally put down." },
  { emoji: "🔮", title: "Witchcraft", body: "A money spell to close every group call, so whatever you decide on that call is sealed before you hang up." },
  { emoji: "💖", title: "Manifestation", body: "Future-self work and receiving practice that rewire what you believe you're allowed to have, right where those beliefs live." },
  { emoji: "💸", title: "Real-life money moves", body: "Your prices, your asks, your offers and a 90-day plan, because the spell works SO much better when you also send the invoice." },
];

const CLASSES = [
  {
    title: "Your money blueprint",
    dek: "How YOU are built to make, receive + hold money.",
    body: "We start with your personal money map, reading your 2nd house (the money you earn and what you believe you're worth), your 8th house (the money that comes through other people), your 10th house, Venus, Jupiter and your Human Design type, strategy and authority, so you can see exactly how money wants to come to you and the kind of work you're built to get paid for.",
    spell: "build your money altar.",
    leave: "your money map, and the work you're designed to be paid for.",
    look: { bg: "#fff", ink: "var(--dark)" },
  },
  {
    title: "Your money shadow",
    dek: "Let's find out what's actually running the show.",
    body: "This is the juicy one, babe: the money stories from your family, the good-girl rules about being grateful, easy and cheap to deal with, the scarcity, the undercharging, the overgiving and the upper limit that kicks in right as things get good, with your Saturn and Chiron showing us where it all started and shadow work prompts and somatics to start letting it go.",
    spell: "burn the money rules you're done with.",
    leave: "the exact patterns you've been repeating, and the tools to change them.",
    look: { bg: "var(--dark)", ink: "#fff" },
  },
  {
    title: "Your rich b*tch identity",
    dek: "Your next money level needs a new version of you.",
    body: "We meet the version of you who already lives at the money level you're asking for, how she prices, what she expects, what she no longer tolerates and how she receives without flinching, using your north node and midheaven to connect your money to your purpose and your money hypnosis to start rewiring the beliefs underneath your current money identity.",
    spell: "a mirror spell for receiving.",
    leave: "your next money identity, new standards and a daily practice for becoming HER.",
    look: { bg: "var(--pink-light)", ink: "var(--dark)" },
  },
  {
    title: "Make the f*cking money",
    dek: "Now we give the magic somewhere to land.",
    body: "We turn everything into moves: your next income goal, where that money could realistically come from, what to raise, ask for, sell or create, the opportunities you've been ignoring and the transits that show when your chart is ready to push, whether you're running a business, growing a career or building more than one stream of income.",
    spell: "seal your 90-day plan in a money jar.",
    leave: "your personal 90-day Rich B*tch Rising plan.",
    look: { bg: "var(--dark)", ink: "#fff" },
  },
];

const INCLUDED = [
  { e: "💖", t: "A 1:1 with me, every single month", b: "Your own private session, just you and me on YOUR chart and YOUR money: your prices, your offers, your blocks and your next big move, booked at a time that works for you." },
  { e: "📅", t: "Your 2027 Money Calendar", b: "Your money year, read from YOUR chart. The day you join you get the year at a glance: your best windows to launch and sell, the months to raise your prices or ask for more, the months to rest and plan instead of push, and the eclipse and Mercury retrograde dates to keep your big moves away from. Before every 1:1 you get that month in detail, the exact days and what to do with them, and we turn it into your plan together." },
  { e: "🪩", t: "One group call a month", b: "Live coaching in a room full of rich witches, closed with a money spell, and the replay is yours if you can't make it live." },
  { e: "🦄", t: "The platform", b: "Your personalised MY SZN platform, with your chart, your Human Design and what the planets are doing to your money right now, so the work keeps going between calls." },
];

const FOR_YOU = [
  "You make good money and somehow can't seem to KEEP it.",
  "Your income keeps hitting the same ceiling, however hard you work.",
  "You know you should charge more and still can't bring yourself to do it.",
  "You've done the manifesting and keep repeating the same money patterns anyway.",
  "You love astrology, you're curious about Human Design and witchcraft, and you want all of it working on your real bank account instead of sitting in a pretty chart.",
];

const NOT_FOR_YOU = [
  "You want investment or financial advice, which this isn't.",
  "You want a guaranteed income figure without doing any of the work.",
];

const FAQ: [string, string][] = [
  ["When does it start?", `${START} 2027. There are only ${SPOTS} spots, because every one of them comes with a 1:1 with me each month, and the waitlist hears first and gets first pick, so get your name down now.`],
  ["How much is it?", `${PRICE} at the founding price, for everything valued at ${VALUE} a month: your 1:1 with me, your group call, your Money Calendar and the platform. A 1:1 with me is ${ONE_TO_ONE} on its own, so the rest is all extra. Join when we open in January and $333 is yours to keep, because the price goes up after that.`],
  ["Can I leave whenever I want?", "YES, babe. It's monthly with no minimum, so you can cancel whenever you want."],
  ["What's in the Money Calendar?", "It's your 2027 read from your own chart: when Jupiter, Venus and Saturn cross your money houses, where the eclipses land for you and when Mercury goes retrograde, turned into plain advice on when to launch, sell, raise your prices, ask for more and when to rest. You get the whole year at a glance when you join, and each month in detail before your 1:1. It shows you the windows where your chart backs you, and the doing is still yours, babe."],
  ["How does the 1:1 work?", "Once a month you book your private session with me at a time that suits you, and we spend it on whatever your money needs most that month."],
  ["Do I need to know astrology or Human Design?", "Not even a little. I read your chart and your Human Design with you and explain everything in plain English, step by step."],
  ["Is the witchcraft spooky?", "Only in the fun way. Our witchcraft is intention, the moon, your altar and a little ritual to seal what you've decided, so there's nothing dark and no experience needed, whatever you do or don't believe."],
  ["I don't know my birth time. Can I still join?", "YES. Tick the box when you sign up and you still get everything that comes from your planets and signs."],
  ["What if I can't make the group call live?", "Every group call is recorded, so you can watch the replay whenever suits you, and your 1:1 is always booked around you."],
  ["Is this financial advice?", "No, babe. I'm an astrologer and coach, so this is the inner work and the practical moves around earning, receiving and keeping money, and any investing decisions belong with a qualified financial adviser."],
];

const ctaStyle = { display: "inline-block", background: "var(--pink)", color: "#fff", fontFamily: pp, fontSize: 15, fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase" as const, padding: "20px 40px", border: "var(--border)" };
const smallCaps = { fontFamily: pp, fontWeight: 800, fontSize: 13, letterSpacing: "0.14em", textTransform: "uppercase" as const };

export default function RichBtchRisingProgrammePage() {
  return (
    <>
      <style>{`
        .rbr-class > summary { list-style: none; cursor: pointer; }
        .rbr-class > summary::-webkit-details-marker { display: none; }
        .rbr-class .rbr-open-hint::after { content: "tap to open ↓"; }
        .rbr-class[open] .rbr-open-hint::after { content: "close ↑"; }
      `}</style>

      <OfferHero
        offer="rich-btch-rising-programme"
        bigArt
        art={
          // eslint-disable-next-line @next/next/no-img-element
          <img src="/coven/betty-witch-email.jpg" alt="Betty in a pink witch hat and pink feather gloves" width={1112} height={1278} style={{ display: "block", width: "100%", maxWidth: 520, height: "auto", border: "var(--border)", borderRadius: 18, transform: "rotate(1.5deg)", boxShadow: "10px 12px 0 var(--dark)" }} />
        }
        kicker="rich b*tch rising · the money mastermind"
        title="time to get"
        accent="rich, witch."
        intro={
          <>
            <p style={{ fontFamily: pp, fontWeight: 800, marginBottom: 16 }}>Your birth chart, your Human Design, your money shadows and real witchcraft, all pointed at ONE thing: more money in your actual bank account.</p>
            <p>Rich B*tch Rising is my monthly money mastermind. Every month you get a 1:1 with me on YOUR money, a group call with me and the other rich witches, your personal money calendar telling you when to launch, sell and raise your prices, and the platform working on your chart in between, so we can find out how you&apos;re built to make money, dig up the money rules you inherited and are SO done with, and turn the whole lot into moves that get you PAID.</p>
            <p style={{ fontFamily: pp, fontWeight: 800, marginTop: 16 }}>Only {SPOTS} spots, opening {START} 💸</p>
          </>
        }
      />

      <Ticker />

      <Band wide tag="the money ceiling" title="you've done the manifesting." accent="now let's make it LAND.">
        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div>
        <p>You&apos;ve written the affirmations in a pretty notebook, you&apos;ve made the vision board, you&apos;ve scripted the $10k months like the main character you are, and somehow the money keeps arriving at the same old number, or it arrives and then heads straight for the nearest exit.</p>
        <p>That&apos;s because manifesting works on the part of you that WANTS the money, while the part of you that decides what&apos;s safe to have is still running on rules you were handed long before you could say no to them, by your family, your teachers, your culture and every person who ever made you feel like too much for wanting more.</p>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/coven/baddie-money-pink.jpg" alt="A baddie in a pink blazer surrounded by gold glitter dollar signs" width={744} height={726} style={{ display: "block", width: "100%", height: "auto", border: "var(--border)", borderRadius: 18, transform: "rotate(-1.5deg)" }} />
        </div>
        <div className="grid sm:grid-cols-3 gap-4" style={{ marginTop: 28 }}>
          {PATTERNS.map((p) => (
            <div key={p.t} style={{ background: "var(--dark)", color: "#fff", border: "var(--border)", borderRadius: 18, padding: "22px 20px" }}>
              <div style={{ fontSize: 28, lineHeight: 1 }}>{p.e}</div>
              <div style={{ fontFamily: pp, fontWeight: 800, fontSize: 19, color: "var(--pink)", marginTop: 12 }}>{p.t}</div>
              <p style={{ color: "#fff", margin: "6px 0 0", fontWeight: 600, fontSize: 16, lineHeight: 1.55 }}>{p.b}</p>
            </div>
          ))}
        </div>
        <p style={{ maxWidth: 760, marginTop: 28 }}><strong>Rich B*tch Rising goes after the rules underneath all three, with your chart showing us where they live and your Human Design showing us how you&apos;re actually built to earn, so the manifesting finally works WITH you.</strong></p>
      </Band>

      <Band wide tone="lav" tag="everything, all at once" title="every tool I've got," accent="pointed at your money. 🪐">
        <p style={{ maxWidth: 760 }}>This is where all of my favourite magic meets your money, woven together, because each tool shows you a different piece of your money story and together they show you the whole thing.</p>
        <Tiles tone="lav" items={TOOLS} />
      </Band>

      <Band wide tag="the money work" title="here's how we" accent="get you PAID.">
        <p style={{ maxWidth: 760 }}>These are the four pieces of money work we keep coming back to, on the group calls and in your 1:1s, in whatever order your month needs them, and every group call closes with a spell. Tap one to see what&apos;s inside.</p>
        <div style={{ display: "grid", gap: 16, marginTop: 28 }}>
          {CLASSES.map((c, n) => (
            <details key={c.title} className="rbr-class" style={{ background: c.look.bg, color: c.look.ink, border: "var(--border)", borderRadius: 22, padding: "24px 22px" }}>
              <summary>
                <div className="grid grid-cols-[64px_1fr] md:grid-cols-[120px_1fr] gap-4 items-start">
                  <div className="display" style={{ fontSize: "clamp(48px, 8vw, 88px)", lineHeight: 0.85, color: "var(--pink)" }}>{String(n + 1).padStart(2, "0")}</div>
                  <div>
                    <div style={{ fontFamily: pp, fontSize: "clamp(21px, 3vw, 28px)", fontWeight: 800, lineHeight: 1.15, color: c.look.ink }}>{c.title}</div>
                    <p style={{ fontFamily: pp, fontWeight: 700, fontSize: 17, lineHeight: 1.4, margin: "8px 0 0", color: c.look.ink }}>{c.dek}</p>
                    <div className="flex flex-wrap items-center gap-3" style={{ marginTop: 14 }}>
                      <span style={{ background: "var(--pink)", color: "#fff", border: "var(--border)", borderRadius: 999, padding: "6px 14px", fontFamily: pp, fontWeight: 800, fontSize: 13 }}>🔮 the spell: {c.spell}</span>
                      <span className="rbr-open-hint" style={{ ...smallCaps, fontSize: 11, color: c.look.ink }} />
                    </div>
                  </div>
                </div>
              </summary>
              <div className="md:pl-[136px]" style={{ marginTop: 18 }}>
                <p style={{ margin: "0 0 14px", color: c.look.ink, fontSize: 16, lineHeight: 1.7 }}>{c.body}</p>
                <p style={{ margin: 0, fontFamily: pp, fontWeight: 800, fontSize: 17, lineHeight: 1.4, color: "var(--pink)" }}>You leave with {c.leave}</p>
              </div>
            </details>
          ))}
        </div>
      </Band>

      <Band wide tone="pinkLight" tag="what you get" title="every month," accent="you get all of this. 💖">
        <div className="grid sm:grid-cols-2 gap-4" style={{ marginTop: 6 }}>
          {INCLUDED.map((x, i) => (
            <div key={x.t} className={i < 2 ? "sm:col-span-2" : undefined} style={{ background: i === 0 ? "var(--dark)" : i === 1 ? "var(--pink)" : "#fff", color: i === 0 ? "#fff" : "var(--dark)", border: "var(--border)", borderRadius: 18, padding: "22px 20px", display: "flex", gap: 14 }}>
              <div style={{ fontSize: 28, lineHeight: 1, flexShrink: 0 }}>{x.e}</div>
              <div>
                <div style={{ fontFamily: pp, fontWeight: 800, fontSize: 19, lineHeight: 1.2, color: i === 0 ? "var(--pink)" : "var(--dark)" }}>{x.t}</div>
                <p style={{ margin: "6px 0 0", fontSize: 15.5, lineHeight: 1.6, fontWeight: 600, color: i === 0 ? "#fff" : "var(--dark)" }}>{x.b}</p>
              </div>
            </div>
          ))}
        </div>
        <div style={{ background: "#fff", color: "var(--dark)", border: "var(--border)", borderRadius: 18, padding: "24px 22px", marginTop: 22 }}>
          <p style={{ margin: 0, fontFamily: pp, fontWeight: 800, fontSize: 20, lineHeight: 1.35 }}>A 1:1 with me is {ONE_TO_ONE} on its own, so your 1:1 alone covers it.</p>
          <p style={{ margin: "10px 0 0", fontSize: 16.5, lineHeight: 1.65, fontWeight: 600 }}>Everything here together is valued at <strong>{VALUE} a month</strong>, and it&apos;s yours for <strong style={{ color: "var(--pink)" }}>{PRICE} at the founding price</strong>. It&apos;s monthly with no minimum, so you can leave whenever you want.</p>
          <p style={{ margin: "10px 0 0", fontSize: 16.5, lineHeight: 1.65, fontWeight: 800 }}>Waitlist members get first pick of the {SPOTS} spots at {PRICE}.</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-5" style={{ marginTop: 30 }}>
          <div className="flex flex-wrap items-center gap-5">
            <a href="#waitlist" className="no-underline btn-pink" style={ctaStyle}>💸 join the waitlist</a>
            <span style={{ fontFamily: pp, fontSize: 18, fontWeight: 800 }}>{PRICE} founding price, only {SPOTS} spots, opening {START}</span>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/cosmic-money.webp" alt="" aria-hidden="true" width={700} height={513} style={{ display: "block", width: "min(240px, 60vw)", height: "auto", transform: "rotate(-8deg)" }} />
        </div>
      </Band>

      <Band wide tone="lav" tag="this is for you" title="made for baddies who are" accent="done being underpaid.">
        <div className="grid md:grid-cols-[1.1fr_0.9fr] gap-8 items-start">
          <ForYouIf items={FOR_YOU} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/coven/baddie-money-saturn.jpg" alt="A baddie in black leather with Saturn and gold dollar signs" width={682} height={608} style={{ display: "block", width: "100%", height: "auto", border: "var(--border)", borderRadius: 18, transform: "rotate(1.5deg)", marginTop: 26 }} />
        </div>
        <div style={{ background: "#fff", border: "var(--border)", borderRadius: 18, padding: "20px 20px", marginTop: 26 }}>
          <div style={{ ...smallCaps, marginBottom: 10 }}>It&apos;s not for you if</div>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 8 }}>
            {NOT_FOR_YOU.map((t) => (
              <li key={t} style={{ fontSize: 16, lineHeight: 1.6, fontWeight: 600 }}>✕ {t}</li>
            ))}
          </ul>
        </div>
      </Band>

      <Band tag="questions" title="everything you" accent="wanted to ask.">
        <div style={{ display: "grid", gap: 12 }}>
          {FAQ.map(([q, a]) => (
            <details key={q} style={{ background: "#fff", border: "var(--border)", borderRadius: 16, padding: "16px 20px" }}>
              <summary style={{ fontFamily: pp, fontSize: 17, fontWeight: 800, cursor: "pointer" }}>{q}</summary>
              <p style={{ margin: "10px 0 0", fontSize: 15.5, lineHeight: 1.65 }}>{a}</p>
            </details>
          ))}
        </div>
      </Band>

      <section id="waitlist" className="px-5 md:px-8 bg-glitter" style={{ paddingTop: 84, paddingBottom: 92, borderBottom: "var(--border)", scrollMarginTop: 80 }}>
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          <div>
            <h2 className="display" style={{ fontSize: "clamp(36px, 6vw, 72px)", color: "#fff", lineHeight: 0.98 }}>
              get on the list,
              <br />
              <span className="pk">rich witch. 💸</span>
            </h2>
            <div style={{ fontSize: 17, lineHeight: 1.75, color: "#fff", marginTop: 22, fontWeight: 500 }}>
              <p style={{ margin: "0 0 14px", color: "#fff" }}>We open on {START} with only {SPOTS} spots, the waitlist hears first and gets first pick of them, and the moment you put your name down you&apos;ve told the universe you&apos;re done being underpaid, which, as spells go, is a VERY good start.</p>
              <p style={{ margin: "0 0 14px", color: "#fff", fontFamily: pp, fontWeight: 800 }}>Waitlist members get first pick of the {SPOTS} spots at {PRICE}.</p>
              <p style={{ margin: 0, color: "#fff", fontFamily: pp, fontWeight: 800 }}>{PRICE} founding price · a 1:1 + a group call with Betty every month · your 2027 Money Calendar · the platform</p>
            </div>
          </div>
          <WaitlistForm offer="rich-btch-rising-programme" question="What's your money goal for 2027?" tone="dark" noBirth />
        </div>
      </section>

      <OfferCards exclude="rich-btch-rising" />
    </>
  );
}
