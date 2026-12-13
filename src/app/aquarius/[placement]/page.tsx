import { placementRoute } from "@/components/PlacementPage";
import { AQUARIUS } from "@/lib/sign-pages";

// /aquarius/sun, /aquarius/moon, /aquarius/rising, /aquarius/venus: one full page per placement.
const route = placementRoute(AQUARIUS);
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export const dynamicParams = false;
export default route.Page;
