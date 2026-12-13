import { placementRoute } from "@/components/PlacementPage";
import { VIRGO } from "@/lib/sign-pages";

// /virgo/sun, /virgo/moon, /virgo/rising, /virgo/venus: one full page per placement.
const route = placementRoute(VIRGO);
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export const dynamicParams = false;
export default route.Page;
