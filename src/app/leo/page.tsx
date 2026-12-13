import type { Metadata } from "next";
import SignPage from "@/components/SignPage";
import { LEO } from "@/lib/sign-pages";

export const metadata: Metadata = {
  title: "For the Leos: Your 2027 Leo Dates, Eclipse, Readings + Reports",
  description:
    "The page for every Leo Sun, Moon, rising and Venus: what your Leo placement means, every big Leo date of 2027 including the total solar eclipse at 9°55' Leo on the 2nd of August, and readings made for Leos.",
  alternates: { canonical: "/leo" },
  openGraph: { title: "hiii leo baddie ♌", description: "Every big Leo date of 2027, the Leo eclipse and readings made for Leos.", url: "/leo", type: "website" },
};

export default function LeoPage() {
  return <SignPage data={LEO} listSlug="leo-list" />;
}
