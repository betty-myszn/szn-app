// Saturn + Neptune turning direct in Aries, December 2026. One source of truth for the public page
// (/saturn-neptune-direct), the blog post and the member email, so the dates and the meaning never
// drift apart. Times are New York time, from the same Swiss Ephemeris that powers every chart here.
//
// Checked facts (swisseph, 11 Dec 2026):
//   Saturn enters Aries 14 Feb 2026, retrograde 27 Jul 2026 at 14°45' Aries, direct 10 Dec 2026
//   6:31pm ET at 7°55' Aries, leaves for Taurus 13 Apr 2028.
//   Neptune enters Aries 27 Jan 2026, retrograde 7 Jul 2026 at 4°25' Aries, direct 12 Dec 2026
//   5:17pm ET at 1°37' Aries, in Aries until 2039.
//   Saturn and Neptune met at 0°45' Aries on 20 Feb 2026, their first meeting since 1989.
//   Jupiter turns retrograde 12 Dec 2026 7:56pm ET at 27°01' Leo, direct 12 Apr 2027.

export const SATURN_DIRECT_LON = 7 + 55 / 60; // Aries starts at 0°
export const NEPTUNE_DIRECT_LON = 1 + 37 / 60;

export const SN_DATES = [
  { emoji: "🪐", name: "Saturn turns direct", when: "Thursday the 10th of December, 6:31pm ET", where: "7°55' Aries" },
  { emoji: "🫧", name: "Neptune turns direct", when: "Saturday the 12th of December, 5:17pm ET", where: "1°37' Aries" },
  { emoji: "🍀", name: "Jupiter turns retrograde", when: "Saturday the 12th of December, 7:56pm ET", where: "27°01' Leo, until the 12th of April 2027" },
];

export const SN_STORY = [
  {
    t: "february: the meeting",
    b: "On the 20th of February Saturn and Neptune met at 0°45' Aries, the very first degree of the zodiac. They last met in 1989, the year the Berlin Wall came down, so this is a once-in-a-generation reset of what we dream about and what we build.",
  },
  {
    t: "july to december: the review",
    b: "Neptune turned retrograde on the 7th of July and Saturn on the 27th of July. For five months both planets went backwards over the dreams and plans you started in the spring, asking which ones were real and which ones were fantasy.",
  },
  {
    t: "now: forward",
    b: "This weekend both planets turn forward in Aries within two days of each other. Whatever survived the review is yours to build, and the planets are finally moving in the same direction you are.",
  },
];

export const SN_PLANETS = [
  {
    emoji: "🪐",
    name: "saturn direct in aries",
    line: "the dream gets a skeleton.",
    body: "Saturn is the planet of structure, time, commitment and results. In Aries, the sign of the self, courage and first moves, Saturn asks you to build yourself on purpose: the habits, the boundaries and the decisions that make the bold life last. Saturn stays in Aries until the 13th of April 2028, so this is a long project, and from here the work you put in starts to show.",
    light: "discipline that feels like self-respect, courage with a plan, finishing what you start",
    shadow: "being harsh with yourself, forcing it, going it alone because asking for help feels weak",
  },
  {
    emoji: "🫧",
    name: "neptune direct in aries",
    line: "the fog lifts.",
    body: "Neptune is the planet of dreams, intuition, imagination and spirituality. In Aries, it dreams about who YOU could become, a brand-new self you can see before anyone else can. Neptune stays in Aries until 2039. While it was retrograde the picture went blurry, and now it sharpens: the vision that kept coming back is the one to trust.",
    light: "intuition you can act on, a vision of yourself that pulls you forward, faith in your own path",
    shadow: "escaping into the fantasy, waiting to feel ready, confusion about who you are without the old labels",
  },
  {
    emoji: "🍀",
    name: "jupiter retrograde in leo",
    line: "luck turns inward.",
    body: "The same evening Neptune turns direct, Jupiter starts going backwards in Leo until the 12th of April 2027. Jupiter in Leo is about being seen, creativity and joy, so for four months the growth happens on the inside first. Use it to check the dream you're about to build is yours, and not the one that would get the most applause.",
    light: "confidence that comes from inside, creative projects that are yours",
    shadow: "chasing attention, building a life for the audience",
  },
];

export const SN_MOVES = [
  { emoji: "✍️", t: "name the dream that survived", b: "Write down the dream that kept coming back between July and now, even when you tried to talk yourself out of it. That's the one Neptune is pointing at." },
  { emoji: "🧱", t: "give it one structure", b: "A date, a budget, a weekly habit or a person you report to. Saturn rewards one real commitment far more than ten vague plans." },
  { emoji: "🐢", t: "let it be slow", b: "Saturn re-crosses the degrees it covered this spring over the next few months, so the results build step by step. Keep going on the days nothing seems to move." },
];

export const SN_PROMPTS = [
  "The dream that kept coming back this year, even when I tried to talk myself out of it, is…",
  "The version of my life I can see before anyone else can looks like…",
  "One structure that would make this dream real: a date, a budget, a habit or a person…",
  "What fell apart between July and December, and what it taught me…",
];

/** Whole-sign house that Aries falls in, from the rising sign (0 = Aries rising … 11 = Pisces rising). */
export function ariesHouseFromRising(risingIndex: number): number {
  return ((12 - risingIndex) % 12) + 1;
}

export const RISING_SIGNS = ["Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"];

export const SN_HOUSES: Record<number, { area: string; body: string; move: string }> = {
  1: {
    area: "you, your body and your identity",
    body: "This one is about YOU. Neptune has been showing you a new self you could grow into, and Saturn now asks you to become her on purpose: how you look, how you introduce yourself, how you carry yourself into a room.",
    move: "Pick one change to your identity you've been dreaming about and commit to it for the next 90 days.",
  },
  2: {
    area: "your money and your worth",
    body: "Neptune is dissolving the old number you thought you were worth, and Saturn wants a real structure under the new one: your prices, a savings habit, an income stream you can count on.",
    move: "Write the income you're dreaming of, then the one boring system that gets you there.",
  },
  3: {
    area: "your voice, your ideas and how you share them",
    body: "Neptune wants you writing, speaking and channelling, and Saturn wants it on a schedule. The ideas that kept you up at night are ready to go out into the world.",
    move: "Commit to one regular thing: a weekly post, a newsletter, a podcast episode or a class.",
  },
  4: {
    area: "your home, your family and your roots",
    body: "Neptune is showing you the home you dream about, and Saturn turns forward to help you build it, whether that's the move, the renovation or new boundaries with family.",
    move: "Take one practical step towards the home you can see in your head.",
  },
  5: {
    area: "pleasure, romance, creativity and joy",
    body: "Neptune wants you making art and falling for life, and Saturn asks you to make room for it on purpose. Joy counts as a commitment now.",
    move: "Put play in your calendar like it's a meeting with your biggest client.",
  },
  6: {
    area: "your daily routine, your work and your body",
    body: "Neptune has been showing you a softer, more spiritual way to live your days, and Saturn turns direct to make that the routine.",
    move: "Build one daily ritual that feels like the woman you're becoming, and keep it.",
  },
  7: {
    area: "love, partnership and who you sign with",
    body: "Neptune is showing you what a dreamy partnership could feel like, and Saturn asks for real commitment and real standards. The relationships built for you get stronger, and the fantasies show their cracks.",
    move: "Write your non-negotiables for love and business partners, and hold one of them this month.",
  },
  8: {
    area: "shared money, intimacy and deep healing",
    body: "Neptune dissolves old fears around money and closeness, and Saturn wants the paperwork done: the debt plan, the contract, the investment you keep putting off.",
    move: "Sort one shared money thing you've been avoiding.",
  },
  9: {
    area: "travel, study, teaching and what you believe",
    body: "Neptune is pulling you towards a bigger worldview, and Saturn asks you to make it real: the course, the book, the move abroad, the thing you want to teach.",
    move: "Book, enrol or start writing before the end of the year.",
  },
  10: {
    area: "your career, your reputation and your legacy",
    body: "Neptune is showing you the career that would feel like a calling, and Saturn turns direct to help you build it step by step, in public.",
    move: "Make one visible career move: apply, pitch, launch or raise your price.",
  },
  11: {
    area: "your friends, your community and your future",
    body: "Neptune is showing you the community you belong in, and Saturn asks you to commit to it and show up for the people who get you.",
    move: "Join the group, build the audience or host the gathering, and keep showing up.",
  },
  12: {
    area: "your inner world, rest and spirituality",
    body: "Neptune feels at home here, and Saturn asks for a real practice: meditation, therapy, dream journaling or time alone. This is preparation for Saturn crossing your rising sign from April 2028.",
    move: "Pick one spiritual practice and keep it every day for a month.",
  },
};
