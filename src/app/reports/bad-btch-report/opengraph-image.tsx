import { offerOgImage, OG_SIZE } from "@/lib/offer-og";

export const alt = "The Bad B*tch Report, your personalised astrology and Human Design guide";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return offerOgImage("bad-btch-report");
}
