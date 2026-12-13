import { offerOgImage, OG_SIZE } from "@/lib/offer-og";

export const alt = "The Cancer page on MY SZN";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return offerOgImage("cancer-list");
}
