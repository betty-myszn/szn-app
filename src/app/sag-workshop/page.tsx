import type { Metadata } from "next";
import Link from "next/link";
import { OfferHero, Band, WaitlistBand, HeroArt } from "@/components/Offer";
import FreeEventUpsells from "@/components/FreeEventUpsells";

// The free Sagittarius baddies workshop: a free live online workshop on Sunday 6th of December 2026, a
// sales workshop for the coven, for anyone with a Sagittarius placement (Betty, 2 Dec: Sag shadow, what
// you need for a big life, live hypnosis). Registration runs through the waitlist (offer "sag-workshop",
// Solstral list "♐ Free Sag SZN Workshop 6 Dec"). It starts at 5:30pm Mexico City (23:30 UTC): 3:30pm
// LA, 6:30pm New York, 11:30pm UK, 10:30am Monday in Sydney.

export const metadata: Metadata = {
  title: "Calling All Sagi Baddies: Free Manifestation Workshop with Betty, Sunday 6th of December",
  description:
    "A free live manifestation workshop for Sagittarius suns, moons, risings, stelliums and anyone who wants big Jupiter energy, with Betty Andrews on Sunday 6th of December at 3:30pm LA / 6:30pm New York / 11:30pm UK: bigger dreams, more money, more freedom, identity shifts and live hypnosis. Save your free spot.",
  alternates: { canonical: "/sag-workshop" },
  openGraph: {
    title: "Calling all Sagi baddies 🏹 Free manifestation workshop, Sunday 6th of December",
    description: "A free live workshop for every Sag placement, with Betty. Save your spot.",
    url: "/sag-workshop",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

const pp = "var(--font-poppins), Poppins, sans-serif";

const TIMES = "3:30pm LA · 5:30pm Mexico City · 6:30pm New York · 11:30pm UK · 10:30am Monday in Sydney";

// What we cover live. Each card does its own job, so no two read alike.
const COVER = [
  ["🏹", "Bigger dreams", "Sagittarius season is the universe handing you permission to dream waaaay bigger, so we stop limiting your future based on your past and write the vision you've been too polite to say out loud."],
  ["💸", "More money", "Sagittarius is ruled by Jupiter, the planet of abundance, so we look at how to let more money in and stop flinching every time you ask for it."],
  ["✈️", "More freedom + adventure", "The trips, the moves, the life that doesn't need anybody's permission. We get clear on the freedom you're craving and how to start building it now."],
  ["🦋", "Identity shifts", "Your next life needs a next-level you, so we work on becoming her: how she thinks, what she says yes to and what she's sooo done tolerating."],
  ["🖤", "Your Sagittarius shadow", "The restlessness, the bolting the second something gets real and the big plans you abandon halfway through. We get honest about what's been holding you back, with love."],
  ["🌀", "Live hypnosis", "Then we go under: a guided hypnosis session, live, to reprogram the beliefs that keep you playing small, so you can step into your bad b*tch life for real."],
];

// What she walks away with.
const GET = [
  ["Your big dream, out loud", "A vision for 2027 that's actually as big as you are."],
  ["Your money mindset shift", "A new relationship with receiving, starting Sunday night."],
  ["Your shadow, named", "The exact pattern that's been keeping your best life on hold."],
  ["A live hypnosis session", "To reprogram your subconscious for the bigger life, done together."],
  ["Your free birth chart", "On MY SZN, so you can see your Sag placements and your Jupiter."],
  ["Your Sagi baddie crew", "Live with me and a room full of women going into 2027 with AUDACITYYYYY."],
];

// She should see herself in at least three of these.
const FIT = [
  "You're a Sag sun, moon, rising or stellium, or you just want that big Jupiter energy in your life.",
  "You want bigger dreams, more money, more freedom and a LOT more adventure.",
  "You keep limiting what's possible for your future based on what happened in your past.",
  "You're ready to go after everything you desire instead of waiting for perfect timing.",
  "You want to walk into 2027 with AUDACITYYYYY.",
];

const FAQS = [
  ["Is it really free?", "Totally free, babe. Save your spot with your details and your joining link comes straight to your inbox."],
  ["What time is it?", `Sunday 6th of December at ${TIMES}. Your joining link comes by email before we go live.`],
  ["Will there be a replay?", "Yes, babe. Save your spot and the replay comes to your inbox after we go live, so you won't miss a thing even if you can't make it on Sunday."],
  ["Do I need Sag placements?", "Sagittarius suns, moons, risings and stelliums, this is your workshop, and anybody who wants to tap into that big Jupiter energy is sooo welcome too."],
  ["How do I know if I have Sag placements?", "Grab your free birth chart on MY SZN. It takes seconds, and it shows every sign your planets are in, so you can see your Sag placements before Sunday."],
  ["What happens in the hypnosis?", "I guide you into a deeply relaxed state and talk you through new beliefs about yourself and your life. You stay aware and in control the whole time, so just find somewhere comfy where you won't be disturbed (and please not while driving, babe)."],
  ["Why do you ask for my birth details?", "So I can show you where your Sagittarius placements sit in YOUR chart. They're stored privately and never shown anywhere public."],
  ["I don't know my birth time. Can I still come?", "YES. Tick the box when you sign up and you'll still get everything that comes from your planets and signs."],
];

const card = { border: "2px solid var(--dark)", borderRadius: 18, background: "#fff", padding: "20px 20px 22px", color: "var(--dark)" } as const;

export default function SagWorkshopPage() {
  return (
    <>
      <OfferHero
        offer="sag-workshop"
        art={<HeroArt src="/sagittarius-unicorn.webp" />}
        tone="pink"
        kicker="free manifestation workshop · sunday 6th of december"
        title="calling all sagi"
        accent="baddiesssss. 🏹"
        intro={
          <>
            <p style={{ margin: "0 0 12px" }}>Sagittarius suns, moons, risings, stelliums and anyone who wants to tap into that big Jupiter energy, this one is for YOU.</p>
            <p style={{ margin: 0, fontWeight: 500 }}>I&apos;m hosting a FREE manifestation workshop this Sunday on how to create your best f*cking life: bigger dreams, more money, more freedom, more adventure, identity shifts, shadow work and live hypnosis to reprogram you into your bad b*tch life.</p>
            <div className="flex flex-wrap gap-3" style={{ marginTop: 20 }}>
              {["✨ 100% free", "🏹 sagi baddies", "🪐 big jupiter energy", "🌀 live hypnosis", "💻 live online"].map((t) => (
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

      <Band tag="sag szn is calling" title="we're going into 2027" accent="with AUDACITYYYYY.">
        <p>Sagittarius season is an invitation to expand your vision of what&apos;s possible for you and stop putting limits on your future based on your past.</p>
        <p>You already know there&apos;s a bigger life out there with your name on it, with more money, more freedom and way more adventure in it, and Sunday is where you start going after every single thing you desire.</p>
        <p><strong>Come create your best f*cking life with me.</strong></p>
      </Band>

      <Band tone="lav" wide tag="what we get into" title="here's what" accent="we're talking.">
        <p>Big Jupiter energy, pointed straight at your life.</p>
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

      <Band tone="pinkLight" tag="find your sagi placements" title="get your birth chart," accent="free.">
        <p>Not sure where your Sagittarius placements are? Your free birth chart shows every sign your planets sit in, so you can spot your Sag sun, moon, rising, Venus or Mars before Sunday and follow along with your own chart.</p>
        <p>Pop in your birth date, time and place and your full birth chart is yours in seconds, totally free, right here on MY SZN.</p>
        <Link href="/chart" className="no-underline" style={{ display: "inline-block", marginTop: 10, background: "var(--dark)", color: "#fff", fontFamily: pp, fontSize: 15, fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase", padding: "20px 34px" }}>get my free birth chart</Link>
      </Band>

      <FreeEventUpsells />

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
            <p style={{ margin: 0, fontFamily: pp, fontWeight: 800, color: "#fff" }}>See you Sunday, Sagi baddie. 🏹</p>
          </>
        }
        question="What does your best f*cking life look like?"
      />
    </>
  );
}
