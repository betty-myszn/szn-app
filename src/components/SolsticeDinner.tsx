import Image from "next/image";
import type { ReactNode } from "react";
import { Band } from "@/components/Offer";
import EventBookingForm from "@/components/EventBookingForm";
import { getEvent } from "@/lib/events";
import { SITE_URL } from "@/lib/site";

// Winter Solstice: A Coven Dinner (Betty, 8 Dec 2026; renamed 13 Dec), the LA coven's next gathering after the
// 5 Dec Baddie Brunch. Opens the LA coven page the way the brunch did (hero = h1). LA, hosted by
// Sublime, Monday 21 Dec, 6:30pm to 9pm, $33 for everyone (seat only, food and drinks paid on the night).
// Venue: The Wolves DTLA, read from `venue` in events.ts.

const SLUG = "winter-solstice-dinner";
const pp = "var(--font-poppins), Poppins, sans-serif";
const button = (bg: string, ink = "#fff") => ({ display: "inline-block", background: bg, color: ink, fontFamily: pp, fontSize: 15, fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase" as const, padding: "20px 32px", border: "2px solid var(--dark)" });
const frame = { border: "2px solid var(--dark)", borderRadius: 18, overflow: "hidden", background: "#fff" } as const;

const TABLE = { src: "/events/solstice/coven-table.jpg", w: 1536, h: 1024, alt: "A candlelit solstice dinner table with crystals, dark roses, velvet and coupe glasses" };
const CLINK = { src: "/events/brunch-mood/glasses-clink.jpg", w: 1067, h: 1600, alt: "Two women clinking glasses of bubbles" };

const GETS = [
  ["🖤", "Closing out 2026", "We write down the habits, the fears and the old stories we're done carrying, and leave them in 2026 together on the longest night of the year."],
  ["✨", "Calling in your 2027 out loud", "The amount, the city, the person, the dream, said out loud to a table of baddies who will absolutely hold you to it."],
  ["💞", "Your new baddie besties", "Women who understand your ambitions, celebrate your wins and genuinely want to see you become ridiculously successful. Women who GET ITTTT."],
];

/** Dinner questions, merged into the LA page's FAQ list. */
export const DINNER_FAQS: [string, string][] = [
  ["Do I have to join anything to come to the dinner?", "Not at all, babe. Anyone can grab a $33 seat at Winter Solstice: A Coven Dinner, no membership and nothing to cancel."],
  ["When is Winter Solstice: A Coven Dinner?", "Monday 21st of December, 6:30pm to 9pm, the longest night of the year, hosted by Sublime Luv, our LA Head Baddie."],
  ["Where in LA is it?", "The Wolves, 519 S Spring St in Downtown LA, a gorgeous old-world cocktail bar and restaurant."],
  ["What does the $33 cover?", "Your $33 saves your seat for the night; food and drinks are ordered and paid for on the night."],
];

export default function SolsticeDinner({ afterHero, middle }: { afterHero?: ReactNode; middle?: ReactNode }) {
  const event = getEvent(SLUG);
  if (!event || event.status !== "published") return null;
  const venue = event.venue;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: `${event.title}, in LA`,
    description: event.shortDescription,
    startDate: event.startsAt,
    endDate: "2026-12-21T21:00:00-08:00",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    location: { "@type": "Place", name: venue?.name ?? "Los Angeles", address: { "@type": "PostalAddress", streetAddress: "519 S Spring St", addressLocality: "Los Angeles", addressRegion: "CA", postalCode: "90013", addressCountry: "US" } },
    image: `${SITE_URL}${event.image}`,
    organizer: { "@type": "Organization", name: "MY SZN", url: SITE_URL },
    offers: { "@type": "Offer", price: event.price, priceCurrency: "USD", url: `${SITE_URL}/baddie-coven/la#dinner`, availability: "https://schema.org/InStock" },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section id="dinner" className="px-5 md:px-8 overflow-hidden" style={{ background: "var(--dark)", borderBottom: "var(--border)", paddingTop: 72, paddingBottom: 72, scrollMarginTop: 70 }}>
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-10 lg:gap-14 items-start">
          <div>
            <span className="holo-sticker">🖤 {event.badge}</span>
            <h1 className="display" style={{ fontSize: "clamp(46px, 6.4vw, 88px)", color: "#fff", lineHeight: 0.92, marginTop: 22 }}>
              winter solstice: <span className="pk">a coven dinner.</span>
            </h1>
            <div className="display" style={{ fontSize: "clamp(26px, 3.4vw, 44px)", color: "var(--lav)", lineHeight: 1, marginTop: 10 }}>the longest night, then your brightest year.</div>
            <div style={{ fontFamily: pp, fontWeight: 800, fontSize: 15, letterSpacing: "0.14em", textTransform: "uppercase", color: "#fff", marginTop: 22 }}>The Wolves, DTLA · Monday 21st of December · 6:30pm</div>
            <p style={{ fontFamily: pp, fontSize: "clamp(17px, 2vw, 20px)", lineHeight: 1.35, fontWeight: 800, color: "#fff", margin: "10px 0 0", maxWidth: 560 }}>
              Close out 2026 and call in a BIGGGG F*CKING 2027 with your LA coven.
            </p>
            <p style={{ fontSize: "clamp(16px, 1.9vw, 18px)", lineHeight: 1.6, fontWeight: 600, color: "#fff", margin: "12px 0 0", maxWidth: 560 }}>
              Solstice rituals, manifesting, the best conversations of your year and your new baddie besties, from 6:30pm to 9pm on the longest night of the year, hosted by Sublime, our Head Baddie of LA.
            </p>
            <div className="flex flex-wrap items-stretch gap-3" style={{ marginTop: 24, maxWidth: 560 }}>
              <div style={{ ...frame, padding: "14px 18px", color: "var(--dark)" }}>
                <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.14em", textTransform: "uppercase" }}>your seat</div>
                <div className="display" style={{ fontSize: 44, lineHeight: 1, marginTop: 6 }}>$33</div>
                <div style={{ fontSize: 13, fontWeight: 700, marginTop: 6 }}>your seat; food + drinks on the night</div>
              </div>
              <div style={{ ...frame, padding: "14px 18px", background: "var(--pink)", color: "var(--dark)", flex: "1 1 220px" }}>
                <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.14em", textTransform: "uppercase" }}>📍 the venue</div>
                <div className="display" style={{ fontSize: 26, lineHeight: 1.1, marginTop: 8 }}>The Wolves, DTLA</div>
                <div style={{ fontSize: 13, fontWeight: 700, marginTop: 6 }}>519 S Spring St · <a href={venue?.mapUrl} target="_blank" rel="noopener noreferrer" style={{ color: "var(--dark)", textDecoration: "underline" }}>open the map</a></div>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3" style={{ marginTop: 22 }}>
              <a href="#book" className="no-underline" style={button("var(--pink)")}>save my seat · $33 🖤</a>
            </div>
          </div>
          <div className="relative" style={{ paddingBottom: 120 }}>
            <div style={{ ...frame, transform: "rotate(1.5deg)", marginLeft: "12%", boxShadow: "8px 8px 0 var(--pink)" }}>
              <Image src={TABLE.src} alt={TABLE.alt} width={TABLE.w} height={TABLE.h} priority sizes="(max-width: 1024px) 100vw, 480px" style={{ display: "block", width: "100%", height: "auto" }} />
            </div>
            <div className="absolute" style={{ ...frame, width: "28%", left: 0, bottom: 0, transform: "rotate(-5deg)", boxShadow: "6px 6px 0 var(--lav)" }}>
              <Image src={CLINK.src} alt={CLINK.alt} width={CLINK.w} height={CLINK.h} sizes="240px" style={{ display: "block", width: "100%", height: "auto" }} />
            </div>
            <span className="holo-sticker absolute" style={{ right: 6, bottom: 10, transform: "rotate(3deg)" }}>🥂 come solo, leave with a crew</span>
          </div>
        </div>
      </section>

      {afterHero}

      <Band wide tag="on the longest night" title="what we're doing" accent="together.">
        <p>The winter solstice is the longest night of the year, the moment the light starts coming back, and the Sun moves into Capricorn, the sign of money, status and building something that LASTS. That makes it one of the most powerful nights of the year to decide who you&apos;re becoming in 2027.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4" style={{ marginTop: 22 }}>
          {GETS.map(([e, t, b]) => (
            <div key={t} className="holo-edge" style={{ ...frame, padding: "20px 20px 22px" }}>
              <div style={{ fontSize: 28 }}>{e}</div>
              <div style={{ fontFamily: pp, fontSize: 19, fontWeight: 800, lineHeight: 1.2, margin: "10px 0 6px" }}>{t}</div>
              <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6 }}>{b}</p>
            </div>
          ))}
        </div>
      </Band>

      {middle}

      <section id="book" className="px-5 md:px-8" style={{ background: "var(--dark)", borderTop: "2px solid var(--pink)", paddingTop: 84, paddingBottom: 92, scrollMarginTop: 80 }}>
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          <div>
            <h2 className="display" style={{ fontSize: "clamp(36px, 6vw, 68px)", color: "#fff", lineHeight: 0.98 }}>
              save your seat.
              <br />
              <span className="pk">$33, no membership.</span>
            </h2>
            <div style={{ fontSize: 17, lineHeight: 1.75, color: "#fff", marginTop: 22, fontWeight: 500 }}>
              <p style={{ margin: "0 0 14px", fontWeight: 800 }}>Monday 21st of December, 6:30pm to 9pm at The Wolves, 519 S Spring St, Downtown LA, hosted by Sublime.</p>
              <p style={{ margin: 0 }}>Pop your details in and pay securely with Stripe. Your $33 saves your seat for the night; food and drinks are ordered and paid for on the night. 💜</p>
            </div>
          </div>
          <EventBookingForm
            slug={event.slug}
            cta="SAVE MY SEAT · $33 🖤"
            collectsBirth={event.collectsBirth}
            priceNote="Secure checkout with Stripe · $33 USD one-off ticket"
          />
        </div>
      </section>
    </>
  );
}
