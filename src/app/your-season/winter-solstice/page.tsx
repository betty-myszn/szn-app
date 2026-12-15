"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useChart } from "@/lib/use-chart";
import { useMember } from "@/lib/use-member";
import { hasActiveAccess } from "@/lib/membership-access";
import { SOLSTICE_AT, SOLSTICE_UNLOCK_AT } from "@/lib/winter-solstice";
import { houseForLongitude } from "@/lib/interpretations";
import { MembersOnly, HoloStar } from "@/components/eleven-eleven/Shared";
import { ORD, PORTAL_HOUSES, card, sectionTitle, label, pinkBtn, blackBtn, pp } from "@/lib/eleven-eleven-hub";

// The Winter Solstice portal for the Bad B*tch Coven (Betty, 14 Dec 2026). The Sun enters 0° Capricorn at
// 20:50 UTC on Monday 21 December 2026 (12:50pm LA, 3:50pm ET, 8:50pm UK), computed with swisseph. The Full
// Moon in Cancer follows at 2°13' Cancer, 01:28 UTC on 24 Dec (8:28pm ET Wed 23 Dec), from lib/sky-bank.ts.
// Personalised per member: the house 0° Capricorn falls in, her natal Saturn (Capricorn's ruler) by house,
// the house of the Cancer full moon, and any natal point within 3° of the four cardinal points.


const CAP_LON = 270; // 0° Capricorn
const FULL_MOON_LON = 92.22; // 2°13' Cancer
const STATE_KEY = "myszn-winter-solstice-2026";

const LIGHT_HOUSE: Record<number, string> = {
  1: "The light comes back through YOU. Capricorn season asks you to build your 2027 around yourself first: your body, your look, your standards and the way you walk into a room.",
  2: "The light comes back through your money. This is your season to raise your prices, make a real money plan and build income that keeps paying you all year.",
  3: "The light comes back through your voice. Your 2027 gets built through what you write, post, teach and say out loud, so pick your message and say it every single week.",
  4: "The light comes back through your home. Capricorn season wants a foundation strong enough to hold your bigger life, so sort the space, the family stuff and your roots first.",
  5: "The light comes back through your joy. Your creativity, your love life and the thing you make for fun are what you build on in 2027, so take them seriously for once.",
  6: "The light comes back through your days. The routines, the body care and the work habits you set now become the engine of your whole 2027.",
  7: "The light comes back through your partnerships. The person, client or collaborator you commit to now shapes your 2027, so choose like the CEO you are.",
  8: "The light comes back through power and shared money. Investments, debts, intimacy and deep trust get rebuilt on stronger ground this season.",
  9: "The light comes back through your bigger vision. Study, travel, publishing or teaching is where your 2027 gets built, so book the course or plan the trip.",
  10: "The light comes back through your career. This is home turf for Capricorn, so set the big public goal and act like the boss of your own life.",
  11: "The light comes back through your people. Your community, your followers and the friends who get your dream are where your 2027 grows.",
  12: "The light comes back from the inside. Your 2027 starts with rest, dreams and private healing, so build the inner foundation before you show anyone.",
};

const SATURN_HOUSE: Record<number, string> = {
  1: "You've always been the serious one, the girl who had to grow up fast. Your 2027 power move is backing yourself without waiting for anyone's permission.",
  2: "Money may have felt slow and hard-won for you. Every steady month you stack from now on becomes real wealth, and it compounds.",
  3: "You've doubted your voice more than anyone knows. Practice and repetition turn you into the authority people quote.",
  4: "You built your own foundation from scratch. In 2027 you create the home and the family life you never had handed to you.",
  5: "Joy and creativity had to be earned for you. Make the art on a schedule, like it's your job, and it becomes your legacy.",
  6: "You're the hardest worker in any room. Systems and boundaries are what finally let you stop doing everything yourself.",
  7: "Commitment is your great teacher. Choose partners who take you as seriously as you take them.",
  8: "Trust and shared money have handed you heavy lessons. You become the woman who handles big money and big power with calm hands.",
  9: "You question every belief until it's truly yours. That earned wisdom is exactly what people will pay to learn from you.",
  10: "You were born for a big public role. Patience pays off here, because what you build now holds for decades.",
  11: "You've often felt on the edge of the group. You're here to build your OWN community, and it lasts.",
  12: "Your fears used to run the show in private. Facing them gently is what makes you unshakeable in 2027.",
};

const MOON_HOUSE: Record<number, string> = {
  1: "Feelings about who you are rise to the surface. Treat yourself the way you'd treat your best friend on a hard day.",
  2: "Money and comfort feelings peak. Notice where you spend to soothe yourself, then choose comfort that also builds you.",
  3: "A conversation with a sister, a neighbour or an old friend hits you right in the heart. Say the soft thing.",
  4: "Home and family feelings peak right before Christmas. Protect your peace and keep only the traditions that feel like you.",
  5: "Your heart opens in love and creativity. Let yourself be held, adored and a little bit silly.",
  6: "Your body asks for real care. Rest is the ritual this week, so cancel the thing that drains you.",
  7: "Your closest relationship gets emotional. What you need from your person is ready to be said, kindly and clearly.",
  8: "Old emotional ties come up to be released. Let the attachment that costs you your power go with this moon.",
  9: "A longing for somewhere else rises. Your heart is showing you where 2027 wants to take you.",
  10: "Your career and your feelings meet. Notice what you actually want to be known for, beyond what looks good.",
  11: "Your friendships hit the heart. You'll feel exactly who your real family is.",
  12: "Old tears come up to be released. Let them fall, because the lighter you walks into 2027.",
};

const HOUSE_PROMPT: Record<number, string> = {
  1: "Who am I becoming in 2027, and what does she do differently from the very first morning of the year?",
  2: "What's my real 2027 money number, and what's the first step that makes it real?",
  3: "What message do I want to be known for by the end of 2027?",
  4: "What does my home need to look like to hold the bigger me?",
  5: "What would I create in 2027 if I took my joy as seriously as my job?",
  6: "Which daily habit would change everything if I kept it for a whole year?",
  7: "What kind of partner, client or collaborator am I choosing in 2027, and what am I no longer accepting?",
  8: "What power am I taking back in 2027, and from whom or what?",
  9: "Which place, course or teacher is my bigger life calling me towards in 2027?",
  10: "What do I want to be known for by December 2027?",
  11: "Which people do I want building my 2027 with me?",
  12: "What do I need to heal in private so 2027 can happen in public?",
};

// What a natal point means when the solstice point lands on it.
const POINT_WORD: Record<string, string> = {
  Sun: "your identity and your purpose",
  Moon: "your emotional needs and your inner world",
  Mercury: "your voice and your ideas",
  Venus: "your love life and your money magnetism",
  Mars: "your drive and your ambition",
  Jupiter: "your luck and your growth",
  Saturn: "your commitments and your long game",
  Uranus: "your need for freedom and reinvention",
  Neptune: "your dreams and your intuition",
  Pluto: "your power and your transformation",
  "North Node": "your destiny path",
  Ascendant: "the way the world sees you",
  Midheaven: "your career and your reputation",
};

const WHY: [string, string, string, string][] = [
  ["🌑", "the longest night", "Monday the 21st is the shortest day and the longest night of the year in the northern hemisphere. From here the days get longer, which is why witches have celebrated this night for thousands of years as the return of the light.", "#fff"],
  ["♑︎", "the sun enters capricorn", "At 12:50pm LA (3:50pm ET, 8:50pm UK) the Sun crosses into Capricorn, the sign of money, status, legacy and building things that LAST. Capricorn season is your planning season for 2027.", "var(--lav-light)"],
  ["🌕", "a cancer full moon two days later", "On Wednesday the 23rd the moon goes full at 2° Cancer, right across from the Capricorn Sun. Cancer is the heart and Capricorn is the plan, so this week asks you to build a 2027 that feels as good as it looks.", "var(--pink-light)"],
];

const RITUAL: [string, string][] = [
  ["🌑", "Do it on Monday the 21st once it's dark. The solstice is exact at 12:50pm LA, 3:50pm ET and 8:50pm UK, and the longest night is the night of the 21st."],
  ["🖤", "Turn every light off and sit in the dark for three minutes. Feel how dark it gets right before the light comes back."],
  ["✍️", "Write down everything you're leaving in 2026, in the box below or on paper: the habits, the fears, the people-pleasing and the old money story."],
  ["🔥", "Release it. Hit release here, or burn the paper safely, or tear it up and throw it away."],
  ["🕯️", "Light one gold or white candle. This is the returning light, and it's yours."],
  ["👑", "Write your 2027 crown: the three things you're building next year, in the present tense, like they're already true."],
  ["✨", "Say the solstice words out loud three times, then sit with your candle for as long as feels good."],
];

const SPELL_ITEMS = ["a bay leaf", "a pen (gold if you have one)", "a coin", "a pinch of salt", "a small jar or envelope", "a ribbon or string"];

const SPELL: string[] = [
  "Write your biggest 2027 goal on the bay leaf, short and in the present tense, like \"I earn $100k in 2027\" or \"I launch my business\".",
  "Put the salt and the coin into your jar. The salt protects what you're building and the coin is the wealth you earn with it.",
  "Add the bay leaf, close the jar and wrap the ribbon around it three times, saying the spell words once with each wrap.",
  "Keep the jar somewhere you'll see it every day, ideally near where you work, so your goal is in front of you all year.",
  "Open it on the summer solstice, Monday the 21st of June 2027, and see how much of it has already come true.",
];

const JOURNAL: string[] = [
  "What am I leaving in 2026: which habit, which fear and which old story?",
  "What did 2026 teach me that I'm proud of learning?",
  "Where did I play small this year, and what was I scared would happen if I didn't?",
  "What's the one thing I want to have built by the 21st of December 2027?",
  "If 2027 is my most successful year so far, what did I commit to on day one?",
  "Which part of me needs patience instead of pressure?",
  "Where am I still waiting for someone's permission?",
  "What would the CEO of my life decide about my calendar, my money and my people?",
  "What does rich and rested look like for me, in detail?",
  "Who do I need to forgive before the light comes back, me included?",
];

const AFFIRMATIONS = [
  "I build a life that holds everything I'm becoming.",
  "I'm allowed to want more and to take my time getting it.",
  "My commitment is my magic.",
  "Every step I take in 2027 compounds.",
  "I'm the CEO of my life, and I run it beautifully.",
  "The light is coming back, and it's coming back for me.",
  "I rest without guilt and rise without permission.",
  "What I build in 2027 lasts.",
];

type Saved = { leaving: string; released: boolean; crown: string; spell: number[] };
const EMPTY: Saved = { leaving: "", released: false, crown: "", spell: [] };

const SIGNS = ["Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"];

/** Natal points sitting within 3° of 0° Aries, Cancer, Libra or Capricorn, the four solstice and equinox points. */
function cardinalHits(points: { name: string; longitude: number }[]) {
  return points
    .map((p) => {
      const lon = ((p.longitude % 360) + 360) % 360;
      const toPoint = Math.min(...[0, 90, 180, 270, 360].map((c) => Math.abs(lon - c)));
      return { ...p, lon, orb: toPoint };
    })
    .filter((p) => p.orb <= 3 && POINT_WORD[p.name])
    .sort((a, b) => a.orb - b.orb);
}

function fmt(lon: number) {
  const s = Math.floor(lon / 30) % 12;
  return `${Math.floor(lon % 30)}° ${SIGNS[s]}`;
}

const COMING: [string, string, string][] = [
  ["✨", "your personal solstice guide", "Where the light returns in YOUR chart, your Saturn and the Cancer full moon, written from your birth details."],
  ["🕯️", "the longest night ritual", "Leave 2026 in the dark and put your 2027 crown on, step by step, with a space to write it all down."],
  ["🪄", "the capricorn crown spell", "A spell jar for the thing you're building in 2027, sealed from the winter solstice to the summer one."],
  ["✍️", "solstice journal questions", "Ten questions to close out 2026, plus one written for the house your light returns through."],
];

// mode "soon": a member before the unlock. "join": not a member (or lapsed), so the page sells the Coven.
function Teaser({ now, mode, loggedIn }: { now: number; mode: "soon" | "join"; loggedIn: boolean }) {
  const left = Math.max(0, SOLSTICE_UNLOCK_AT - now);
  const open = left === 0;
  return (
    <>
      <main style={{ background: "#fff", color: "var(--dark)" }}>
        <div className="max-w-6xl mx-auto px-5 md:px-8" style={{ paddingTop: 26, paddingBottom: 72, display: "grid", gap: 40 }}>
          <Link href="/coven" className="no-underline" style={{ ...label, fontSize: 12 }}>← coven home</Link>
          <section className="holo-edge bg-glitter grid grid-cols-1 md:grid-cols-[1.25fr_0.75fr] items-center" style={{ position: "relative", borderRadius: 26, overflow: "hidden", color: "#fff", padding: "clamp(26px, 4.6vw, 54px)", gap: 20 }}>
            <div>
              <span className="holo-sticker" style={{ display: "inline-block", transform: "rotate(-2deg)" }}>{open ? "👑 monday 21st of december" : "🔒 opens thursday 17th of december"}</span>
              <h1 className="display" style={{ fontSize: "clamp(38px, 6.4vw, 80px)", lineHeight: 0.98, marginTop: 16, color: "#fff" }}>{open ? "THE WINTER SOLSTICE PORTAL IS OPEN. 🌑👑" : "THE WINTER SOLSTICE IS COMING, WITCHES. 🌑👑"}</h1>
              <p style={{ fontSize: 17, lineHeight: 1.55, fontWeight: 600, margin: "14px 0 0", maxWidth: 560 }}>
                Monday the 21st is the longest night of the year and the Sun crosses into Capricorn, the sign of money, legacy and building things that last. {open ? "Your solstice portal is open inside the Bad B*tch Coven" : "Your solstice portal opens on Thursday inside the Bad B*tch Coven"}, with a guide written from YOUR chart, a ritual, a spell and your journal questions to close out 2026.
              </p>
            </div>
            <div className="hd-foil" style={{ justifySelf: "center", border: "var(--border)", borderRadius: 22, padding: "22px 30px", textAlign: "center", color: "var(--dark)", transform: "rotate(3deg)", boxShadow: "6px 6px 0 #fff" }}>
              <div className="display" style={{ fontSize: "clamp(80px, 12vw, 130px)", lineHeight: 0.9 }}>{"\u2651\uFE0E"}</div>
              <div style={{ ...label, marginTop: 8 }}>0° capricorn · monday 21st</div>
            </div>
            <HoloStar size={46} style={{ bottom: 18, left: 18 }} />
          </section>
          {mode === "join" && (
            <section className="hd-foil" style={{ border: "var(--border)", borderRadius: 22, boxShadow: "6px 6px 0 var(--dark)", padding: "26px 24px", textAlign: "center" }}>
              <div className="display" style={{ fontSize: "clamp(28px, 4.4vw, 46px)", lineHeight: 1.05 }}>this portal lives inside the bad b*tch coven. 🖤</div>
              <p style={{ fontSize: 16.5, fontWeight: 700, margin: "10px auto 0", maxWidth: 560 }}>Join for $66 a month and your solstice guide is written from your chart the moment you add your birth details.</p>
              <div className="flex flex-wrap justify-center gap-3" style={{ marginTop: 18 }}>
                <Link href="/baddie-coven" className="no-underline" style={{ ...pinkBtn, fontSize: 13 }}>join the coven →</Link>
                {!loggedIn && <Link href="/login?redirect=/your-season/winter-solstice" className="no-underline" style={{ ...blackBtn, fontSize: 13 }}>i&apos;m a member, log in</Link>}
              </div>
            </section>
          )}
          {!open && <section className="szn-holo" style={{ border: "var(--border)", borderRadius: 22, boxShadow: "6px 6px 0 var(--dark)", padding: "22px 22px", textAlign: "center" }}>
            <div style={label}>🔒 your solstice portal opens in</div>
            <div className="flex justify-center gap-3 flex-wrap" style={{ marginTop: 12 }}>
              {[["days", Math.floor(left / 86400000)], ["hours", Math.floor(left / 3600000) % 24], ["mins", Math.floor(left / 60000) % 60], ["secs", Math.floor(left / 1000) % 60]].map(([k, v]) => (
                <div key={k as string} style={{ background: "#fff", border: "var(--border)", borderRadius: 14, boxShadow: "3px 3px 0 var(--dark)", padding: "10px 14px", minWidth: 72 }}>
                  <div className="display" style={{ fontSize: 40, lineHeight: 1 }}>{String(v).padStart(2, "0")}</div>
                  <div style={{ ...label, fontSize: 10, marginTop: 4 }}>{k}</div>
                </div>
              ))}
            </div>
            <p style={{ fontSize: 15, fontWeight: 700, margin: "12px 0 0" }}>thursday 17th of december · 6:03am LA · 9:03am ET · 2:03pm UK</p>
          </section>}
          <section>
            <h2 className="display" style={sectionTitle}>what&apos;s waiting <span className="pk">inside.</span></h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5" style={{ marginTop: 22 }}>
              {COMING.map(([e, t, b], i) => (
                <div key={t} className="holo-edge" style={{ ...card, padding: "22px 22px 24px", background: i % 3 === 0 ? "var(--pink-light)" : i % 3 === 1 ? "var(--lav-light)" : "#fff" }}>
                  <span style={{ background: "#fff", width: 56, height: 56, borderRadius: "50%", border: "var(--border)", display: "grid", placeItems: "center", fontSize: 26, boxShadow: "3px 3px 0 var(--dark)" }}>{e}</span>
                  <div className="display" style={{ fontSize: 26, lineHeight: 1, marginTop: 14 }}>{t}.</div>
                  <p style={{ fontSize: 15.5, lineHeight: 1.5, fontWeight: 600, margin: "10px 0 0" }}>{b}</p>
                </div>
              ))}
            </div>
            {mode === "soon" && <Link href="/my-chart" className="no-underline" style={{ ...blackBtn, marginTop: 22, fontSize: 12 }}>✨ check my birth details are in →</Link>}
          </section>
        </div>
      </main>
    </>
  );
}

export default function WinterSolstice() {
  const { member, ready } = useMember();
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  if (now === null || !ready) return null;
  if (!hasActiveAccess(member)) return <Teaser now={now} mode="join" loggedIn={!!member} />;
  if (now < SOLSTICE_UNLOCK_AT && !member?.isAdmin) return <Teaser now={now} mode="soon" loggedIn />;
  return <SolsticePortal />;
}

function SolsticePortal() {
  const { chart } = useChart();
  const [s, setS] = useState<Saved>(EMPTY);
  const [aff, setAff] = useState(0);
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STATE_KEY);
      if (raw) setS({ ...EMPTY, ...JSON.parse(raw) });
    } catch {}
  }, []);
  const save = (next: Saved) => {
    setS(next);
    try { localStorage.setItem(STATE_KEY, JSON.stringify(next)); } catch {}
  };
  const tick = (i: number) => save({ ...s, spell: s.spell.includes(i) ? s.spell.filter((x) => x !== i) : [...s.spell, i] });

  const left = now === null ? null : Math.max(0, SOLSTICE_AT - now);
  const cusps = chart?.houses?.length === 12 ? chart.houses.map((h) => h.longitude) : null;
  const lightHouse = cusps ? houseForLongitude(CAP_LON, cusps) : null;
  const moonHouse = cusps ? houseForLongitude(FULL_MOON_LON, cusps) : null;
  const saturn = chart?.planets?.find((p) => p.name === "Saturn") ?? null;
  const saturnHouse = saturn && cusps ? saturn.house : null;
  const sunSign = chart?.planets?.find((p) => p.name === "Sun")?.sign ?? null;
  const hits = chart
    ? cardinalHits([
        ...chart.planets.map((p) => ({ name: p.name, longitude: p.longitude })),
        ...(cusps ? [{ name: "Ascendant", longitude: chart.ascendant }, { name: "Midheaven", longitude: chart.midheaven }] : []),
      ])
    : [];

  const YOURS: { glyph: string; name: string; where: string; house: number | null; line: string | null; bg: string }[] = [
    { glyph: "☀️", name: "where your light returns", where: "0° capricorn · from the 21st", house: lightHouse, line: lightHouse ? LIGHT_HOUSE[lightHouse] : null, bg: "var(--pink-light)" },
    { glyph: "♄︎", name: "your saturn", where: `capricorn's ruler${saturn ? ` · ${saturn.sign.toLowerCase()}` : ""}`, house: saturnHouse, line: saturnHouse ? SATURN_HOUSE[saturnHouse] : null, bg: "var(--lav-light)" },
    { glyph: "🌕", name: "the cancer full moon", where: "2° cancer · wednesday the 23rd", house: moonHouse, line: moonHouse ? MOON_HOUSE[moonHouse] : null, bg: "#fff" },
  ];

  return (
    <MembersOnly>
      <main style={{ background: "#fff", color: "var(--dark)" }}>
        <div className="max-w-6xl mx-auto px-5 md:px-8" style={{ paddingTop: 26, paddingBottom: 72, display: "grid", gap: 48 }}>
          <Link href="/coven" className="no-underline" style={{ ...label, fontSize: 12 }}>← coven home</Link>

          {/* Hero */}
          <section className="holo-edge bg-glitter grid grid-cols-1 md:grid-cols-[1.25fr_0.75fr] items-center" style={{ position: "relative", borderRadius: 26, overflow: "hidden", color: "#fff", padding: "clamp(26px, 4.6vw, 54px)", gap: 20 }}>
            <div>
              <span className="holo-sticker" style={{ display: "inline-block", transform: "rotate(-2deg)" }}>👑 monday 21st of december</span>
              <h1 className="display" style={{ fontSize: "clamp(38px, 6.4vw, 80px)", lineHeight: 0.98, marginTop: 16, color: "#fff" }}>THE WINTER SOLSTICE, WITCHES! 🌑👑</h1>
              <p style={{ fontSize: 17, lineHeight: 1.55, fontWeight: 600, margin: "14px 0 0", maxWidth: 560 }}>
                The longest night of the year, the moment the light starts coming back and the Sun crosses into Capricorn, the sign of money, legacy and building things that last. This is your solstice home: what it means in YOUR chart, the longest night ritual, the Capricorn crown spell and your journal questions to close out 2026 and call in your BIGGEST year yet.
              </p>
              <a href="#ritual" className="no-underline" style={{ ...pinkBtn, marginTop: 22, border: "2px solid #fff" }}>🕯️ do the ritual →</a>
            </div>
            <div className="hd-foil" style={{ justifySelf: "center", border: "var(--border)", borderRadius: 22, padding: "22px 30px", textAlign: "center", color: "var(--dark)", transform: "rotate(3deg)", boxShadow: "6px 6px 0 #fff" }}>
              <div className="display" style={{ fontSize: "clamp(80px, 12vw, 130px)", lineHeight: 0.9 }}>{"♑︎"}</div>
              <div style={{ ...label, marginTop: 8 }}>0° capricorn · 12:50pm LA</div>
            </div>
            <HoloStar size={46} style={{ bottom: 18, left: 18 }} />
          </section>

          {/* Countdown */}
          {left !== null && (
            <section className="szn-holo" style={{ border: "var(--border)", borderRadius: 22, boxShadow: "6px 6px 0 var(--dark)", padding: "22px 22px", textAlign: "center" }}>
              {left > 0 ? (
                <>
                  <div style={label}>👑 the solstice is exact in</div>
                  <div className="flex justify-center gap-3 flex-wrap" style={{ marginTop: 12 }}>
                    {[["days", Math.floor(left / 86400000)], ["hours", Math.floor(left / 3600000) % 24], ["mins", Math.floor(left / 60000) % 60], ["secs", Math.floor(left / 1000) % 60]].map(([k, v]) => (
                      <div key={k as string} style={{ background: "#fff", border: "var(--border)", borderRadius: 14, boxShadow: "3px 3px 0 var(--dark)", padding: "10px 14px", minWidth: 72 }}>
                        <div className="display" style={{ fontSize: 40, lineHeight: 1 }}>{String(v).padStart(2, "0")}</div>
                        <div style={{ ...label, fontSize: 10, marginTop: 4 }}>{k}</div>
                      </div>
                    ))}
                  </div>
                  <p style={{ fontSize: 15, fontWeight: 700, margin: "12px 0 0" }}>12:50pm LA · 3:50pm ET · 8:50pm UK · monday 21st of december 🕯️</p>
                </>
              ) : (
                <>
                  <div className="display" style={{ fontSize: "clamp(32px, 5vw, 52px)", lineHeight: 1 }}>the light is coming back, baddie. ☀️</div>
                  <p style={{ fontSize: 15.5, fontWeight: 700, margin: "10px 0 0" }}>Solstice energy carries through the Cancer full moon on the 23rd, so the ritual and the spell still work all week.</p>
                </>
              )}
            </section>
          )}

          {/* Why */}
          <section>
            <span className="holo-sticker" style={{ display: "inline-block", transform: "rotate(-2deg)" }}>♑ the astrology, explained</span>
            <h2 className="display" style={{ ...sectionTitle, marginTop: 14 }}>why the solstice <span className="pk">is your new year.</span></h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5" style={{ marginTop: 22 }}>
              {WHY.map(([g, t, b, bg]) => (
                <div key={t} className="holo-edge" style={{ ...card, padding: "22px 22px 24px", background: bg }}>
                  <span style={{ background: "#fff", width: 56, height: 56, borderRadius: "50%", border: "var(--border)", display: "grid", placeItems: "center", fontSize: 26, boxShadow: "3px 3px 0 var(--dark)" }}>{g}</span>
                  <div className="display" style={{ fontSize: 28, lineHeight: 1, marginTop: 14 }}>{t}.</div>
                  <p style={{ fontSize: 15.5, lineHeight: 1.55, fontWeight: 600, margin: "10px 0 0" }}>{b}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Your solstice guide */}
          <section>
            <span className="holo-sticker" style={{ display: "inline-block", transform: "rotate(-2deg)" }}>✨ your personal solstice guide</span>
            <h2 className="display" style={{ ...sectionTitle, marginTop: 14 }}>the solstice, <span className="pk">in YOUR chart.</span></h2>
            {sunSign === "Capricorn" && (
              <p className="display" style={{ fontSize: "clamp(22px, 3vw, 30px)", lineHeight: 1.12, marginTop: 12 }}>and happy birthday season, capricorn baddie. this one&apos;s extra yours. 🎂</p>
            )}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5" style={{ marginTop: 22 }}>
              {YOURS.map((p) => (
                <div key={p.name} className="holo-edge" style={{ ...card, padding: "24px 22px 26px", background: p.bg }}>
                  <div className="flex items-center gap-3">
                    <span style={{ background: "#fff", width: 60, height: 60, borderRadius: "50%", border: "var(--border)", display: "grid", placeItems: "center", fontSize: 30, boxShadow: "3px 3px 0 var(--dark)", flexShrink: 0 }}>{p.glyph}</span>
                    <div>
                      <div className="display" style={{ fontSize: 26, lineHeight: 1 }}>{p.name}.</div>
                      <div style={{ ...label, fontSize: 11, marginTop: 4 }}>{p.where}</div>
                    </div>
                  </div>
                  {p.house && p.line ? (
                    <div style={{ marginTop: 16, background: "#fff", border: "var(--border)", borderRadius: 14, padding: "14px 16px" }}>
                      <div style={label}>✨ your {ORD[p.house]} house · {PORTAL_HOUSES[p.house][0]}</div>
                      <p style={{ fontSize: 16, lineHeight: 1.5, fontWeight: 700, margin: "6px 0 0" }}>{p.line}</p>
                    </div>
                  ) : (
                    <Link href="/my-chart" className="no-underline" style={{ ...blackBtn, marginTop: 16, fontSize: 12 }}>add my birth details →</Link>
                  )}
                </div>
              ))}
            </div>

            {hits.length > 0 && (
              <div className="hd-foil" style={{ marginTop: 22, border: "var(--border)", borderRadius: 20, boxShadow: "6px 6px 0 var(--dark)", padding: "22px 22px", color: "var(--dark)" }}>
                <div style={{ ...label, fontSize: 11 }}>⚡ the solstice is switching on</div>
                <div style={{ display: "grid", gap: 10, marginTop: 10 }}>
                  {hits.map((h) => (
                    <p key={h.name} style={{ fontSize: 16.5, lineHeight: 1.45, fontWeight: 700, margin: 0 }}>
                      Your {h.name} at {fmt(h.lon)} sits right on one of the four turning points of the year, so it&apos;s a fresh start for {POINT_WORD[h.name]} going into 2027.
                    </p>
                  ))}
                </div>
              </div>
            )}
          </section>

          {/* Ritual */}
          <section id="ritual" style={{ scrollMarginTop: 90, display: "grid", gap: 20 }}>
            <div>
              <span className="holo-sticker" style={{ display: "inline-block", transform: "rotate(-2deg)" }}>🕯️ the longest night ritual</span>
              <h2 className="display" style={{ ...sectionTitle, marginTop: 14 }}>leave 2026 in the dark. <span className="pk">walk into the light.</span></h2>
            </div>
            <div style={{ ...card, border: "var(--border)", padding: "22px 22px" }}>
              <ol style={{ paddingLeft: 0, listStyle: "none", display: "grid", gap: 12, margin: 0 }}>
                {RITUAL.map(([e, t], i) => (
                  <li key={t} className="flex gap-3 items-start" style={{ fontSize: 16, fontWeight: 600, lineHeight: 1.45 }}>
                    <span style={{ background: "var(--pink)", color: "#fff", minWidth: 30, height: 30, borderRadius: "50%", border: "var(--border)", display: "grid", placeItems: "center", fontFamily: pp, fontSize: 13, fontWeight: 800 }}>{i + 1}</span>
                    <span>{e} {t}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="holo-edge" style={{ ...card, padding: "22px 22px", background: "var(--lav-light)" }}>
                <div style={label}>🖤 what i&apos;m leaving in 2026</div>
                {s.released ? (
                  <div style={{ marginTop: 12, background: "var(--dark)", color: "#fff", borderRadius: 14, padding: "26px 18px", textAlign: "center" }}>
                    <div className="display" style={{ fontSize: 34, lineHeight: 1, color: "#fff" }}>left in 2026. 🔥</div>
                    <p style={{ fontSize: 15, fontWeight: 700, margin: "8px 0 0" }}>None of it comes with you into the light.</p>
                    <button onClick={() => save({ ...s, released: false, leaving: "" })} style={{ ...pinkBtn, marginTop: 14, fontSize: 12, border: "2px solid #fff" }}>release more</button>
                  </div>
                ) : (
                  <>
                    <textarea value={s.leaving} onChange={(e) => save({ ...s, leaving: e.target.value })} placeholder="I'm leaving behind..." rows={7} style={{ width: "100%", marginTop: 12, border: "var(--border)", borderRadius: 14, padding: "12px 14px", fontSize: 16, fontFamily: "inherit", background: "#fff", resize: "vertical" }} />
                    <button onClick={() => save({ ...s, released: true, leaving: "" })} disabled={!s.leaving.trim()} style={{ ...blackBtn, marginTop: 12, fontSize: 12, cursor: s.leaving.trim() ? "pointer" : "default", opacity: s.leaving.trim() ? 1 : 0.5 }}>🔥 release it</button>
                  </>
                )}
              </div>
              <div className="holo-edge" style={{ ...card, padding: "22px 22px", background: "var(--pink-light)" }}>
                <div style={label}>👑 my 2027 crown</div>
                <textarea value={s.crown} onChange={(e) => save({ ...s, crown: e.target.value })} placeholder={"In 2027 I...\nIn 2027 I...\nIn 2027 I..."} rows={7} style={{ width: "100%", marginTop: 12, border: "var(--border)", borderRadius: 14, padding: "12px 14px", fontSize: 16, fontFamily: "inherit", background: "#fff", resize: "vertical" }} />
                <p style={{ fontSize: 14.5, fontWeight: 700, margin: "10px 0 0" }}>This one stays. It saves here, so come back and read it on New Year&apos;s Day. ☀️</p>
              </div>
            </div>
            <div style={{ background: "var(--pink)", border: "var(--border)", borderRadius: 16, padding: "18px 18px", color: "var(--dark)" }}>
              <div style={{ ...label, fontSize: 11 }}>✨ the solstice words · say them three times</div>
              <p style={{ fontFamily: pp, fontSize: 17, fontWeight: 800, lineHeight: 1.45, margin: "8px 0 0" }}>
                Longest night, I leave 2026 in your dark. Returning light, I walk with you into 2027. I&apos;m ready to build, ready to receive and ready to be seen. So it is, so it is, so it is. 👑
              </p>
            </div>
          </section>

          {/* Spell */}
          <section className="holo-edge bg-glitter" style={{ position: "relative", borderRadius: 26, padding: "clamp(24px, 3.6vw, 40px)", color: "#fff" }}>
            <span className="holo-sticker" style={{ display: "inline-block", transform: "rotate(-2deg)" }}>🪄 the solstice spell</span>
            <h2 className="display" style={{ ...sectionTitle, color: "#fff", marginTop: 14 }}>the capricorn crown spell.</h2>
            <p style={{ fontSize: 16.5, fontWeight: 600, marginTop: 10, maxWidth: 720 }}>A spell jar for the thing you&apos;re building in 2027. Capricorn rewards commitment, so this one stays sealed for six months, from the winter solstice to the summer one.</p>
            <div className="grid grid-cols-1 md:grid-cols-[0.8fr_1.2fr] gap-5" style={{ marginTop: 20 }}>
              <div className="hd-foil" style={{ border: "var(--border)", borderRadius: 20, padding: "20px 20px", color: "var(--dark)" }}>
                <div style={{ ...label, fontSize: 11 }}>🧺 you&apos;ll need</div>
                <div style={{ display: "grid", gap: 8, marginTop: 10 }}>
                  {SPELL_ITEMS.map((item, i) => (
                    <button key={item} onClick={() => tick(i)} className="flex items-center gap-3" style={{ background: "#fff", border: "var(--border)", borderRadius: 12, padding: "10px 12px", textAlign: "left", cursor: "pointer", fontSize: 15.5, fontWeight: 700, color: "var(--dark)" }}>
                      <span style={{ width: 22, height: 22, borderRadius: 6, border: "var(--border)", display: "grid", placeItems: "center", background: s.spell.includes(i) ? "var(--pink)" : "#fff", fontSize: 13 }}>{s.spell.includes(i) ? "✓" : ""}</span>
                      {item}
                    </button>
                  ))}
                </div>
              </div>
              <div style={{ background: "#fff", color: "var(--dark)", border: "var(--border)", borderRadius: 20, padding: "20px 20px" }}>
                <div style={{ ...label, fontSize: 11 }}>🪄 the spell</div>
                <ol style={{ paddingLeft: 0, listStyle: "none", display: "grid", gap: 12, margin: "12px 0 0" }}>
                  {SPELL.map((t, i) => (
                    <li key={t} className="flex gap-3 items-start" style={{ fontSize: 16, fontWeight: 600, lineHeight: 1.45 }}>
                      <span style={{ background: "var(--lav)", minWidth: 30, height: 30, borderRadius: "50%", border: "var(--border)", display: "grid", placeItems: "center", fontFamily: pp, fontSize: 13, fontWeight: 800 }}>{i + 1}</span>
                      <span>{t}</span>
                    </li>
                  ))}
                </ol>
                <div style={{ marginTop: 16, background: "var(--pink)", border: "var(--border)", borderRadius: 14, padding: "14px 16px" }}>
                  <div style={{ ...label, fontSize: 11 }}>✨ the spell words</div>
                  <p style={{ fontFamily: pp, fontSize: 16.5, fontWeight: 800, lineHeight: 1.45, margin: "6px 0 0" }}>
                    By the longest night and the returning light, I build my 2027 with steady hands and an open heart. What I commit to, I keep. What I build, holds. So it is, so it is, so it is.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Journal questions */}
          <section>
            <span className="holo-sticker" style={{ display: "inline-block", transform: "rotate(-2deg)" }}>✍️ grab your journal</span>
            <h2 className="display" style={{ ...sectionTitle, marginTop: 14 }}>solstice <span className="pk">journal questions.</span></h2>
            <p style={{ fontSize: 16, fontWeight: 600, marginTop: 10, maxWidth: 700 }}>Write by candlelight if you can. Answer the ones that make your stomach flip first, because those are the ones you need.</p>
            {lightHouse && (
              <div className="hd-foil" style={{ marginTop: 22, border: "var(--border)", borderRadius: 20, boxShadow: "6px 6px 0 var(--dark)", padding: "22px 22px", color: "var(--dark)" }}>
                <div style={{ ...label, fontSize: 11 }}>✨ your question · the light returns through your {ORD[lightHouse]} house</div>
                <p className="display" style={{ fontSize: "clamp(22px, 3vw, 32px)", lineHeight: 1.12, margin: "10px 0 0" }}>{HOUSE_PROMPT[lightHouse]}</p>
              </div>
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4" style={{ marginTop: 18 }}>
              {JOURNAL.map((p, i) => (
                <div key={p} style={{ ...card, border: "var(--border)", padding: "18px 18px", background: i % 3 === 0 ? "var(--lav-light)" : i % 3 === 1 ? "var(--pink-light)" : "#fff" }}>
                  <div style={{ ...label, fontSize: 10 }}>question {i + 1}</div>
                  <p style={{ fontSize: 17, lineHeight: 1.45, fontWeight: 700, margin: "8px 0 0" }}>{p}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Affirmations */}
          <section className="holo-edge" style={{ borderRadius: 26, padding: "clamp(24px, 3.6vw, 40px)", background: "var(--lav-light)" }}>
            <span className="holo-sticker" style={{ display: "inline-block", transform: "rotate(-2deg)" }}>💬 say it out loud</span>
            <h2 className="display" style={{ ...sectionTitle, marginTop: 14 }}>solstice <span className="pk">affirmations.</span></h2>
            <div className="hd-foil" style={{ marginTop: 20, border: "var(--border)", borderRadius: 20, boxShadow: "6px 6px 0 var(--dark)", padding: "28px 24px", color: "var(--dark)", textAlign: "center" }}>
              <div style={{ ...label, fontSize: 11 }}>affirmation {aff + 1} of {AFFIRMATIONS.length}</div>
              <p className="display" style={{ fontSize: "clamp(26px, 4vw, 44px)", lineHeight: 1.08, margin: "10px 0 0" }}>&ldquo;{AFFIRMATIONS[aff]}&rdquo;</p>
              <button onClick={() => setAff((a) => (a + 1) % AFFIRMATIONS.length)} style={{ ...blackBtn, marginTop: 20, fontSize: 12 }}>✨ next affirmation →</button>
            </div>
          </section>

          <section className="holo-edge bg-glitter flex flex-wrap items-center justify-between gap-5" style={{ borderRadius: 26, padding: "clamp(24px, 3.6vw, 38px)", color: "#fff" }}>
            <div className="display" style={{ fontSize: "clamp(26px, 3.4vw, 40px)", lineHeight: 1.05, color: "#fff", maxWidth: 620 }}>happy solstice, witches. leave 2026 in the dark, put your crown on and walk into the light. 👑</div>
            <Link href="/community/room/general" className="no-underline" style={{ ...pinkBtn, border: "2px solid #fff" }}>share your crown in the chat →</Link>
          </section>
        </div>
      </main>
    </MembersOnly>
  );
}
