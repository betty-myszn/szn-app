// The Bad B*tch Coven founding window, in one place so the countdown and every join button flip at
// the same moment. November is GMT, so these are midnight UK time: opens 9 Nov, closes after Tuesday 24 Nov (extended on 10 Nov, reopened 13 Nov through Sunday, reopened again 16 Nov through Wednesday, extended 17 Nov through the Gemini Full Moon for the Sagittarius season workshop). 24 Nov: one FINAL date, midnight UK at the end of Christmas Eve, when the $44 founding price ends for good. Do not extend again.
export const COVEN_OPENS = Date.parse("2026-11-09T00:00:00Z");
// 8 Dec 2026: Betty ended the founding price early ("put it up now"). The founding window is closed, so
// the countdowns hide, but joining stays OPEN at the new $66/month price. Founding members keep $44.
export const COVEN_CLOSES = Date.parse("2026-12-08T00:00:00Z");

// The $44/month founding Payment Link (Stripe product "The Bad B*tch Coven", price
// price_1UY19kJ6s9fRhiJoJ9kqVlCY). Deactivate it in Stripe once the founding spots are gone.
// From 8 Dec 2026: $66/month (price_1UkSBfJ6s9fRhiJoynd88JsY, plink_1UkSBfJ6s9fRhiJolzKImavl). The $44
// founding link (plink_1UY1AHJ6s9fRhiJoYjUtarRi) is deactivated; founding members stay on $44.
export const COVEN_CHECKOUT_URL = "https://buy.stripe.com/eVq28s8EveUf0Loddb7kc1d";

export function covenIsOpen(now: number): boolean {
  return now >= COVEN_OPENS;
}
