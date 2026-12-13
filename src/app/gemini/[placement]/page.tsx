import { placementRoute } from "@/components/PlacementPage";
import { GEMINI } from "@/lib/sign-pages";

// /gemini/sun, /gemini/moon, /gemini/rising, /gemini/venus: one full page per placement.
const route = placementRoute(GEMINI);
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export const dynamicParams = false;
export default route.Page;
