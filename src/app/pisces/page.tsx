import SignPage, { signPageMetadata } from "@/components/SignPage";
import { PISCES } from "@/lib/sign-pages";

export const metadata = signPageMetadata(PISCES);

export default function PiscesPage() {
  return <SignPage data={PISCES} />;
}

// Hourly, so a season guide on the blog shows up here the day it publishes.
export const revalidate = 3600;
