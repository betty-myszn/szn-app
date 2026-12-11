// Sagittarius-only sections for /seasons/sagittarius, taken from Betty's free Sag workshop deck
// (Sag Workshop Deck.html, December 2026), in her words. Cards and open-up rows rather than long
// text, so the page stays scannable on a phone. The exercises and hypnosis stay in the replay.

import WorkshopClip from "@/components/WorkshopClip";

const pp = "var(--font-poppins), Poppins, sans-serif";
const CLIP = "/clips/sag-workshop/";

const ENERGY = [
  { e: "🌍", t: "the explorer", b: "You grow by going somewhere new: new cities, new ideas, new people. Too much sameness and you start to wilt." },
  { e: "🗣️", t: "the truth-teller", b: "You say the thing everyone's thinking. Honesty is your love language, and fake people make you itch." },
  { e: "🍀", t: "the lucky one", b: "Ruled by Jupiter, you tend to land on your feet. Your optimism opens up opportunities other people miss." },
  { e: "📚", t: "the teacher", b: "You're always learning something, and then you can't help sharing it. People come to you for the big picture." },
  { e: "😂", t: "the fun one", b: "Funny, warm, a little wild and the first to say \"let's GO\". Life is meant to be an adventure." },
  { e: "🦄", t: "the free spirit", b: "Freedom is non-negotiable. You'll give someone your whole heart, as long as you can still breathe." },
];

const CENTAUR = [
  { e: "🐎", t: "the wild half", b: "Your body, your desires, your gut. Wanting things is information, babe, so stop apologising for being hungry for more." },
  { e: "👑", t: "the wise half", b: "Your mind, your faith and your vision: the part of you that has always known there's more out there for you." },
  { e: "🏹", t: "the arrow", b: "AIM AT THE LIFE YOU HAVEN'T LIVED YET." },
];

const SPECTRUM = [
  { e: "🦄", t: "freedom", light: "brave enough to go and build the life she wants.", shadow: "leaving when it gets real, right when the old plan needed you to stay and feel it." },
  { e: "🗣️", t: "truth", light: "says what everyone's thinking, with heart, and sets people free with it.", shadow: "honesty without care, “I'm just being honest” as a pass to say it however it comes out." },
  { e: "📚", t: "wisdom", light: "the teacher who keeps learning and lights other people up.", shadow: "always knowing best, so sure of the answer that you stop listening." },
  { e: "🎈", t: "abundance", light: "generous, lucky and believes in big things before they're real.", shadow: "more, more, more: overspending, toxic positivity, “I'm just more evolved” and happiness always in the next destination." },
];

const LUCKY = [
  "🗺️ Walk into rooms, cities and circles that are new to them.",
  "✨ Expect good things to happen.",
  "👀 Spot the opportunity when it walks past.",
  "🎁 Stay open to it arriving in ways they never planned.",
  "🏃‍♀️ Move before they have the guarantee.",
];

const BEST_LIFE = [
  { e: "✈️", t: "keep a trip booked", b: "Your spirit needs a horizon. Even a day somewhere new resets your whole mood, so always have the next one on the calendar." },
  { e: "📚", t: "keep learning", b: "A course, a book, a teacher, a new language. Sag gets restless and bored when it stops growing, so feed that brain." },
  { e: "🗓️", t: "design in your freedom", b: "Flexible hours, your own money, room to say yes when the adventure calls. Build it into the plan on purpose." },
  { e: "🗣️", t: "tell the truth early", b: "Say what you really want at the start, so you never end up running from a life you only agreed to." },
  { e: "🙏", t: "keep a faith practice", b: "Gratitude, a morning ritual, a little prayer to Jupiter. Your luck tends to show up when you expect it to." },
  { e: "💃", t: "move your body", b: "Sag rules the hips and thighs. Dance, hike, ride, run: when your body moves, your ideas start moving too." },
];

const EDGE = [
  { e: "👂", t: "listen as much as you teach", b: "Your opposite sign, Gemini, is curious. Ask the question before you give the answer." },
  { e: "🧾", t: "love the details", b: "The big vision gets real in the small print: the budget, the dates, the follow-up email." },
  { e: "🏁", t: "finish the thing", b: "Your luck multiplies when you see one big dream all the way through." },
];

const tag: React.CSSProperties = { fontSize: 11, fontWeight: 800, letterSpacing: "0.16em", textTransform: "uppercase", marginBottom: 14 };
const h2: React.CSSProperties = { fontFamily: pp, fontSize: "clamp(30px, 5vw, 48px)", fontWeight: 800, letterSpacing: "-1px", lineHeight: 1.02, marginBottom: 16 };
const lead: React.CSSProperties = { fontSize: 17, lineHeight: 1.6, fontWeight: 600, maxWidth: 640, marginBottom: 28 };
const card: React.CSSProperties = { background: "#fff", color: "var(--dark)", border: "var(--border)", borderRadius: 18, padding: "20px 20px 18px" };
const cardTitle: React.CSSProperties = { fontFamily: pp, fontSize: 17, fontWeight: 800, margin: "6px 0 6px" };
const cardBody: React.CSSProperties = { fontSize: 15, lineHeight: 1.55, margin: 0, color: "var(--dark)" };

function Cards({ items }: { items: { e: string; t: string; b: string }[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {items.map((c) => (
        <div key={c.t} style={card}>
          <div style={{ fontSize: 26 }} aria-hidden="true">{c.e}</div>
          <div style={cardTitle}>{c.t}</div>
          <p style={cardBody}>{c.b}</p>
        </div>
      ))}
    </div>
  );
}

export default function SagSeasonGuide() {
  return (
    <>
      {/* After Scorpio */}
      <section className="px-5 md:px-8 py-16 md:py-20" style={{ background: "var(--dark)", color: "#fff", borderTop: "var(--border)" }}>
        <div className="max-w-4xl mx-auto">
          <div style={{ ...tag, color: "var(--pink)" }}>♏ → ♐ after scorpio szn</div>
          <h2 style={{ ...h2, color: "#fff" }}>you healed. <span className="pk">now live.</span></h2>
          <p style={{ ...lead, color: "#fff" }}>
            The zodiac tells a story in order, and Sagittarius comes straight after Scorpio. Scorpio takes us into the underworld: death and rebirth, shadow work, intimacy, digging up everything. Sagittarius then asks what it all meant and where you go from here.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div style={{ border: "2px solid #fff", borderRadius: 18, padding: "18px 20px" }}>
              <div style={{ fontFamily: pp, fontWeight: 800, fontSize: 16 }}>🦂 scorpio asks</div>
              <p style={{ margin: "6px 0 0", fontSize: 15, lineHeight: 1.55 }}>What happened to me? Face it, feel it, burn it to the ground.</p>
            </div>
            <div style={{ border: "2px solid var(--pink)", borderRadius: 18, padding: "18px 20px" }}>
              <div style={{ fontFamily: pp, fontWeight: 800, fontSize: 16 }}>🏹 sagittarius asks</div>
              <p style={{ margin: "6px 0 0", fontSize: 15, lineHeight: 1.55 }}>What does it mean now, and where do I go next?</p>
            </div>
          </div>
          <p style={{ fontFamily: pp, fontWeight: 800, fontSize: "clamp(20px, 3vw, 26px)", marginTop: 28, marginBottom: 6 }}>💃 you&apos;re allowed to have fun again.</p>
          <p style={{ fontSize: 16, lineHeight: 1.6, margin: 0 }}>
            Healing was never meant to become your whole personality, babe. Pleasure, desire and adventure after the hard years are growth too.
          </p>
          <WorkshopClip dark src={CLIP + "after-scorpio.mp4"} label="Betty on why Sag season means you get to have fun again" />
        </div>
      </section>

      {/* The Sag energy */}
      <section className="px-5 md:px-8 py-16 md:py-20" style={{ background: "var(--pink-light)", borderTop: "var(--border)" }}>
        <div className="max-w-5xl mx-auto">
          <div style={{ ...tag, color: "var(--dark)" }}>🏹 who you are, sagi baddie</div>
          <h2 style={{ ...h2, color: "var(--dark)" }}>the sag energy.</h2>
          <p style={{ ...lead, color: "var(--dark)" }}>Whichever placement you&apos;ve got, this is the energy it carries. Read it like a mirror, babe, and notice which ones feel like YOU.</p>
          <Cards items={ENERGY} />
          <WorkshopClip src={CLIP + "sag-energy.mp4"} label="Betty on the lucky one, the teacher, the fun one and the free spirit" />
        </div>
      </section>

      {/* The centaur */}
      <section className="px-5 md:px-8 py-16 md:py-20" style={{ background: "var(--lav)", borderTop: "var(--border)" }}>
        <div className="max-w-5xl mx-auto">
          <div style={{ ...tag, color: "var(--dark)" }}>🐎 the centaur</div>
          <h2 style={{ ...h2, color: "var(--dark)" }}>half wild. half wise.</h2>
          <p style={{ ...lead, color: "var(--dark)" }}>
            The Sag centaur is your whole manifestation method in one picture. The horse half is instinct, appetite, pleasure and real life here on earth. The human half reaches up for meaning, wisdom and spirit. The arrow aims past everything you can see right now, at a life that doesn&apos;t exist yet. You need BOTH halves to hit the target.
          </p>
          <Cards items={CENTAUR} />
          <WorkshopClip src={CLIP + "centaur.mp4"} label="Betty on the centaur: half wild, half wise" />
        </div>
      </section>

      {/* Light + shadow */}
      <section className="px-5 md:px-8 py-16 md:py-20" style={{ background: "var(--dark)", color: "#fff", borderTop: "var(--border)" }}>
        <div className="max-w-4xl mx-auto">
          <div style={{ ...tag, color: "var(--pink)" }}>🌗 the sag spectrum</div>
          <h2 style={{ ...h2, color: "#fff" }}>sag in the light, <span className="pk">sag in the shadow.</span></h2>
          <p style={{ ...lead, color: "#fff" }}>
            Jupiter makes everything bigger, the gifts and the stuff you&apos;d rather not look at. Here&apos;s your Sag at both ends, with love, babe. Tap each one and notice which shadow made you wince.
          </p>
          <div className="grid gap-3">
            {SPECTRUM.map((s) => (
              <details key={s.t} style={{ background: "#fff", color: "var(--dark)", border: "var(--border)", borderRadius: 16, padding: "16px 20px" }}>
                <summary style={{ fontFamily: pp, fontWeight: 800, fontSize: 18, cursor: "pointer" }}>{s.e} {s.t}</summary>
                <p style={{ ...cardBody, marginTop: 12 }}><strong>☀️ light:</strong> {s.light}</p>
                <p style={{ ...cardBody, marginTop: 8 }}><strong>🌑 shadow:</strong> {s.shadow}</p>
              </details>
            ))}
          </div>
          <p style={{ fontFamily: pp, fontWeight: 800, fontSize: 18, marginTop: 24, marginBottom: 0 }}>✦ grow what deserves it. what you can see, you can change.</p>
          <WorkshopClip dark src={CLIP + "light-and-shadow.mp4"} label="Betty on Sag in the light and in the shadow" />
        </div>
      </section>

      {/* Jupiter luck */}
      <section className="px-5 md:px-8 py-16 md:py-20" style={{ background: "var(--pink)", borderTop: "var(--border)" }}>
        <div className="max-w-4xl mx-auto">
          <div style={{ ...tag, color: "var(--dark)" }}>🍀 jupiter + luck</div>
          <h2 style={{ ...h2, color: "var(--dark)" }}>how to get lucky, jupiter style.</h2>
          <p style={{ ...lead, color: "var(--dark)" }}>
            Jupiter, the planet that rules Sagittarius, is known as the Greater Benefic: fortune, abundance, opportunity and expansion. Lucky baddies tend to do a few very specific things, and every one of them can be learned. 💸
          </p>
          <div style={{ ...card, padding: "22px 24px" }}>
            <div style={cardTitle}>what lucky baddies do</div>
            <ul style={{ listStyle: "none", padding: 0, margin: "8px 0 0", display: "grid", gap: 10 }}>
              {LUCKY.map((l) => <li key={l} style={{ fontSize: 16, lineHeight: 1.5 }}>{l}</li>)}
            </ul>
          </div>
          <p style={{ fontSize: 16, lineHeight: 1.6, fontWeight: 600, color: "var(--dark)", marginTop: 22, marginBottom: 0 }}>
            <strong>📈 your luck surface area:</strong> every new place, new person and new yes gives serendipity one more way to find you. More experiences and more connections mean more chances for magic, so make your surface area HUGE.
          </p>
          <WorkshopClip src={CLIP + "the-arrow-and-luck.mp4"} label="Betty on firing one arrow and where Jupiter\u2019s luck gathers" />
        </div>
      </section>

      {/* Thrive + best life */}
      <section className="px-5 md:px-8 py-16 md:py-20" style={{ background: "#fff", borderTop: "var(--border)" }}>
        <div className="max-w-5xl mx-auto">
          <div style={{ ...tag, color: "var(--dark)" }}>🔑 your sag survival guide</div>
          <h2 style={{ ...h2, color: "var(--dark)" }}>what you need to thrive.</h2>
          <div className="flex flex-wrap gap-3" style={{ marginBottom: 14 }}>
            {["🦄 FREEDOM", "🗣️ TRUTH", "🔮 MEANING", "📈 GROWTH"].map((p) => (
              <span key={p} style={{ background: "var(--dark)", color: "#fff", fontFamily: pp, fontWeight: 800, fontSize: 15, padding: "10px 18px", borderRadius: 999 }}>{p}</span>
            ))}
          </div>
          <p style={{ ...lead, color: "var(--dark)" }}>Build your big life around these four, babe.</p>

          <div style={{ fontFamily: pp, fontWeight: 800, fontSize: 22, color: "var(--dark)", margin: "8px 0 14px" }}>how to build your best life as a sag.</div>
          <Cards items={BEST_LIFE} />
          <WorkshopClip src={CLIP + "little-adventures.mp4"} label="Betty\u2019s London dice trick for little adventures" />

          <div style={{ fontFamily: pp, fontWeight: 800, fontSize: 22, color: "var(--dark)", margin: "36px 0 14px" }}>your growth edge: the gemini lessons.</div>
          <Cards items={EDGE} />
        </div>
      </section>
    </>
  );
}
