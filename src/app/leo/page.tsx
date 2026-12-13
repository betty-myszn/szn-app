import SignPage, { signPageMetadata } from "@/components/SignPage";
import { LEO } from "@/lib/sign-pages";

export const metadata = signPageMetadata(LEO);

export default function LeoPage() {
  return <SignPage data={LEO} />;
}

// Hourly, so a season guide on the blog shows up here the day it publishes.
export const revalidate = 3600;
