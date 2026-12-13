import SignPage, { signPageMetadata } from "@/components/SignPage";
import { TAURUS } from "@/lib/sign-pages";

export const metadata = signPageMetadata(TAURUS);

export default function TaurusPage() {
  return <SignPage data={TAURUS} />;
}

// Hourly, so a season guide on the blog shows up here the day it publishes.
export const revalidate = 3600;
