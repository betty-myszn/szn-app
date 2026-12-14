import Image from "next/image";
import { Band } from "@/components/Offer";
import EventBookingForm from "@/components/EventBookingForm";
import { getEvent } from "@/lib/events";
import { SITE_URL } from "@/lib/site";

// The 2027 Manifestation Brunch (Betty, 8 Dec 2026): part workshop, part brunch, printed 2027 guide. LA, Sunday 10 Jan 2027, Bacari Silver Lake,
// Betty there in person, $88 (was $111; the guide is shown as worth $111, Betty 14 Dec). Sits on the LA coven page under the Solstice dinner (#brunch-2027).
// Time TBC: once startsAt is set in events.ts, swap the "time TBC" box for the real time.

// One component, two cities (Betty, 8 Dec 2026: "nyc manifestation brunch same one for the following
// saturday too"). NYC venue + time are TBC: when they're set, fill in its CITY entry and events.ts.
type City = { side: { src: string; w: number; h: number; alt: string }; page: string; dateLine: string; day: string; boxLabel: string; boxTitle: string; boxNote: string; where: string; startDate: string; place: Record<string, unknown> };
const CITY: Record<string, City> = {
  "manifest-2027-brunch": {
    side: { src: "/events/bacari/patio-fire-pit.jpg", w: 1600, h: 1066, alt: "The Bacari Silver Lake patio, with a fire pit, string lights and bistro tables under the trees" },
    page: "/baddie-coven/la", dateLine: "LA · Sunday 10th of January · Bacari Silver Lake", day: "Sunday 10th of January at Bacari Silver Lake",
    boxLabel: "⏰ time TBC", boxTitle: "sunday brunch at bacari", boxNote: "we'll email you the exact time the moment it's locked in",
    where: "Bacari Silver Lake", startDate: "2027-01-10",
    place: { "@type": "Place", name: "Bacari Silver Lake", address: { "@type": "PostalAddress", streetAddress: "3626 Sunset Blvd", addressLocality: "Los Angeles", addressRegion: "CA", postalCode: "90026", addressCountry: "US" } },
  },
  "manifest-2027-brunch-nyc": {
    side: { src: "/events/brunch-mood/pink-round-table.jpg", w: 1600, h: 1066, alt: "A round pink brunch table laid with plates, toast and coffee" },
    page: "/baddie-coven/nyc", dateLine: "NYC · Saturday 16th of January · Fandi Mata, Williamsburg", day: "Saturday 16th of January at Fandi Mata in Williamsburg",
    boxLabel: "⏰ time TBC", boxTitle: "saturday brunch at fandi mata", boxNote: "we'll email you the exact time the moment it's locked in",
    where: "Fandi Mata", startDate: "2027-01-16",
    place: { "@type": "Place", name: "Fandi Mata", address: { "@type": "PostalAddress", streetAddress: "74 Bayard St", addressLocality: "Brooklyn", addressRegion: "NY", addressCountry: "US" } },
  },
};
const pp = "var(--font-poppins), Poppins, sans-serif";
const button = (bg: string, ink = "#fff") => ({ display: "inline-block", background: bg, color: ink, fontFamily: pp, fontSize: 15, fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase" as const, padding: "20px 32px", border: "2px solid var(--dark)" });
const frame = { border: "2px solid var(--dark)", borderRadius: 18, overflow: "hidden", background: "#fff" } as const;
const birthNote = "Your 2027 guide is written from YOUR chart, so I need your birth details. They stay private and are only used for your guide. 🔒";

// Betty, 14 Dec 2026: her pink-suit photo as a third picture in the hero.
const BETTY = { src: "/betty-founder.png", w: 1102, h: 1362, alt: "Betty Andrews, your host, in a pink suit" };
const TOAST = { src: "/events/brunch-mood/women-toasting.jpg", w: 1600, h: 1066, alt: "A table of women clinking pink cocktails together at brunch" };

const GETS = [
  ["📖", "Your own printed 2027 guide, worth $111", "Betty writes it from YOUR birth chart: where 2027 is lighting up your life, your money, your love life and the months to go BIG, printed and waiting for you at the table."],
  ["🪐", "How to work with astrology in 2027", "The big planet moves of the year and what they mean for YOU, explained in plain English by Betty, so you know exactly when to push, when to rest and when to go all in."],
  ["✨", "Manifesting your 2027", "Journaling, scripting and saying your 2027 out loud, so you walk out with the year already written and a table of baddies holding you to it."],
  ["🖤", "Shadow work", "Clearing the fears, the old stories and the \"who do I think I am\" that keep you playing small, so none of it follows you into 2027."],
  ["💞", "Your new baddie besties", "Women who get your ambitions, cheer every win and want to see you become ridiculously successful, around one table with you."],
  ["💖", "Betty, in person", "A whole morning with Betty at the table, answering your questions about your chart and your BIGGGG F*CKING LIFE."],
];

export const BRUNCH_2027_FAQS: [string, string][] = [
  ["Is Betty really there for the 2027 Manifestation Brunch?", "YESSS, in person. She's flying in for it on Sunday 10th of January at Bacari Silver Lake."],
  ["Why do you need my birth details for the brunch?", "Betty writes your printed 2027 guide from YOUR chart, so she needs your birth date, time and place. They're stored privately and only used for your guide."],
];

export const BRUNCH_2027_NYC_FAQS: [string, string][] = [
  ["Is Betty really there for the NYC 2027 Manifestation Brunch?", "YESSS, in person. She's flying in for it on Saturday 16th of January at Fandi Mata in Williamsburg, and everyone who books gets the exact time by email the moment it's locked in."],
  ["Why do you need my birth details for the brunch?", "Betty writes your printed 2027 guide from YOUR chart, so she needs your birth date, time and place. They're stored privately and only used for your guide."],
];

export default function ManifestBrunch2027({ slug = "manifest-2027-brunch" }: { slug?: string }) {
  const event = getEvent(slug);
  const c = CITY[slug];
  if (!event || event.status !== "published" || !c) return null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.title,
    description: event.shortDescription,
    startDate: c.startDate,
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    location: c.place,
    image: `${SITE_URL}${event.image}`,
    organizer: { "@type": "Organization", name: "MY SZN", url: SITE_URL },
    offers: { "@type": "Offer", price: event.price, priceCurrency: "USD", url: `${SITE_URL}${c.page}#brunch-2027`, availability: "https://schema.org/InStock" },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section id="brunch-2027" className="px-5 md:px-8 overflow-hidden" style={{ background: "var(--pink)", borderBottom: "var(--border)", paddingTop: 72, paddingBottom: 72, scrollMarginTop: 70 }}>
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-10 lg:gap-14 items-start">
          <div>
            <span className="holo-sticker">🪩 {event.badge}</span>
            <h2 className="display" style={{ fontSize: "clamp(42px, 6vw, 80px)", color: "var(--dark)", lineHeight: 0.92, marginTop: 22 }}>
              the 2027 <span style={{ color: "#fff" }}>manifestation brunch.</span>
            </h2>
            <div style={{ fontFamily: pp, fontWeight: 800, fontSize: 15, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--dark)", marginTop: 22 }}>{c.dateLine}</div>
            <p style={{ fontFamily: pp, fontSize: "clamp(17px, 2vw, 20px)", lineHeight: 1.35, fontWeight: 800, color: "var(--dark)", margin: "10px 0 0", maxWidth: 560 }}>
              Part workshop, part brunch, with Betty in person: manifesting, astrology, shadow work, new besties and your own 2027 guide printed and waiting for you.
            </p>
            <p style={{ fontSize: "clamp(16px, 1.9vw, 18px)", lineHeight: 1.6, fontWeight: 600, color: "var(--dark)", margin: "12px 0 0", maxWidth: 560 }}>
              A morning of manifesting, astrology and brunch to make 2027 the BIGGEST year of your life so far, with your own 2027 astrology guide written from YOUR birth chart, printed and waiting for you at the table.
            </p>
            <div className="flex flex-wrap items-stretch gap-3" style={{ marginTop: 24, maxWidth: 560 }}>
              <div style={{ ...frame, padding: "14px 18px", color: "var(--dark)" }}>
                <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.14em", textTransform: "uppercase" }}>your seat</div>
                <div className="display" style={{ fontSize: 44, lineHeight: 1, marginTop: 6 }}>$88</div>
                <div style={{ fontSize: 13, fontWeight: 700, marginTop: 6 }}>includes your 2027 guide, worth $111</div>
              </div>
              <div style={{ ...frame, padding: "14px 18px", background: "var(--dark)", color: "#fff", flex: "1 1 220px" }}>
                <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--pink)" }}>{c.boxLabel}</div>
                <div className="display" style={{ fontSize: 26, lineHeight: 1.1, marginTop: 8 }}>{c.boxTitle}</div>
                <div style={{ fontSize: 13, fontWeight: 700, marginTop: 6 }}>{c.boxNote}</div>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3" style={{ marginTop: 22 }}>
              <a href="#book-2027" className="no-underline" style={button("var(--dark)")}>grab my seat · $88 🪩</a>
            </div>
          </div>
          <div className="relative" style={{ paddingBottom: 150 }}>
            <div style={{ ...frame, transform: "rotate(1.5deg)", marginLeft: "6%", boxShadow: "8px 8px 0 var(--dark)" }}>
              <Image src={TOAST.src} alt={TOAST.alt} width={TOAST.w} height={TOAST.h} sizes="(max-width: 1024px) 100vw, 580px" style={{ display: "block", width: "100%", height: "auto" }} />
            </div>
            <div className="absolute" style={{ ...frame, width: "44%", left: 0, bottom: 0, transform: "rotate(-5deg)", boxShadow: "6px 6px 0 var(--dark)" }}>
              <Image src={c.side.src} alt={c.side.alt} width={c.side.w} height={c.side.h} sizes="260px" style={{ display: "block", width: "100%", height: "auto" }} />
            </div>
            <div className="absolute" style={{ ...frame, width: "34%", right: 0, bottom: -20, transform: "rotate(4deg)", boxShadow: "6px 6px 0 var(--dark)" }}>
              <Image src={BETTY.src} alt={BETTY.alt} width={BETTY.w} height={BETTY.h} sizes="220px" style={{ display: "block", width: "100%", height: "auto" }} />
            </div>
          </div>
        </div>
      </section>

      <Band wide tag="the timing" title="why capricorn season" accent="is the time.">
        <p>Capricorn is the sign of goals, money, status and building things that LAST, so its season is when the whole year gets planned. The Sun is in Capricorn until the 20th of January, and the New Moon in Capricorn on the 7th of January is the first new moon of 2027, one of the most powerful moments of the year to set goals you&apos;ll actually keep. Both brunches land in the days right after it, which makes them the perfect time to write your 2027 and start building it.</p>
      </Band>

      <Band wide tag="every baddie at the table gets" title="what's waiting" accent="for you.">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4" style={{ marginTop: 22 }}>
          {GETS.map(([e, t, b]) => (
            <div key={t} className="holo-edge" style={{ ...frame, padding: "20px 20px 22px" }}>
              <div style={{ fontSize: 28 }}>{e}</div>
              <div style={{ fontFamily: pp, fontSize: 19, fontWeight: 800, lineHeight: 1.2, margin: "10px 0 6px" }}>{t}</div>
              <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6 }}>{b}</p>
            </div>
          ))}
        </div>
        {event.venue && (
          <p style={{ marginTop: 20 }}>
            <strong>📍 {event.venue.name}, {event.venue.address}.</strong>{" "}
            <a href={event.venue.mapUrl} target="_blank" rel="noopener noreferrer" style={{ color: "var(--dark)", fontWeight: 800, textDecoration: "underline" }}>open the map</a>
          </p>
        )}
      </Band>

      <section id="book-2027" className="px-5 md:px-8" style={{ background: "var(--dark)", borderTop: "2px solid var(--pink)", paddingTop: 84, paddingBottom: 92, scrollMarginTop: 80 }}>
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          <div>
            <h2 className="display" style={{ fontSize: "clamp(36px, 6vw, 68px)", color: "#fff", lineHeight: 0.98 }}>
              grab your seat.
              <br />
              <span className="pk">$88, with betty.</span>
            </h2>
            <div style={{ fontSize: 17, lineHeight: 1.75, color: "#fff", marginTop: 22, fontWeight: 500 }}>
              <p style={{ margin: "0 0 14px", fontWeight: 800 }}>{c.day}: part workshop, part brunch, your printed 2027 guide (worth $111) and Betty, in person.</p>
              <p style={{ margin: 0 }}>Pop your details in, pay securely with Stripe and Betty starts writing your 2027 guide from your chart. 💜</p>
            </div>
          </div>
          <EventBookingForm
            slug={event.slug}
            cta="GRAB MY SEAT · $88 🪩"
            collectsBirth={event.collectsBirth}
            birthNote={birthNote}
            priceNote="Secure checkout with Stripe · $88 USD one-off ticket"
          />
        </div>
      </section>
    </>
  );
}
