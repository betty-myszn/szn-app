import { placementRoute } from "@/components/PlacementPage";
import { LIBRA } from "@/lib/sign-pages";

// /libra/sun, /libra/moon, /libra/rising, /libra/venus: one full page per placement.
const route = placementRoute(LIBRA);
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export const dynamicParams = false;
export default route.Page;
