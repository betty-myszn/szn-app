import { placementRoute } from "@/components/PlacementPage";
import { ARIES } from "@/lib/sign-pages";

// /aries/sun, /aries/moon, /aries/rising, /aries/venus: one full page per placement.
const route = placementRoute(ARIES);
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export const dynamicParams = false;
export default route.Page;
