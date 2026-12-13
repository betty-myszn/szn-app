import SignPage, { signPageMetadata } from "@/components/SignPage";
import { GEMINI } from "@/lib/sign-pages";

export const metadata = signPageMetadata(GEMINI);

export default function GeminiPage() {
  return <SignPage data={GEMINI} />;
}

// Hourly, so a season guide on the blog shows up here the day it publishes.
export const revalidate = 3600;
