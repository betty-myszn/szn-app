import SignPage, { signPageMetadata } from "@/components/SignPage";
import { CANCER } from "@/lib/sign-pages";

export const metadata = signPageMetadata(CANCER);

export default function CancerPage() {
  return <SignPage data={CANCER} />;
}

// Hourly, so a season guide on the blog shows up here the day it publishes.
export const revalidate = 3600;
