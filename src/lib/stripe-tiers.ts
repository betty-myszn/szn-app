// Server-only: the single source of truth for "which Stripe Price ID means which MY SZN
// membership tier". Never derived from checkout URL text, product names or the charged amount,
// Stripe Price IDs are the one thing that can't drift or be spoofed. The membership page sells
// three prices but only two real tiers, "3 months upfront" is the same 'monthly' membership as
// the $111/mo plan, just paid on a different schedule, both map to the same tier here.
// 'social' is the $33 community-only tier: it unlocks the chat rooms, book club and moon audios
// but NOT the full personalised platform (see hasFullAccessFromRow in membership-gate.ts). 'monthly'
// and 'vip' both unlock the full platform. 'free' is the no-charge front-door tier: it unlocks the
// live chat rooms ONLY, never the rituals (book club / moon audios) or the platform. It is created
// exclusively by the free-signup route, never by a Stripe checkout, so it is deliberately absent
// from CANONICAL_PRICE_TO_TIER below and can never be resolved from a price id.
export type MembershipLevel = "none" | "free" | "trial" | "social" | "monthly" | "vip";
// A tier that a Stripe price can map to. 'free' and 'trial' are excluded on purpose: they're the
// two no-charge tiers, created only by their own signup routes, never by any Stripe price.
type PaidTier = Exclude<MembershipLevel, "none" | "free" | "trial">;

// The real, live Price IDs, hardcoded as the canonical mapping. These were previously read only
// from env vars, but a live incident proved that fragile: when the deployed STRIPE_PRICE_* values
// drift, go missing, or carry a stray space/newline, tierForPriceId returned "none" and a paying
// customer's checkout was silently dropped (the webhook logged "unrecognised price" and granted
// nothing). Price IDs aren't secrets and these three don't change, so they belong in code as the
// backstop. Env vars still work and take precedence for anything NEW (see below), they just can't
// break these known ones any more.
// The 3-month payment plan: $88 a month, committed for 3 payments, then monthly until she switches
// it off. It runs on the existing $88 price, so the commitment is recognised from the price plus
// the start date: memberships on this price that started from the founding door onwards are plan
// joins. Members who joined on it before then keep the cancel-anytime terms they signed up on.
export const PLAN_PRICE_ID: string | null = "price_1TwEZjJ6s9fRhiJoJ0EAROdR"; // $555 a month, the three-month cohort
export const PLAN_COMMITMENT_FROM = "2026-10-06T13:00:00Z"; // the founding door opening

// One-time prices that buy a fixed 3 months. They never renew, so the account page says what she
// paid for instead of offering a cancel button with nothing behind it.
export const UPFRONT_PRICE_IDS: ReadonlySet<string> = new Set([
  "price_1TwEXMJ6s9fRhiJoRzDMbrQZ", // $333 once (retired)
  "price_1UM5myJ6s9fRhiJodOXnycqj", // $250 once (current)
  "price_1UfPYkJ6s9fRhiJo7ONev0us", // $132 once, Coven gift: 3 months for the person it was gifted to
]);

export function isUpfrontPrice(priceId: string | null | undefined): boolean {
  return !!priceId && UPFRONT_PRICE_IDS.has(priceId.trim());
}

const CANONICAL_PRICE_TO_TIER: Record<string, PaidTier> = {
  price_1U3FDpJ6s9fRhiJor7ofzAzT: "monthly", // $88 / month (current price)
  price_1TwER7J6s9fRhiJooQRyfcwQ: "monthly", // $111 / month (retired price, kept for grandfathered members)
  price_1TwEXMJ6s9fRhiJoRzDMbrQZ: "monthly", // $333 once, 3 months upfront (same tier)
  price_1UM5myJ6s9fRhiJodOXnycqj: "monthly", // $250 once, 3 months upfront (current upfront price, from 2 Oct 2026)
  price_1TwEZjJ6s9fRhiJoJ0EAROdR: "vip", // $555 / month
  price_1TzVeaJ6s9fRhiJojBgk1aTJ: "social", // $33 / month, Stripe product "MY SZN social"
  price_1UY19kJ6s9fRhiJoJ9kqVlCY: "monthly", // $44 / month, The Bad B*tch Coven founding price (from 9 Nov 2026)
  price_1UfPYjJ6s9fRhiJoNukQujnY: "monthly", // $444 / year, The Bad B*tch Coven founding yearly (from 24 Nov 2026)
  price_1UkSBfJ6s9fRhiJoynd88JsY: "monthly", // $66 / month, The Bad B*tch Coven (from 8 Dec 2026)
  price_1UkSBfJ6s9fRhiJouwjthSuh: "monthly", // $600 / year, The Bad B*tch Coven yearly (from 8 Dec 2026)
  price_1UfPYkJ6s9fRhiJo7ONev0us: "monthly", // $132 once, Coven gift (granted to the recipient by coven-offers, never the buyer)
  price_1UcsgJJ6s9fRhiJoMLRxqvRu: "monthly", // $88 / month, The LA Bad B*tch Coven founding price (online coven + LA events, from 17 Nov 2026)
};

// Trim so a trailing space or newline pasted into a Railway variable can't silently break the
// exact-string match (the exact failure mode that dropped a live checkout).
function cleanEnvPriceId(v: string | undefined): string | null {
  const t = v?.trim();
  return t ? t : null;
}

function buildPriceMap(): Record<string, PaidTier> {
  const map: Record<string, PaidTier> = {};
  // Env first so it can register additional / future prices...
  const envMonthly = cleanEnvPriceId(process.env.STRIPE_PRICE_MONTHLY);
  const env3mo = cleanEnvPriceId(process.env.STRIPE_PRICE_MONTHLY_3MO_UPFRONT);
  const envVip = cleanEnvPriceId(process.env.STRIPE_PRICE_VIP);
  const envSocial = cleanEnvPriceId(process.env.STRIPE_PRICE_SOCIAL);
  if (envMonthly) map[envMonthly] = "monthly";
  if (env3mo) map[env3mo] = "monthly";
  if (envVip) map[envVip] = "vip";
  if (envSocial) map[envSocial] = "social";
  // ...but the canonical mapping is applied last so the known live IDs always win, no matter what
  // the deployed env happens to hold.
  // The plan price keeps its own canonical tier when it has one (the $555 cohort runs on the VIP price).
  return { ...map, ...(PLAN_PRICE_ID ? { [PLAN_PRICE_ID]: "monthly" as const } : {}), ...CANONICAL_PRICE_TO_TIER };
}

export const PRICE_TO_TIER: Record<string, PaidTier> = buildPriceMap();

export function tierForPriceId(priceId: string | null | undefined): MembershipLevel {
  const id = priceId?.trim();
  if (!id) return "none";
  return PRICE_TO_TIER[id] ?? "none";
}

// Stripe subscription statuses that should keep paid content unlocked. 'active' and 'trialing'
// are the obvious ones, 'past_due' is deliberately included: a single failed renewal shouldn't
// cut anyone off mid-grace-period, Stripe keeps retrying and access should hold until it either
// recovers or the subscription reaches a genuinely terminal status.
export const ACCESS_GRANTING_STATUSES = new Set(["active", "trialing", "past_due"]);
