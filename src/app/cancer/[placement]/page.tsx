import { placementRoute } from "@/components/PlacementPage";
import { CANCER } from "@/lib/sign-pages";

// /cancer/sun, /cancer/moon, /cancer/rising, /cancer/venus: one full page per placement.
const route = placementRoute(CANCER);
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export const dynamicParams = false;
export default route.Page;
