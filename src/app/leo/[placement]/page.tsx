import { placementRoute } from "@/components/PlacementPage";
import { LEO } from "@/lib/sign-pages";

// /leo/sun, /leo/moon, /leo/rising, /leo/venus: one full page per placement.
const route = placementRoute(LEO);
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export const dynamicParams = false;
export default route.Page;
