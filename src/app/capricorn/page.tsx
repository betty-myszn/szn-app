import SignPage, { signPageMetadata } from "@/components/SignPage";
import { CAPRICORN } from "@/lib/sign-pages";

export const metadata = signPageMetadata(CAPRICORN);

export default function CapricornPage() {
  return <SignPage data={CAPRICORN} />;
}

// Hourly, so a season guide on the blog shows up here the day it publishes.
export const revalidate = 3600;
