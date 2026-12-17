import type { Metadata } from "next";
import QuoteStrip from "@/components/QuoteStrip";
import { OfferHero, Band, ForYouIf, OfferCards, Cover } from "@/components/Offer";

// The Bad B*tch Report: your personalised guide to money, love, manifestation, magic and a big life,
// read from your astrology AND your Human Design. Twenty-eight chapters in six parts, your charts, a toolkit and a cheat sheet.
// The page runs as one arc: she sees herself, feels the ache, sees what's inside, then buys.

export const metadata: Metadata = {
  title: "The Bad B*tch Report, Your Personalised Astrology + Human Design Guide",
  description:
    "The Bad B*tch Report is your personalised guide to money, love, manifestation, magic and creating a big f*cking life: 28 chapters in six parts reading your astrology AND your Human Design, your patterns, soul purpose and manifestation style, plus your birth chart and bodygraph, your power dates, two 30-day challenges, a 14-piece ritual toolkit and a printable cheat sheet. $111, in your inbox within 48 hours.",
  alternates: { canonical: "/reports/bad-btch-report" },
  openGraph: {
    title: "The Bad B*tch Report 💜",
    description: "Your personalised guide to money, love, manifestation, magic and creating a big f*cking life. 28 chapters from your astrology and Human Design, in your inbox within 48 hours.",
    url: "/reports/bad-btch-report",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

const pp = "var(--font-poppins), Poppins, sans-serif";

// Stripe Payment Link. Birth details are collected on the checkout page; the webhook files the buyer
// on the Brevo "Baddie Report PAID" list and sends the 48-hour email (src/lib/email/bad-btch-report.ts).
const BUY_URL = "https://buy.stripe.com/cNibJ2dYPbI3bq28WV7kc0P";

// Twenty-eight chapters in six parts. The page shows each chapter's title and a one-line hook.
const PARTS = [
  {
    part: "part one",
    name: "who the f*ck are you",
    bg: "var(--pink)",
    chapters: [
      ["01", "Your Bad B*tch Blueprint", "Your Big Three and your Human Design, read together, so you finally get the full user manual for being YOU. 💅"],
      ["02", "The Woman You Came Here to Become", "Your soul purpose, straight from your North Node, annnd the life she's been waiting for you to walk into."],
      ["03", "Your Main Character Energy", "How you light up a room, and how to stop dimming it for anyone who can't handle the wattage."],
      ["04", "Your Secret Superpowers", "The gifts you've been treating like quirks, which turn out to be your whole entire edge. ✨"],
      ["05", "Your Human Design Operating Manual", "Your type, strategy and authority in plain English, so you stop running your life on someone else's settings."],
    ],
  },
  {
    part: "part two",
    name: "rich b*tch energy",
    bg: "var(--dark)",
    chapters: [
      ["06", "Your Millionaire Blueprint", "Exactly how your chart is built to make money, and how much of it you're allowed to want (alllll of it). 💸"],
      ["07", "What's Blocking Your Bag", "The money stories and good-girl guilt standing between you and your bag, named and dealt with."],
      ["08", "Your Dream Career & Business Blueprint", "The work you're wired for, the way you're built to do it and the business that fits YOU."],
      ["09", "Famous for Being You", "What you're meant to be known for, and how to get SEEN for it while staying sooo completely yourself."],
      ["10", "Your Rich B*tch Lifestyle", "The homes, the holidays and the everyday luxuries your chart is VERY into. Start the Pinterest board, babe. 🥂"],
    ],
  },
  {
    part: "part three",
    name: "love, sex & magnetism",
    bg: "var(--lav)",
    chapters: [
      ["11", "Your Lovergirl Blueprint", "How you love, what you need and the exact energy that makes you magnetic. 💋"],
      ["12", "Your Relationship Superpowers & Shadows", "What you bring to every relationship, plus the patterns that keep sending you back to the same type."],
      ["13", "Love on Your Terms", "Single, partnered or happily flying solo, a love life built around what YOU want for onceee."],
      ["14", "Your Sexual Superpowers", "Pleasure, desire and what really turns you on, read from your chart. Fan yourself. 🔥"],
      ["15", "Your Soulmate Friendships", "The coven you're built for, the friends who get you and the ones it's time to lovingly unfollow."],
    ],
  },
  {
    part: "part four",
    name: "meet your dark side",
    bg: "var(--dark)",
    chapters: [
      ["16", "Your Villain Origin Story", "The moment you learned to be smaller, and why she was always going to snap back. 😈"],
      ["17", "The B*tch You've Been Suppressing", "The too much, too loud, too ambitious parts of you. We're letting her out of the drafts folder."],
      ["18", "Your Self-Sabotage Patterns", "The exact move you make right before things get good, caught in writing so you can stop doing it."],
      ["19", "Your Past Life Baggage", "The old soul habits you dragged into this life. Time to check that bag, babe. 🧳"],
      ["20", "Your Death & Rebirth Era", "The endings that make room for the woman you're becoming, and how to let them happen. 🖤"],
    ],
  },
  {
    part: "part five",
    name: "your manifestation magic",
    bg: "var(--pink)",
    chapters: [
      ["21", "Your Personal Manifestation Method", "How YOUR chart and design are built to call things in, so you can stop copying some guy's 5am routine."],
      ["22", "Your Witchy Superpowers", "Your natural magic, from intuition to ritual, and how to use it on purpose. 🔮"],
      ["23", "Your Energetic Kryptonite", "The people, places and habits that drain your power, and how to guard it like your favourite handbag."],
      ["24", "Your Lucky Girl Blueprint", "Your lucky planet and where the good stuff tends to find you. Lucky girl syndrome, but make it astrology. 🍀"],
    ],
  },
  {
    part: "part six",
    name: "your next f*cking level",
    bg: "var(--lav)",
    chapters: [
      ["25", "Your Current Life Chapter", "Where you are right now, what the big planets are doing in your chart and what it's all building towards."],
      ["26", "Dates to Put in Your Diary Immediately", "Your power days for the year ahead, for the launch, the ask, the first date and the BIGGG move. 🗓️"],
      ["27", "Your Two 30-Day Challenges", "Sixty days of becoming her, week by week, built from your North Node."],
      ["28", "A Letter From Your Future Self", "She writes the final page from the life you're building. Keep tissues nearby, she gets emotional. 💌"],
    ],
  },
] as const;

// The four parts every chapter is written in (deep shadow work has its own part, Meet Your Dark Side).
const LAYERS = [
  ["01", "Your Blueprint", "what your chart says"],
  ["02", "The Deep Dive", "how it all works together in you, and why"],
  ["03", "The Mirror", "how it shows up in your real life"],
  ["04", "The Bad B*tch Expression", "who you become when you own it"],
] as const;

const TOOLKIT = [
  ["💸", "Money manifestation ritual", "Written for how YOUR chart receives, so the money knows exactly where to find you."],
  ["💋", "Love + magnetism ritual", "For calling in the love, the attention and the energy you actually want."],
  ["🪩", "Confidence + visibility ritual", "For the days you need to post the thing, send the pitch and walk in like you own the place."],
  ["🛡️", "Energetic protection", "Keep your energy yours, especially around the people who love to borrow it."],
  ["✨", "Personalised affirmations", "Pulled from your own placements, so they sound like you on your most iconic day."],
  ["🫶", "Astrotapping™ EFT scripts", "Tapping scripts written for your chart, for the money, love and worth stuff that gets stuck."],
  ["✍️", "Shadow work prompts", "The deep, juicy journaling for every pattern this report catches. Pen out, babe."],
  ["🧠", "Subconscious reprogramming", "Exercises for rewriting the old stories, one sneaky habit at a time."],
  ["💎", "Power colours, crystals + planetary days", "What to wear, what to carry and which days of the week are on YOUR side."],
  ["☀️", "Morning + evening rituals", "Two little routines built for your design, so the magic happens on a normal weekday too."],
  ["📝", "Manifestation scripting template", "Write it like it already happened, in a template made for how you manifest."],
  ["🖼️", "Vision board guide", "What actually belongs on yours, according to your chart and soul purpose."],
  ["🚩", "Energetic green + red flags", "The people, places and offers your energy says yesss to, and the ones it's begging you to skip."],
  ["🆘", "Emergency guide", "For when you're losing your sh*t. Open, breathe, follow the steps, become her againnn."],
] as const;

const CHEAT_SHEET = ["your big three", "your human design", "your superpower", "your soul purpose", "your money gifts", "your manifestation method", "your relationship needs", "your growth edge", "your lucky planet", "your power colour", "your mantra", "your next big move"] as const;

const NUMBERS = [
  ["28", "chapters"],
  ["6", "parts"],
  ["14", "rituals + tools"],
  ["2", "charts: astro + human design"],
] as const;

const FAQ = [
  ["How it's made", "Your report reads your astrology, sign AND house, alongside your Human Design, from my own writing for every placement, so two women with the same Sun sign get completely different reports. Sorry to your horoscope app. 😘"],
  ["If you don't know your birth time", "Tick \"I don't know my birth time\" on the page after you pay and we'll work with what we've got. Your signs stay accurate, and the house sections and your Human Design are where a birth time makes the biggest difference, so if you can sweet-talk it out of a birth certificate or a family member, it's sooo worth the text."],
  ["How you get it", "Your report lands in your inbox within 48 hours of buying, as a beautifully designed PDF to read in bed, print, highlight and scribble ALLLL over. You'll get a confirmation email with your birth details the second you pay, so you can check we've got them right."],
  ["What it costs", "$111, one payment, yours forever, written by hand from your exact birth chart. 💖"],
] as const;

export default function BadBtchReportPage() {
  return (
    <>
      <OfferHero
        offer="bad-btch-report"
        ctaHref={BUY_URL}
        art={<Cover kind="bad-btch-report" />}
        tone="dark"
        kicker="the bad b*tch report · your astrology + human design guide"
        title="become the main character"
        accent="of your own damn life."
        intro={
          <p>
            Babe. This is your personalised guide to money, love, manifestation, magic and creating a big f*cking life, a deep dive into your astrology AND your Human Design, your patterns, your soul purpose and the exact way YOU are built to manifest 💅 Twenty-eight chapters across six parts, your birth chart and bodygraph, your power dates, two 30-day challenges, a whole toolkit of rituals and a printable cheat sheet for your fridge, alllll written for your chart. Order today and she&apos;s in your inbox within 48 hours. 💜
          </p>
        }
      />

      <Band tag="the supporting role era is overrr" title="you've been an extra in your own movie" accent="for long enough.">
        <p>
          You&apos;re the one who hypes everyone else&apos;s launch, remembers every single birthday, keeps the group chat alive, says &quot;yesss of course!&quot; when you mean absolutely f*cking not, and keeps your dream life saved in a notes app for some magical future moment when everybody else is sorted (spoiler: they will never be sorted) 😭 Meanwhile your own storyline has been sitting in the wings for yearsss, waiting for its cue.
        </p>
        <p>
          Consider this your cue, my love. We&apos;re DONE putting everyone else first, done being grateful for scraps, done being easy to deal with, and we&apos;re starting with the most precise map you&apos;ll ever get of who you&apos;re actually here to be. Then we&apos;re making her impossible to ignore. 🪩
        </p>
      </Band>

      <section className="px-5 md:px-8" style={{ background: "var(--dark)", borderBottom: "var(--border)", paddingTop: 80, paddingBottom: 84 }}>
        <div className="max-w-4xl mx-auto">
          <div className="tag mb-5" style={{ color: "var(--pink)" }}>the bad b*tch manifesto</div>
          <h2 className="display" style={{ fontSize: "clamp(34px, 6vw, 68px)", color: "#fff", lineHeight: 0.98 }}>
            the patriarchy wants us small. <span className="pk">so we&apos;re getting HUGEEE.</span>
          </h2>
          <p style={{ color: "#fff", fontSize: 18, lineHeight: 1.7, marginTop: 26, maxWidth: 720, fontWeight: 500 }}>
            A baddie knows exactly who she is and has stopped asking permission to be her. She says what she wants out loud, she charges what she&apos;s worth (then adds tax), she takes up ALL the space she needs, and she lets everybody else have whatever opinion they like about it, because their opinion was never her business anyway. 💖
          </p>
          <ul style={{ listStyle: "none", padding: 0, margin: "34px 0 0", borderTop: "1.5px solid #fff" }}>
            {["want the thing", "make the money", "take up the space", "say the no", "go first"].map((l, i) => (
              <li key={l} style={{ fontFamily: pp, fontWeight: 900, fontSize: "clamp(26px, 5vw, 46px)", textTransform: "uppercase", lineHeight: 1, padding: "12px 0", borderBottom: "1.5px solid #fff", color: i % 2 ? "#fff" : "var(--pink)", letterSpacing: "-0.02em" }}>
                {l}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-5 md:px-8" style={{ background: "#fff", borderBottom: "var(--border)", paddingTop: 80, paddingBottom: 84 }}>
        <div className="max-w-5xl mx-auto">
          <div className="tag mb-5">what&apos;s inside</div>
          <h2 className="display" style={{ fontSize: "clamp(32px, 5.5vw, 62px)", color: "var(--dark)", lineHeight: 1 }}>
            twenty-eight chapters. <span className="pk">six parts. zero chill.</span>
          </h2>
          <p style={{ fontSize: 17, lineHeight: 1.7, marginTop: 22, maxWidth: 720, fontWeight: 500, color: "var(--dark)" }}>
            Who you are, your money, your love life, your dark side, your magic and your next level, read from your chart AND your Human Design, so the woman on these pages is YOU, and some of it is going to read you for absolute filthhh. 🔥
          </p>
          <div style={{ marginTop: 34 }}>
            <div style={{ fontFamily: pp, fontSize: 12, fontWeight: 800, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--dark)" }}>every chapter comes in four parts</div>
            <div className="grid grid-cols-2 md:grid-cols-4" style={{ marginTop: 12, border: "var(--border)", borderRadius: 18, overflow: "hidden", gap: 1.5, background: "var(--dark)" }}>
              {LAYERS.map(([n, t, d]) => (
                <div key={t} style={{ background: "var(--lav-light)", color: "var(--dark)", padding: "16px 16px 18px" }}>
                  <div style={{ fontFamily: pp, fontWeight: 900, fontSize: 22, lineHeight: 1, color: "var(--pink)" }}>{n}</div>
                  <div style={{ fontFamily: pp, fontWeight: 800, fontSize: 14.5, lineHeight: 1.2, textTransform: "uppercase", marginTop: 8 }}>{t}</div>
                  <div style={{ fontSize: 14, lineHeight: 1.45, marginTop: 4, fontWeight: 500 }}>{d}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: 20, marginTop: 28 }}>
            {PARTS.map((a) => {
              const dark = a.bg === "var(--dark)";
              const ink = dark ? "#fff" : "var(--dark)";
              return (
                <div key={a.part} style={{ background: a.bg, color: ink, border: "var(--border)", borderRadius: 18, padding: "24px 22px 14px" }}>
                  <div style={{ fontFamily: pp, fontSize: 12, fontWeight: 800, letterSpacing: "0.18em", textTransform: "uppercase" }}>{a.part}</div>
                  <div className="display" style={{ fontSize: "clamp(26px, 3.6vw, 38px)", lineHeight: 1, marginTop: 6, color: dark ? "var(--pink)" : ink }}>{a.name}</div>
                  <ol style={{ listStyle: "none", padding: 0, margin: "16px 0 0" }}>
                    {a.chapters.map(([n, t, hook]) => (
                      <li key={t} style={{ display: "grid", gridTemplateColumns: "38px 1fr", gap: 10, padding: "11px 0", borderTop: `1.5px solid ${ink}` }}>
                        <span style={{ fontFamily: pp, fontWeight: 900, fontSize: 19, lineHeight: 1.1 }}>{n}</span>
                        <span>
                          <span style={{ display: "block", fontFamily: pp, fontWeight: 800, fontSize: 15.5, lineHeight: 1.2, textTransform: "uppercase" }}>{t}</span>
                          <span style={{ display: "block", fontSize: 14.5, lineHeight: 1.5, marginTop: 3, fontWeight: 500 }}>{hook}</span>
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-5 md:px-8" style={{ background: "var(--pink-light)", borderBottom: "var(--border)", paddingTop: 80, paddingBottom: 84 }}>
        <div className="max-w-5xl mx-auto">
          <div className="tag mb-5">then you do the magic</div>
          <h2 className="display" style={{ fontSize: "clamp(32px, 5.5vw, 62px)", color: "var(--dark)", lineHeight: 1 }}>
            the bad b*tch toolkit, <span className="pk">written for your chart.</span>
          </h2>
          <p style={{ fontSize: 17, lineHeight: 1.7, marginTop: 22, maxWidth: 720, fontWeight: 500, color: "var(--dark)" }}>
            Reading about her is fun, and becoming her is the whole entire point, so the report comes with fourteen rituals, scripts and practices built from YOUR placements and your design. Homework has never been this hot. 😏
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" style={{ marginTop: 32 }}>
            {TOOLKIT.map(([e, t, b]) => (
              <div key={t} style={{ border: "var(--border)", borderRadius: 16, background: "#fff", padding: "16px 18px 17px", color: "var(--dark)" }}>
                <div style={{ fontFamily: pp, fontSize: 17, fontWeight: 800, lineHeight: 1.2, marginBottom: 5 }}>{e} {t}</div>
                <div style={{ fontSize: 14.5, lineHeight: 1.55 }}>{b}</div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 22, border: "var(--border)", borderRadius: 18, background: "var(--dark)", color: "#fff", padding: "26px 24px 26px" }}>
            <div style={{ fontFamily: pp, fontSize: 12, fontWeight: 800, letterSpacing: "0.18em", textTransform: "uppercase" }}>plus</div>
            <div className="display" style={{ fontSize: "clamp(26px, 4vw, 40px)", lineHeight: 1, marginTop: 6, color: "var(--pink)" }}>your bad b*tch cheat sheet</div>
            <p style={{ fontSize: 15.5, lineHeight: 1.6, marginTop: 12, fontWeight: 500, maxWidth: 640 }}>
              One printable page with ALLLL of you on it, for the fridge, the mirror or your phone lock screen. 📌
            </p>
            <div className="flex flex-wrap gap-2" style={{ marginTop: 16 }}>
              {CHEAT_SHEET.map((x) => (
                <span key={x} style={{ border: "1.5px solid #fff", borderRadius: 99, padding: "6px 12px", fontSize: 13, fontWeight: 700 }}>{x}</span>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4" style={{ marginTop: 32, border: "var(--border)", borderRadius: 18, overflow: "hidden", background: "#fff", gap: 1.5 }}>
            {NUMBERS.map(([n, l]) => (
              <div key={l} style={{ padding: "22px 18px", color: "#fff", background: "var(--dark)" }}>
                <div style={{ fontFamily: pp, fontWeight: 900, fontSize: 46, lineHeight: 1, color: "var(--pink)" }}>{n}</div>
                <div style={{ fontFamily: pp, fontWeight: 800, fontSize: 12.5, letterSpacing: "0.14em", textTransform: "uppercase", marginTop: 6 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 md:px-8" style={{ background: "var(--lav-light)", borderBottom: "var(--border)", paddingTop: 80, paddingBottom: 84 }}>
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-[300px_1fr] gap-10 items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/betty-founder.webp" alt="Betty Andrews" style={{ width: "100%", maxWidth: 300, aspectRatio: "4 / 5", objectFit: "cover", objectPosition: "center 20%", border: "var(--border)", borderRadius: 18 }} />
          <div style={{ color: "var(--dark)" }}>
            <div className="tag mb-5">why i made this</div>
            <h2 className="display" style={{ fontSize: "clamp(30px, 5vw, 54px)", lineHeight: 1 }}>
              hiii my love, <span className="pk">i&apos;m betty.</span>
            </h2>
            <div className="offer-copy" style={{ marginTop: 22 }}>
              <p>
                I&apos;ve spent years watching brilliant, hilarious, wildly capable women play supporting roles in their own lives (hi, I did it too, for waaaay too long), so I wrote this report as the conversation I&apos;d have with you if we sat down with your chart between us, a very large coffee and absolutely zero filter. ✨
              </p>
              <p>
                Every word in it is mine, written for every sign, every house and every Human Design type, then matched to your exact chart, so some of it will feel like a love letter and some of it will feel like your bestie finally saying the thing out loud, and you need both, babe. 💖 Read it slowly, underline everything that makes your stomach flip, and then go and DO your two 30-day challenges, because that&apos;s where your actual life starts changing.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Band tone="white" tag="this is for you if you" title="are ready to" accent="become her.">
        <ForYouIf
          items={[
            "Know you're meant for a MUCH bigger life and are sooo done waiting for anybody's permission to live it",
            "Want more money, more love, more magic and more space, in a way that feels completely, unapologetically YOU 💸",
            "Have been called too much, too loud or too ambitious, and are ready to be MOREEE of all three",
            "Want a plan with actual dates on it, power days and sixty days of challenges, so becoming her starts this month instead of \"one day\"",
          ]}
        />
      </Band>

      <QuoteStrip ids={["chloe", "georgia", "lauren"]} label="what becoming her looks like" tone="lav" />

      <Band tone="white" tag="good to know" title="the" accent="details.">
        <div style={{ display: "grid", gap: 0, marginTop: 4 }}>
          {FAQ.map(([q, a]) => (
            <div key={q} style={{ borderTop: "var(--border)", padding: "18px 0" }}>
              <div style={{ fontFamily: pp, fontWeight: 800, fontSize: 18, textTransform: "uppercase", letterSpacing: "0.02em" }}>{q}</div>
              <p style={{ marginTop: 8 }}>{a}</p>
            </div>
          ))}
        </div>
      </Band>

      <section id="buy" className="px-5 md:px-8 bg-glitter" style={{ paddingTop: 84, paddingBottom: 92 }}>
        <div className="max-w-3xl mx-auto">
          <h2 className="display" style={{ fontSize: "clamp(36px, 6vw, 72px)", color: "#fff", lineHeight: 0.98 }}>
            she&apos;s already in your chart.
            <br />
            <span className="pk">go meet her.</span>
          </h2>
          <p style={{ fontSize: 17, lineHeight: 1.75, color: "#fff", marginTop: 22, fontWeight: 500, maxWidth: 640 }}>
            Pop your birth details in straight after you pay and your Bad B*tch Report lands in your inbox within 48 hours, written for your chart and your Human Design, every single page. Your main character era starts HERE, my love. ✨
          </p>
          <div className="flex flex-wrap items-center gap-5" style={{ marginTop: 32 }}>
            <a href={BUY_URL} target="_blank" rel="noopener noreferrer" className="no-underline" style={{ background: "var(--pink)", color: "#fff", fontFamily: pp, fontSize: 15, fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase", padding: "22px 46px", display: "inline-block", border: "2px solid #fff" }}>
              get my report
            </a>
            <span style={{ fontFamily: pp, fontSize: 18, fontWeight: 800, color: "#fff" }}>$111 · in your inbox within 48 hours</span>
          </div>
        </div>
      </section>

      <OfferCards exclude="bad-btch-report" />
    </>
  );
}
