import SignPage, { signPageMetadata } from "@/components/SignPage";
import { ARIES } from "@/lib/sign-pages";

export const metadata = signPageMetadata(ARIES);

export default function AriesPage() {
  return <SignPage data={ARIES} />;
}

// Hourly, so a season guide on the blog shows up here the day it publishes.
export const revalidate = 3600;
