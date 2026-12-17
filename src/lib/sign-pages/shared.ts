import { SIGN_SESSIONS } from "@/lib/sign-sessions";
import type { SignOffer, SignTheme } from "./types";

const BBR_BUY_URL = "https://buy.stripe.com/cNibJ2dYPbI3bq28WV7kc0P";

/** The six offer cards every sign page sells, with the sign's own session copy and Chiron line. */
export function signOffers(slug: string, name: string, chiron: string): SignOffer[] {
  const session = SIGN_SESSIONS.find((s) => s.slug === slug);
  return [
    {
      emoji: session?.emoji ?? "👑",
      name: `Your ${name} Baddie Session`,
      price: "$333 · 90 minutes, 1:1 with Betty",
      body: session?.body[1] ?? "",
      href: `/baddie-sessions/${slug}`,
      cta: `book your ${name.toLowerCase()} session`,
      bg: "var(--dark)",
    },
    {
      emoji: "💜",
      name: "The Bad B*tch Report",
      price: "$111 · in your inbox within 48 hours",
      body: `Twenty-eight chapters on money, love, manifestation, magic and your next f*cking level, read from your astrology AND your Human Design, so your ${name} energy reads like YOU and absolutely nobody elseee. Your Millionaire Blueprint, your Lovergirl Blueprint, your Villain Origin Story, the lot. 💜`,
      href: BBR_BUY_URL,
      external: true,
      cta: "get my report",
      bg: "var(--pink)",
    },
    {
      emoji: "💸",
      name: "Rich B*tch Rising",
      price: "$111 · in your inbox within 48 hours",
      body: "Your second, tenth and eighth houses, your Venus and your Jupiter, all read together so you can finally see how you're built to get PAIDDD, plus the money rules you inherited and are SO over. 💸",
      href: "/reports/rich-btch-rising",
      cta: "see the money report",
      bg: "var(--lav)",
    },
    {
      emoji: "👗",
      name: "The Baddie Style Report",
      price: "$111",
      body: `I read your Venus, your rising and your Moon, work out your colours, shapes and key outfits, then go shopping for her, sooo you walk out dressed like the ${name} baddie you actually are. 👗`,
      href: "/reports#style-report",
      cta: "see the style report",
      bg: "#fff",
    },
    {
      emoji: "🩹",
      name: "The Chiron Clinic",
      price: "$333 · 2 hours, 1:1 on Zoom",
      body: chiron,
      href: "/chiron-clinic",
      cta: "see the chiron clinic",
      bg: "var(--pink-light)",
    },
    {
      emoji: "🦄",
      name: "The Bad B*tch Coven",
      price: "$66 a month, cancel anytime",
      body: `Every transit read through YOUR houses, a live coven circle with me every month and a whole coven of baddies cheering you on, so your ${name} 2027 gets read for you every single weekkk. 🦄`,
      href: "/baddie-coven",
      cta: "join the coven",
      bg: "var(--lav)",
    },
  ];
}

/** The three theme buttons, the same reports on every sign page. */
export const THEME_OFFERS: Record<"money" | "love" | "style", SignTheme["offer"]> = {
  money: { label: "read your money in your chart · $111", href: "/reports/rich-btch-rising" },
  love: { label: "your desire + magnetism chapter · $111", href: "/reports/bad-btch-report" },
  style: { label: "get your style report · $111", href: "/reports#style-report" },
};

export function signList(name: string) {
  return {
    title: `join the ${name.toLowerCase()} list.`,
    body: `Every big ${name} date of 2027 in your inbox before it happens, what it means for YOUR ${name} placement, and first look at anything I make just for you. Pop in your birth details so I know which ${name} you are, babe.`,
  };
}

/** Blog posts worth reading from each sign page, shown only once live (season guides auto-publish). */
export const SIGN_READING: Record<string, string[]> = {
  aries: ["saturn-neptune-direct-aries-2026"],
  taurus: ["full-moon-in-taurus-2026"],
  gemini: [],
  cancer: [],
  leo: ["leo-season-2026"],
  virgo: [],
  libra: ["libra-season-2026"],
  scorpio: ["scorpio-season-2026", "mercury-retrograde-scorpio-2026"],
  sagittarius: ["sagittarius-season-2026"],
  capricorn: ["capricorn-season-2026"],
  aquarius: ["aquarius-season-2027", "full-moon-in-aquarius-2026"],
  pisces: [],
};
/** Read by every sign: the placements the page talks about. */
export const SIGN_READING_ALL = ["big-three-sun-moon-rising", "venus-sign-and-how-you-love"];
