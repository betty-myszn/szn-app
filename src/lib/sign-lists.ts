// The twelve sign email lists (13 Dec 2026), one per sign page (/aries ... /pisces). Kept here, with no
// imports, so offers.ts, the waitlist form, the confirmation email, Solstral and the share cards can
// all build their entries from one place. Dates are US Eastern, from Swiss Ephemeris.

export const SIGN_LIST_SIGNS = ["aries", "taurus", "gemini", "cancer", "leo", "virgo", "libra", "scorpio", "sagittarius", "capricorn", "aquarius", "pisces"] as const;
export type SignListSign = (typeof SIGN_LIST_SIGNS)[number];
export type SignListSlug = `${SignListSign}-list`;

export interface SignListInfo {
  name: string;
  glyph: string;
  /** On-screen confirmation: the next big date for this sign. */
  next: string;
  /** Email middle paragraph: the sign's big 2027 dates. */
  year: string;
}

export const SIGN_LIST_INFO: Record<SignListSign, SignListInfo> = {
  aries: { name: "Aries", glyph: "♈", next: "starting with Aries season on the 20th of March", year: "Saturn and Neptune are in Aries all year, Aries season starts on the 20th of March, and the New Moon in Aries on the 6th of April is your fresh start of the year." },
  taurus: { name: "Taurus", glyph: "♉", next: "starting with the New Moon in Taurus on the 6th of May", year: "The New Moon in Taurus lands on the 6th of May, Venus is home in Taurus from the 14th of May, and Jupiter moves into Virgo, your fellow earth sign, on the 26th of July." },
  gemini: { name: "Gemini", glyph: "♊", next: "starting with Uranus turning direct in Gemini on the 8th of February", year: "Uranus is in Gemini all year, the New Moon in Gemini lands on the 4th of June, and Venus is in Gemini from the 8th of June to the 2nd of July." },
  cancer: { name: "Cancer", glyph: "♋", next: "starting with the Full Moon in Cancer on the 23rd of December", year: "The Full Moon in Cancer lands on the 23rd of December, the New Moon in Cancer on the 3rd of July, and there's a lunar eclipse across from Cancer on the 18th of July." },
  leo: { name: "Leo", glyph: "♌", next: "starting with the Full Moon in Leo on the 22nd of January", year: "Jupiter is in Leo until the 26th of July, Mars comes back into Leo on the 21st of February, and on the 2nd of August there's a total solar eclipse at 9°55' Leo, right in the middle of Leo season." },
  virgo: { name: "Virgo", glyph: "♍", next: "starting with the lunar eclipse in Virgo on the 20th of February", year: "There's a lunar eclipse in Virgo on the 20th of February, and on the 26th of July Jupiter moves into Virgo for the first time since 2016, so your luckiest year in twelve starts this summer." },
  libra: { name: "Libra", glyph: "♎", next: "starting with the Full Moon in Libra on the 22nd of March", year: "Saturn and Neptune sit across from Libra all year, the Full Moon in Libra lands on the 22nd of March, and Venus is home in Libra from the 13th of September." },
  scorpio: { name: "Scorpio", glyph: "♏", next: "starting with the first Full Moon in Scorpio on the 20th of April", year: "There are two Full Moons in Scorpio, on the 20th of April and the 20th of May, then Mars, Venus, Mercury and the Sun all move through Scorpio between September and November." },
  sagittarius: { name: "Sagittarius", glyph: "♐", next: "starting with Venus moving into Sagittarius on the 7th of January", year: "Venus is in Sagittarius from the 7th of January, Jupiter, your ruling planet, moves into your career house on the 26th of July, and Mars arrives in Sagittarius on the 15th of October." },
  capricorn: { name: "Capricorn", glyph: "♑", next: "starting with the New Moon in Capricorn on the 7th of January", year: "The New Moon in Capricorn lands on the 7th of January, there's a lunar eclipse in Capricorn on the 18th of July, and Mars and Venus both move into Capricorn on the 25th of November." },
  aquarius: { name: "Aquarius", glyph: "♒", next: "starting with the solar eclipse in Aquarius on the 6th of February", year: "There's a ring of fire eclipse in Aquarius on the 6th of February, Pluto is in Aquarius all year, and a lunar eclipse in Aquarius lands on the 17th of August." },
  pisces: { name: "Pisces", glyph: "♓", next: "starting with Pisces season on the 18th of February", year: "Pisces season starts on the 18th of February, the New Moon in Pisces lands on the 8th of March, and Jupiter moves into your house of love and partners on the 26th of July." },
};

export function signListEntries<T>(build: (sign: SignListSign, info: SignListInfo) => T): Record<SignListSlug, T> {
  return Object.fromEntries(SIGN_LIST_SIGNS.map((s) => [`${s}-list`, build(s, SIGN_LIST_INFO[s])])) as Record<SignListSlug, T>;
}
