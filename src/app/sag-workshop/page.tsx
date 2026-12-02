import type { Metadata } from "next";
import Link from "next/link";
import { OfferHero, Band, WaitlistBand, HeroArt } from "@/components/Offer";

// The free Sagittarius baddies workshop: a free live online workshop on Sunday 6th of December 2026, a
// sales workshop for the coven, for anyone with a Sagittarius placement (Betty, 2 Dec: Sag shadow, what
// you need for a big life, live hypnosis). Registration runs through the waitlist (offer "sag-workshop",
// Solstral list "♐ Free Sag SZN Workshop 6 Dec"). It starts at 5:30pm Mexico City (23:30 UTC): 3:30pm
// LA, 6:30pm New York, 11:30pm UK, 10:30am Monday in Sydney.

export const metadata: Metadata = {
  title: "The Free Sag Baddies Workshop with Betty, Sunday 6th of December",
  description:
    "A free live workshop for anyone with Sagittarius placements, with Betty Andrews on Sunday 6th of December at 3:30pm LA / 6:30pm New York / 11:30pm UK: your Sag shadow, what you need to create a BIG life and a live hypnosis session to step into your bad b*tch life. Save your free spot.",
  alternates: { canonical: "/sag-workshop" },
  openGraph: {
    title: "Sag baddies, this one's for you ♐ Free workshop, Sunday 6th of December",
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
  ["♐", "Your Sag placements, decoded", "A Sag sun wants freedom in who she IS, a Sag Venus wants it in love and a Sag Mars chases it in everything she goes after. We read what your Sagittarius placement means for you specifically, so you finally get why you're built the way you are."],
  ["🖤", "Your Sagittarius shadow", "The restlessness, the bolting the second something gets too real, the big plans you abandon halfway through and the habit of saying yes to everything except the dream that actually scares you. We get honest about how your Sag shadow shows up, with love."],
  ["🍀", "What you need for a BIG life", "Sagittarius is ruled by Jupiter, the planet of luck and expansion, so you need freedom, adventure, meaning and room to grow to feel alive. We name exactly what yours needs, so you stop trying to squeeze a huge spirit into a tiny life."],
  ["🌀", "Live hypnosis to reprogram you", "Then we go under. A guided hypnosis session, live, to reprogram the subconscious beliefs that keep you playing small, so the bigger version of you becomes your normal instead of a someday fantasy."],
  ["👑", "Step into your bad b*tch life", "We finish by stepping into her: the Sag baddie living the big, free, abundant life she came here for, with your next moves clear before Sag SZN ends."],
];

// What she walks away with.
const GET = [
  ["Your Sag placements, explained", "What your Sagittarius sun, moon, rising, Venus, Mars or Mercury means for your life, in plain English."],
  ["Your shadow, named", "The exact pattern that's been keeping your big dream on hold, so you can see it coming next time."],
  ["Your big life needs", "What your chart says you need to feel free, lucky and fully alive."],
  ["A live hypnosis session", "To reprogram your subconscious for the bigger life, done together, live."],
  ["Your free birth chart", "On MY SZN, so you can see every Sag placement you have and follow along."],
  ["Your Sag baddie crew", "Live with me and a room full of Sag baddies who want BIG lives too."],
];

// She should see herself in at least three of these.
const FIT = [
  "You've got Sagittarius somewhere in your chart and you've always felt too big for the life you're in.",
  "You get bored, restless or itchy the moment life feels too small, safe or predictable.",
  "You start things with SO much fire, then lose interest before they're finished.",
  "You know you're meant for more freedom, more adventure and waaaay more abundance.",
  "You're ready to reprogram the beliefs that keep you small and walk into your bad b*tch life.",
];

const FAQS = [
  ["Is it really free?", "Totally free, babe. Save your spot with your details and your joining link comes straight to your inbox."],
  ["What time is it?", `Sunday 6th of December at ${TIMES}. Your joining link comes by email before we go live.`],
  ["Which Sag placements count?", "All of them. Sag sun, moon, rising, Venus, Mars, Mercury, a whole stellium, whatever you've got. If Sagittarius is anywhere in your big three or your personal planets, this workshop is for you."],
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
        kicker="free live workshop · sunday 6th of december"
        title="sag baddies,"
        accent="this one's for you."
        intro={
          <>
            <p style={{ margin: "0 0 12px" }}>Sag sun, Sag moon, Sag rising, Sag Venus, Sag Mars, whatever Sagittarius placement you&apos;ve got, this is the workshop made just for you, right in the middle of your season.</p>
            <p style={{ margin: 0, fontWeight: 500 }}>We&apos;re looking at your Sagittarius shadow, what you actually need to create a BIG life, then doing live hypnosis to reprogram you, so you can step into your bad b*tch life for real.</p>
            <div className="flex flex-wrap gap-3" style={{ marginTop: 20 }}>
              {["✨ 100% free", "♐ every sag placement", "🌀 live hypnosis", "💻 live online"].map((t) => (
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

      <Band tag="sound familiar" title="you were born for a big life," accent="you can feel it.">
        <p>Sagittarius energy is the biggest in the zodiac: the wanderer, the truth-teller, the one who wants to see the whole world and feel EVERYTHING, so a small, careful life was never going to fit you.</p>
        <p>Somewhere along the way you learned to shrink that fire to keep everybody comfortable, or you kept chasing the next exciting thing so you never had to sit with what you really want.</p>
        <p><strong>On Sunday we look at that shadow, find what your chart says you need and reprogram you, live, for the big life you came here for.</strong></p>
      </Band>

      <Band tone="lav" wide tag="what we get into" title="sunday is all" accent="sag baddie magic.">
        <p>Everything your Sagittarius placements mean for you, read straight from your own birth chart.</p>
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

      <Band tone="pinkLight" tag="find your sag placements" title="get your birth chart," accent="free.">
        <p>Not sure where your Sagittarius placements are? Your free birth chart shows every sign your planets sit in, so you can spot your Sag sun, moon, rising, Venus or Mars before Sunday and follow along with your own chart.</p>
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
            <p style={{ margin: 0, fontFamily: pp, fontWeight: 800, color: "#fff" }}>See you Sunday, Sag baddie. 💜</p>
          </>
        }
        question="Which Sag placements do you have, and what's the big life you're ready for?"
      />
    </>
  );
}
