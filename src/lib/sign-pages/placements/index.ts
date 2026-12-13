import { PLACEMENT_KEYS, type PlacementKey, type PlacementPageData, type SignPlacements } from "../placement-types";
import { ARIES_PLACEMENTS } from "./aries";
import { TAURUS_PLACEMENTS } from "./taurus";
import { GEMINI_PLACEMENTS } from "./gemini";
import { CANCER_PLACEMENTS } from "./cancer";
import { LEO_PLACEMENTS } from "./leo";
import { VIRGO_PLACEMENTS } from "./virgo";
import { LIBRA_PLACEMENTS } from "./libra";
import { SCORPIO_PLACEMENTS } from "./scorpio";
import { SAGITTARIUS_PLACEMENTS } from "./sagittarius";
import { CAPRICORN_PLACEMENTS } from "./capricorn";
import { AQUARIUS_PLACEMENTS } from "./aquarius";
import { PISCES_PLACEMENTS } from "./pisces";

/** Each sign's placement pages. A sign missing here has no placement pages yet. */
const PLACEMENTS: Partial<Record<string, SignPlacements>> = {
  aries: ARIES_PLACEMENTS,
  taurus: TAURUS_PLACEMENTS,
  gemini: GEMINI_PLACEMENTS,
  cancer: CANCER_PLACEMENTS,
  leo: LEO_PLACEMENTS,
  virgo: VIRGO_PLACEMENTS,
  libra: LIBRA_PLACEMENTS,
  scorpio: SCORPIO_PLACEMENTS,
  sagittarius: SAGITTARIUS_PLACEMENTS,
  capricorn: CAPRICORN_PLACEMENTS,
  aquarius: AQUARIUS_PLACEMENTS,
  pisces: PISCES_PLACEMENTS,
};

export function placementFor(slug: string, key: PlacementKey): PlacementPageData | null {
  return PLACEMENTS[slug]?.[key] ?? null;
}

/** Every placement that has its words written, for generateStaticParams and the sitemap. */
export function writtenPlacements(slug: string): PlacementKey[] {
  return PLACEMENT_KEYS.filter((k) => !!placementFor(slug, k));
}
