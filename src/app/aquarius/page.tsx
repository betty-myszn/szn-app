import SignPage, { signPageMetadata } from "@/components/SignPage";
import { AQUARIUS } from "@/lib/sign-pages";

export const metadata = signPageMetadata(AQUARIUS);

export default function AquariusPage() {
  return <SignPage data={AQUARIUS} />;
}

// Hourly, so a season guide on the blog shows up here the day it publishes.
export const revalidate = 3600;
