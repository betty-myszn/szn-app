import { placementRoute } from "@/components/PlacementPage";
import { SCORPIO } from "@/lib/sign-pages";

// /scorpio/sun, /scorpio/moon, /scorpio/rising, /scorpio/venus: one full page per placement.
const route = placementRoute(SCORPIO);
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export const dynamicParams = false;
export default route.Page;
