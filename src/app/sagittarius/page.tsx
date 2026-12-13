import SignPage, { signPageMetadata } from "@/components/SignPage";
import { SAGITTARIUS } from "@/lib/sign-pages";

export const metadata = signPageMetadata(SAGITTARIUS);

export default function SagittariusPage() {
  return <SignPage data={SAGITTARIUS} />;
}

// Hourly, so a season guide on the blog shows up here the day it publishes.
export const revalidate = 3600;
