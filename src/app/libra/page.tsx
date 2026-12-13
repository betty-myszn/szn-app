import SignPage, { signPageMetadata } from "@/components/SignPage";
import { LIBRA } from "@/lib/sign-pages";

export const metadata = signPageMetadata(LIBRA);

export default function LibraPage() {
  return <SignPage data={LIBRA} />;
}

// Hourly, so a season guide on the blog shows up here the day it publishes.
export const revalidate = 3600;
