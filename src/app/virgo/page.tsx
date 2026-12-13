import SignPage, { signPageMetadata } from "@/components/SignPage";
import { VIRGO } from "@/lib/sign-pages";

export const metadata = signPageMetadata(VIRGO);

export default function VirgoPage() {
  return <SignPage data={VIRGO} />;
}

// Hourly, so a season guide on the blog shows up here the day it publishes.
export const revalidate = 3600;
