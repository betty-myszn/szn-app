import { placementRoute } from "@/components/PlacementPage";
import { CAPRICORN } from "@/lib/sign-pages";

// /capricorn/sun, /capricorn/moon, /capricorn/rising, /capricorn/venus: one full page per placement.
const route = placementRoute(CAPRICORN);
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export const dynamicParams = false;
export default route.Page;
