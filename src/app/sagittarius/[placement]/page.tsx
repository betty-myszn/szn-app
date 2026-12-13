import { placementRoute } from "@/components/PlacementPage";
import { SAGITTARIUS } from "@/lib/sign-pages";

// /sagittarius/sun, /sagittarius/moon, /sagittarius/rising, /sagittarius/venus: one full page per placement.
const route = placementRoute(SAGITTARIUS);
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export const dynamicParams = false;
export default route.Page;
