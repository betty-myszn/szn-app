// Sign pages (13 Dec 2026): one page per sign at /<sign> (/leo, /aries...), for everyone with that sign
// anywhere in her chart, fed by the sign Instagrams. Each sign's words live in its own file here; the
// layout is components/SignPage.tsx and the offer cards are built in shared.ts.
//
// Every date was worked out with Swiss Ephemeris in US Eastern time on 13 Dec 2026. Prices are the
// live ones on /reports, /baddie-sessions, /chiron-clinic and /baddie-coven that day.
// Voice rules: no em dashes, no rhetorical questions, no sentences starting with "And", b*tch always
// censored, never "quietly", "cosmic", "door", "greedy" or "sky" shorthand, planets cross, never walk.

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
  /** Plural for headings: "Leos", "Aries babes". */
  plural: string;
  glyph: string;
  /** Meta description tail, after "every big <Sign> date of 2027 including". */
  seo: string;
  /** Short meta description middle (~110 chars): the sign's headline 2027 dates. */
  search: string;
  hero: { kicker: string; title: string; pink: string; body: string };
  heroDates: { emoji: string; name: string; when: string }[];
  placements: SignPlacement[];
  dates: SignDate[];
  feature: { kicker: string; title: string; pink: string; body: string[]; facts: { k: string; v: string }[]; cta: string };
  /** Three concrete things to DO with this sign's 2027, tied to its real dates. */
  moves: { emoji: string; title: string; body: string }[];
  themes: SignTheme[];
  offers: SignOffer[];
  famous: { name: string; born: string }[];
  affirmation: string;
  list: { title: string; body: string };
}
