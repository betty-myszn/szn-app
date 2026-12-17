// The MY SZN ecosystem: every offer, its name, its page and its waitlist, typed ONCE. Product names
// are only ever written here so the censored spelling ("b*tch", always with the asterisk) can never
// drift between the nav, page titles, SEO, buttons, forms and emails. A test fails the build if the
// uncensored word appears anywhere in src/.
//
// Prices are Betty's confirmed numbers only. Nothing here invents dates, locations or availability:
// every upcoming offer is waitlist-only until she says it's launching.

import { signListEntries, type SignListSlug } from "@/lib/sign-lists";

export type OfferSlug = "mastermind" | "rich-btch-rising" | "rich-btch-rising-programme" | "bad-btch-report" | "baddie-coven" | "baddie-coven-la" | "baddie-coven-nyc" | "retreat" | "book" | "money-workshop" | "sag-workshop" | SignListSlug;

export interface Offer {
  slug: OfferSlug;
  emoji: string;
  name: string;
  href: string;
  /** One line for cards and the ticker. */
  line: string;
  /** Confirmed price only, or null. */
  price: string | null;
  /** Brevo list id env var, overriding the canonical id below if the list is ever replaced. */
  brevoEnv: string;
  /** The Brevo list this waitlist files onto (created 13-15 Oct 2026). */
  brevoList: number;
  cta: string;
}

export const OFFERS: Record<OfferSlug, Offer> = {
  "rich-btch-rising": {
    slug: "rich-btch-rising",
    emoji: "💸",
    name: "Rich B*tch Rising",
    href: "/reports/rich-btch-rising",
    line: "your personalised money report: what your chart says about wealth, worth and getting PAID",
    price: "$111",
    brevoEnv: "BREVO_LIST_RICH_BTCH_RISING",
    brevoList: 25,
    cta: "get my report",
  },
  // Rich B*tch Rising, the monthly money mastermind (Betty, 8 Dec 2026): $333 a month, rolling, opening
  // Monday 11 January 2027. Every month: one group call, one 1:1 with Betty and the platform. No report.
  "rich-btch-rising-programme": {
    slug: "rich-btch-rising-programme",
    emoji: "💸",
    name: "Rich B*tch Rising",
    href: "/rich-btch-rising",
    line: "the monthly money mastermind: a 1:1 with Betty, a group call and the platform every month, all pointed at your bank account",
    price: "$333/month",
    brevoEnv: "BREVO_LIST_RICH_BTCH_RISING_PROGRAMME",
    brevoList: 0, // Brevo is retired; sign-ups go to the Solstral list in solstral.ts
    cta: "join the waitlist",
  },
  "bad-btch-report": {
    slug: "bad-btch-report",
    emoji: "💜",
    name: "The Bad B*tch Report",
    href: "/reports/bad-btch-report",
    line: "your personalised astrology + Human Design guide to money, love, manifestation, magic and a big f*cking life",
    price: "$111",
    brevoEnv: "BREVO_LIST_BAD_BTCH_REPORT",
    brevoList: 22,
    cta: "get my report",
  },
  "baddie-coven": {
    slug: "baddie-coven",
    emoji: "🦄",
    name: "The Bad B*tch Coven",
    href: "/baddie-coven",
    line: "our magical coven: a monthly coven circle, your personalised platform, rituals and your girls",
    price: "$66/month",
    brevoEnv: "BREVO_LIST_BADDIE_COVEN",
    brevoList: 23,
    cta: "join the waitlist",
  },
  // The in-person coven in Los Angeles (IRL), its own waitlist and Brevo list. Separate price from the
  // online coven, and women can join both. Nothing about price or dates is confirmed yet.
  "baddie-coven-la": {
    slug: "baddie-coven-la",
    emoji: "🌴",
    name: "The LA Bad B*tch Coven",
    href: "/baddie-coven/la",
    line: "the coven in real life: in-person magic, rituals and your girls in Los Angeles",
    price: null,
    brevoEnv: "BREVO_LIST_BADDIE_COVEN_LA",
    brevoList: 29,
    cta: "join the LA waitlist",
  },
  // The NYC in-person coven, waitlist only (Betty, 18 Nov 2026). No date, venue, price or host yet.
  "baddie-coven-nyc": {
    slug: "baddie-coven-nyc",
    emoji: "🗽",
    name: "The NYC Bad B*tch Coven",
    href: "/baddie-coven/nyc",
    line: "the coven in real life: monthly Baddie Brunches and your girls in New York",
    price: null,
    brevoEnv: "BREVO_LIST_BADDIE_COVEN_NYC",
    brevoList: 0, // Brevo is retired; sign-ups go to the Solstral list in solstral.ts
    cta: "join the NYC waitlist",
  },
  mastermind: {
    slug: "mastermind",
    emoji: "🪐",
    name: "The Bad B*tch Mastermind",
    href: "/mastermind",
    line: "90 days of becoming HER, with private coaching from Betty every month",
    price: "$3,333 for 90 days (or 3 payments of $1,111)",
    brevoEnv: "BREVO_LIST_MASTERMIND",
    brevoList: 26,
    cta: "apply for a spot",
  },
  retreat: {
    slug: "retreat",
    emoji: "🌴",
    name: "The Bad B*tch Retreat",
    href: "/retreat",
    line: "in real life, all of you: body, sensuality, shadow, power, sisterhood",
    price: null,
    brevoEnv: "BREVO_LIST_RETREAT",
    brevoList: 24,
    cta: "join the waitlist",
  },
  book: {
    slug: "book",
    emoji: "📚",
    name: "The MY SZN Book by Betty Andrews",
    href: "/book",
    line: "becoming your future self, out now in paperback + ebook",
    price: null,
    brevoEnv: "BREVO_LIST_BOOK",
    brevoList: 27,
    cta: "get the paperback",
  },
  // The free live money workshop, Sunday 15 November 2026. A one-off free event, so it stays out of the
  // OfferCards grid; the waitlist is its registration list (Brevo list 32, created 8 Nov 2026).
  "money-workshop": {
    slug: "money-workshop",
    emoji: "💸",
    name: "The Free Money Workshop",
    href: "/money-workshop",
    line: "a free live money workshop with Betty, Sunday 15 November",
    price: null,
    brevoEnv: "BREVO_LIST_MONEY_WORKSHOP",
    brevoList: 32,
    cta: "save my free spot",
  },
  // The free live Sag SZN workshop, Sunday 6th of December 2026, 5:30pm Mexico City. A one-off free
  // sales workshop, so it stays out of the OfferCards grid; signups land on Solstral (no Brevo list).
  "sag-workshop": {
    slug: "sag-workshop",
    emoji: "♐",
    name: "The Free Sag Baddies Workshop",
    href: "/sag-workshop",
    line: "a free live workshop for every Sag placement with Betty, Sunday 6th of December",
    price: null,
    brevoEnv: "BREVO_LIST_SAG_WORKSHOP",
    brevoList: 0,
    cta: "save my free spot",
  },
  // The twelve sign lists (13 Dec 2026), one per sign page, built from lib/sign-lists.ts.
  ...signListEntries((sign, info) => ({
    slug: `${sign}-list` as SignListSlug,
    emoji: info.glyph,
    name: `The ${info.name} List`,
    href: `/${sign}`,
    line: `every big ${info.name} date of 2027, straight to your inbox before it happens`,
    price: null,
    brevoEnv: `BREVO_LIST_${sign.toUpperCase()}`,
    brevoList: 0,
    cta: `join the ${info.name.toLowerCase()} list`,
  })),
};

export const OFFER_SLUGS = Object.keys(OFFERS) as OfferSlug[];

export function isOfferSlug(v: unknown): v is OfferSlug {
  return typeof v === "string" && (OFFER_SLUGS as string[]).includes(v);
}

/** The Brevo list a waitlist signup lands on: the env override if set, else the canonical list. */
export function waitlistListId(slug: OfferSlug): number {
  const v = process.env[OFFERS[slug].brevoEnv]?.trim();
  return v && /^\d+$/.test(v) ? parseInt(v, 10) : OFFERS[slug].brevoList;
}

// The MY SZN book on Amazon. The book page sells it directly: no waitlist.
export const BOOK_PAPERBACK_URL = "https://www.amazon.com/dp/B0FQBMQNKM";
export const BOOK_EBOOK_URL = "https://www.amazon.com/dp/B0FQ5DR8HR";

export const PODCAST = { emoji: "🎙️", name: "The MY SZN Podcast", href: "/podcast" };
