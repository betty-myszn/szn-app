// Sign pages (13 Dec 2026): one page per sign for everyone with that sign anywhere in her chart, fed
// by a sign Instagram. /leo is the first. To add another sign: write a SignPageData below, add it to
// SIGN_PAGES and copy app/leo/page.tsx (plus its opengraph-image.tsx) to app/<sign>/.
//
// Every date here was worked out with Swiss Ephemeris in US Eastern time (13 Dec 2026). Prices are
// the live ones on /reports, /baddie-sessions, /chiron-clinic and /baddie-coven on that day.
// Voice rules: no em dashes, no rhetorical questions, no sentences starting with "And", b*tch always
// censored, never "quietly", "cosmic", "door" or "sky" shorthand.

export interface SignPlacement {
  emoji: string;
  name: string;
  line: string;
  body: string;
  best: string;
  watch: string;
}

export interface SignDate {
  date: string;
  emoji: string;
  title: string;
  body: string;
  big?: boolean;
}

export interface SignTheme {
  emoji: string;
  title: string;
  line: string;
  body: string[];
  offer: { label: string; href: string; external?: boolean };
}

export interface SignOffer {
  emoji: string;
  name: string;
  price: string;
  body: string;
  href: string;
  external?: boolean;
  cta: string;
  bg: string;
}

export interface SignPageData {
  slug: string;
  name: string;
  glyph: string;
  hero: { kicker: string; title: string; pink: string; body: string };
  heroDates: { emoji: string; name: string; when: string }[];
  placements: SignPlacement[];
  dates: SignDate[];
  feature: { kicker: string; title: string; pink: string; body: string[]; facts: { k: string; v: string }[] };
  themes: SignTheme[];
  offers: SignOffer[];
  famous: { name: string; born: string }[];
  affirmation: string;
  list: { title: string; body: string };
}

const BBR_BUY_URL = "https://buy.stripe.com/cNibJ2dYPbI3bq28WV7kc0P";

export const LEO: SignPageData = {
  slug: "leo",
  name: "Leo",
  glyph: "♌",
  hero: {
    kicker: "♌ 👑 for every leo placement",
    title: "hiii leo",
    pink: "baddie.",
    body: "Leo Sun, Leo Moon, Leo rising or Leo Venus, this is YOUR page, babeeee. You were built to be seen, adored and very well paid for it, and 2027 is handing you one of the biggest Leo years you'll ever get, so this is where you find out what it means for you and exactly what to do with it.",
  },
  heroDates: [
    { emoji: "🍀", name: "Jupiter in Leo", when: "until the 26th of July 2027" },
    { emoji: "🔥", name: "Mars back in Leo", when: "21st of February to 14th of May" },
    { emoji: "🌑", name: "Total solar eclipse in Leo", when: "2nd of August 2027" },
  ],
  placements: [
    {
      emoji: "☀️",
      name: "Leo Sun",
      line: "the main character, obviously.",
      body: "Your Sun is the whole point of you, and yours is in the sign the Sun rules, so you feel most like yourself when you're creating something, leading something or being looked at while you do it. You came here to shine on purpose, and life goes flat FAST when you dim it for anybody.",
      best: "Generous, loyal, hilarious, brave, the friend who makes everyone feel like a celebrity.",
      watch: "Needing the applause before you'll let yourself believe it was good.",
    },
    {
      emoji: "🌙",
      name: "Leo Moon",
      line: "you need to feel adored to feel safe.",
      body: "Your Moon is what you need to feel okay, and a Leo Moon needs warmth, attention and a little drama in the best way. You feel safest when you're appreciated out loud, and you love people the way you want to be loved: big, loyal and with a LOT of compliments.",
      best: "Your warmth fills a room and people come back to you for it, over and over.",
      watch: "Going cold and proud when you feel ignored, then telling everyone you're fine.",
    },
    {
      emoji: "🌅",
      name: "Leo rising",
      line: "people clock you the second you walk in.",
      body: "Your rising sign is how the world meets you, and with Leo rising you walk in like the party started when you got there, even on the days you don't feel it. The hair, the laugh, the presence: people remember you, so the work is learning to enjoy being noticed.",
      best: "Natural star quality. Cameras, stages and first impressions all love you.",
      watch: "Wearing the confident face so well that nobody checks whether you're okay.",
    },
    {
      emoji: "💖",
      name: "Leo Venus",
      line: "romance, glamour and being chosen loudly.",
      body: "Venus is your taste, your love style and how you attract money, and in Leo she wants grand gestures, glamour and a partner who's proud to be seen with you. You're drawn to beautiful things that make a statement, and you get paid best when your creativity and personality are the product.",
      best: "Magnetic, romantic, generous, with taste that turns heads.",
      watch: "Settling for someone who won't show up for you in public.",
    },
  ],
  dates: [
    { date: "22nd of January", emoji: "🌕", title: "Full Moon in Leo", body: "At 2°41' Leo, the big reveal of the year so far. Whatever you've been building in private wants to be seen, so post it, launch it or say it out loud." },
    { date: "6th of February", emoji: "🌑", title: "Annular solar eclipse in Aquarius", body: "At 17°37' Aquarius, right across from Leo, so it lands on your relationships and the people you partner with. Expect a fresh start with someone, or a big rethink of who gets front-row seats in your life." },
    { date: "21st of February", emoji: "🔥", title: "Mars moves back into Leo", body: "Mars is retrograde and backs into Leo until the 14th of May, turning direct at 20°55' Leo on the 1st of April. Unfinished creative projects and old fires come back for round two, this time with better aim." },
    { date: "12th of April", emoji: "🍀", title: "Jupiter goes direct in Leo", body: "After four months retrograde, Jupiter turns forward at 17° Leo. Growth that's been happening on the inside starts to show on the outside, so this is a strong window to ask for more money, more visibility and the bigger stage." },
    { date: "22nd of July", emoji: "👑", title: "Leo season begins", body: "The Sun moves into Leo in the evening, Eastern time. Your birthday month, your solar return and the start of your personal new year all at once, babe." },
    { date: "26th of July", emoji: "🍀", title: "Jupiter leaves Leo", body: "The end of a twelve-year cycle. What Jupiter grew for you in Leo since the summer of 2026 is yours to keep, so take stock of how much bigger your life got." },
    { date: "27th of July", emoji: "💖", title: "Venus moves into Leo", body: "Until the 20th of August. Romance, glamour and getting paid for your talent all turn up the volume, just in time for the eclipse." },
    { date: "2nd of August", emoji: "🌑", title: "Total solar eclipse in Leo", body: "At 9°55' Leo. The biggest Leo moment of the year, with more on it just below.", big: true },
    { date: "17th of August", emoji: "🌕", title: "Lunar eclipse in Aquarius", body: "At 24° Aquarius, across from late Leo. The closing chapter of the eclipse story, and a good time to finish what the solar eclipse started." },
  ],
  feature: {
    kicker: "🌑 2nd of august 2027",
    title: "the leo",
    pink: "eclipse.",
    body: [
      "On the 2nd of August 2027 the New Moon in Leo is a total solar eclipse, right in the middle of Leo season. On the ground it crosses southern Spain, North Africa and Egypt, with more than six minutes of totality near Luxor, one of the longest total eclipses of the century.",
      "An eclipse is a New Moon sitting on the Moon's nodes, which is why it hits harder than a normal one: things start fast, and they tend to stick. For Leos, this one is about who you're becoming in public, the work and the love you want to be known for, and the version of you that's done waiting for permission.",
      "You feel it most if you have a planet or your rising sign between about 5° and 15° Leo, or 5° to 15° of Taurus, Scorpio or Aquarius. Your free chart shows you in about a minute.",
    ],
    facts: [
      { k: "when", v: "Monday 2nd of August 2027, 6:06am Eastern" },
      { k: "where", v: "9°55' Leo" },
      { k: "type", v: "total solar eclipse" },
      { k: "feel it most", v: "placements around 5° to 15° Leo" },
    ],
  },
  themes: [
    {
      emoji: "💸",
      title: "leo money",
      line: "you get paid for being you.",
      body: [
        "Leo money is personality money. You earn best when people can see your face, hear your voice and buy into YOU, which is why hiding behind a logo or someone else's brand tends to cap your income.",
        "Your money block is usually needing everyone to approve of the price before you'll charge it. Your chart says set the price for the woman you're becoming, then let the right people be impressed by it.",
      ],
      offer: { label: "read your money in your chart · $111", href: "/reports/rich-btch-rising" },
    },
    {
      emoji: "💘",
      title: "leo love",
      line: "loved out loud, or not at all.",
      body: [
        "Leos love big, loyal and generous, and you need someone who's proud of you in public, remembers the details and doesn't flinch when you take up space.",
        "The lesson is letting yourself be adored without performing for it. The right person loves the version of you that's tired, unglamorous and still the most fun in the room.",
      ],
      offer: { label: "your desire + magnetism chapter · $111", href: "/reports/bad-btch-report" },
    },
    {
      emoji: "👗",
      title: "leo style",
      line: "the outfit walks in before you do.",
      body: [
        "Leo style is drama with a point: big hair, one statement piece, colour that photographs well and anything that makes you stand up straighter.",
        "Your Venus, rising and Moon decide what KIND of Leo glamour is yours, so two Leos can look completely different and both be iconic.",
      ],
      offer: { label: "get your style report · $111", href: "/reports#style-report" },
    },
  ],
  offers: [
    {
      emoji: "👑",
      name: "Your Leo Baddie Session",
      price: "$333 · 90 minutes, 1:1 with Betty",
      body: "I read your Sun, where Leo sits in your chart and your Human Design, then we go after whatever's stopping you taking up the room you were made for. You leave with a plan to be visible, adored and very well paid for it.",
      href: "/baddie-sessions/leo",
      cta: "book your leo session",
      bg: "var(--dark)",
    },
    {
      emoji: "💜",
      name: "The Bad B*tch Report",
      price: "$111 · in your inbox within 48 hours",
      body: "Nine chapters on who you are when nobody's shrinking you, written for the sign AND house of all fifteen of your placements, so your Leo reads like YOU and nobody else.",
      href: BBR_BUY_URL,
      external: true,
      cta: "get my report",
      bg: "var(--pink)",
    },
    {
      emoji: "💸",
      name: "Rich B*tch Rising",
      price: "$111 · in your inbox within 48 hours",
      body: "Your second, tenth and eighth houses, your Venus and your Jupiter read together, so you can see exactly how you're built to get PAID.",
      href: "/reports/rich-btch-rising",
      cta: "see the money report",
      bg: "var(--lav)",
    },
    {
      emoji: "👗",
      name: "The Baddie Style Report",
      price: "$111",
      body: "Your colours, shapes and key outfits from your Venus, rising and Moon, then I go shopping for her, so you dress like the Leo you really are.",
      href: "/reports#style-report",
      cta: "see the style report",
      bg: "#fff",
    },
    {
      emoji: "🩹",
      name: "The Chiron Clinic",
      price: "$333 · 2 hours, 1:1 on Zoom",
      body: "A deep healing session built around your Chiron, for the Leo who's tired of shining for everyone else while the old wound runs the show behind the scenes.",
      href: "/chiron-clinic",
      cta: "see the chiron clinic",
      bg: "var(--pink-light)",
    },
    {
      emoji: "🦄",
      name: "The Bad B*tch Coven",
      price: "$66 a month, cancel anytime",
      body: "Every transit read through your own houses, a live coven circle with me every month and a coven of baddies cheering you on. Your Leo year, every single week.",
      href: "/baddie-coven",
      cta: "join the coven",
      bg: "var(--lav)",
    },
  ],
  famous: [
    { name: "Coco Chanel", born: "19th of August 1883" },
    { name: "Madonna", born: "16th of August 1958" },
    { name: "Whitney Houston", born: "9th of August 1963" },
    { name: "Jennifer Lopez", born: "24th of July 1969" },
    { name: "Meghan Markle", born: "4th of August 1981" },
    { name: "Jennifer Lawrence", born: "15th of August 1990" },
    { name: "Kylie Jenner", born: "10th of August 1997" },
  ],
  affirmation: "I was made to be seen, and I let myself be adored, admired and paid for it.",
  list: {
    title: "join the leo list.",
    body: "Every big Leo date of 2027 in your inbox before it happens, what it means for YOUR Leo placement, and first look at anything I make just for Leos. Pop in your birth details so I know which Leo you are, babe.",
  },
};

export const SIGN_PAGES: Record<string, SignPageData> = { leo: LEO };
