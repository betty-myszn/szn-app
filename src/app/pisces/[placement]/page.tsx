import { placementRoute } from "@/components/PlacementPage";
import { PISCES } from "@/lib/sign-pages";

// /pisces/sun, /pisces/moon, /pisces/rising, /pisces/venus: one full page per placement.
const route = placementRoute(PISCES);
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export const dynamicParams = false;
export default route.Page;
