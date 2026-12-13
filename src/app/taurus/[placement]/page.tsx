import { placementRoute } from "@/components/PlacementPage";
import { TAURUS } from "@/lib/sign-pages";

// /taurus/sun, /taurus/moon, /taurus/rising, /taurus/venus: one full page per placement.
const route = placementRoute(TAURUS);
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export const dynamicParams = false;
export default route.Page;
