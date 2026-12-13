// Placement pages (13 Dec 2026): one full page per sign per placement, at /<sign>/<placement>
// (/aries/sun, /aries/moon, /aries/rising, /aries/venus), so every card on a sign page opens into
// its own page. Betty's brief: the light, the shadow, what you need to know about yourself, how you
// are in business, how you are in life and how you manifest. Money gets its own section, never lumped
// in with business. The words live in placements/<sign>.ts; the layout is components/PlacementPage.tsx.
//
// Same voice rules as types.ts: no em dashes, no rhetorical questions, no sentences starting with
// "And", never "quietly", "cosmic", "door", "greedy", "empire" or "sky" shorthand, planets cross.

export const PLACEMENT_KEYS = ["sun", "moon", "rising", "venus"] as const;
export type PlacementKey = (typeof PLACEMENT_KEYS)[number];

export const PLACEMENT_LABEL: Record<PlacementKey, { word: string; emoji: string; what: string }> = {
  sun: { word: "Sun", emoji: "☀️", what: "who you are at the core, your ego, your will and what you're here to shine at" },
  moon: { word: "Moon", emoji: "🌙", what: "how you feel, what you need to feel safe and how you care for yourself and the people you love" },
  rising: { word: "rising", emoji: "🌅", what: "how you walk into a room, the first impression you make and the lens on your whole life" },
  venus: { word: "Venus", emoji: "💖", what: "how you love, what you find beautiful, what you value and how money finds you" },
};

export interface PlacementCard {
  title: string;
  body: string;
}

export interface PlacementPageData {
  /** One-line hook under the h1. */
  line: string;
  /** Meta description, ~140 characters, written for search. */
  search: string;
  /** The opening paragraph. */
  intro: string;
  /** What you need to know about yourself: four cards. */
  know: PlacementCard[];
  /** The light: three cards. */
  light: PlacementCard[];
  /** The shadow: three cards, each with the way through, never a problem without the fix. */
  shadow: (PlacementCard & { fix: string })[];
  /** How she is in business: two paragraphs plus three best-fit ways to work. */
  business: { body: string[]; fits: string[] };
  /** Money, its own thing. */
  money: string;
  /** How she is in life: love, friendship, home and wellbeing. */
  life: PlacementCard[];
  /** How she manifests, plus a three-step ritual. */
  manifest: { body: string; steps: string[] };
  /** What 2027 means for this placement, with real dates. */
  year: string[];
  affirmation: string;
}

export type SignPlacements = Record<PlacementKey, PlacementPageData>;
