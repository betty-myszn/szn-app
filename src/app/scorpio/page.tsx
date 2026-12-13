import SignPage, { signPageMetadata } from "@/components/SignPage";
import { SCORPIO } from "@/lib/sign-pages";

export const metadata = signPageMetadata(SCORPIO);

export default function ScorpioPage() {
  return <SignPage data={SCORPIO} />;
}

// Hourly, so a season guide on the blog shows up here the day it publishes.
export const revalidate = 3600;
