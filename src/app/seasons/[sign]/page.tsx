import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { SEASON_PAGES, SEASON_SLUGS, seasonYear } from "@/lib/season-pages";
import { replayForSign } from "@/lib/workshops";
import { OG_IMAGE } from "@/lib/site";
import { JOIN_CTA } from "@/lib/cta";
import SagSeasonGuide from "@/components/SagSeasonGuide";

const pp = "var(--font-poppins), Poppins, sans-serif";

// Twelve static pages, built once rather than rendered per request. "Aries season" and friends are
// seasonal search spikes, so these have to be individually indexable and fast off the mark.
export function generateStaticParams() {
  return SEASON_SLUGS.map((sign) => ({ sign }));
}

// Only the twelve real signs exist. Anything else 404s rather than being rendered on demand, which
// stops junk URLs becoming thin indexable pages.
export const dynamicParams = false;

// Re-rendered daily so the year in the title rolls over on its own once a season ends.
export const revalidate = 86400;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ sign: string }>;
}): Promise<Metadata> {
  const { sign } = await params;
  const season = SEASON_PAGES[sign.toLowerCase()];
  if (!season) return {};

  // "[Sign] SZN" first: the "szn" searches are the ones this site already ranks on page 1 for.
  const year = seasonYear(season.dates);
  const title = `${season.name} SZN ${year}: Dates + What It Means For You`;
  const description = `When is ${season.name} szn? ${season.name} season ${year} runs ${season.dates.replace(" - ", " to ")}. What ${season.name} szn means, the energy it brings and how to work with it in your own chart.`;
  const url = `/seasons/${sign.toLowerCase()}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${season.name} Szn, ${season.vibe}`,
      description,
      url,
      type: "article",
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: `${season.name} Szn, ${season.vibe}`,
      description,
      images: [OG_IMAGE.url],
    },
  };
}

export default async function SeasonPage({
  params,
}: {
  params: Promise<{ sign: string }>;
}) {
  const { sign } = await params;
  const slug = sign.toLowerCase();
  const season = SEASON_PAGES[slug];

  if (!season) notFound();

  const allSeasons = Object.entries(SEASON_PAGES);

  // This season's own workshop replay, if one has been uploaded. Shown as a locked thumbnail that
  // clicks through to the members-only vault, so the class is showcased here without giving the
  // full recording away on a public page.
  const replay = replayForSign(slug);
  // The workshop's own cover, never a YouTube thumbnail: a thumbnail URL carries the video id, and
  // this is a public page, so it would hand the members-only replay to anyone reading the HTML.
  const replayThumb = replay?.hasReplay ? replay.coverImage ?? null : null;

  // The two questions people actually search ("when is X szn", "what does X szn mean"), answered in
  // the first lines of the page and in FAQ structured data.
  const year = seasonYear(season.dates);
  const whenAnswer = `${season.name} szn, also called ${season.name} season, runs from ${season.dates.replace(" - ", " to ")} every year, while the Sun is in ${season.name}. The exact start can shift by a day from year to year.`;
  const meanAnswer = `${season.name} szn is the stretch of the year when the Sun is in ${season.name}, ${/^[aeiou]/i.test(season.element) ? "an" : "a"} ${season.element.toLowerCase()} sign, so the energy for everyone turns toward ${season.theme.toLowerCase()}. ${season.vibe}`;

  // Breadcrumbs give Google the hierarchy for the SERP trail; the Article block tells it this page
  // is writing about a topic rather than another sales page.
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://itsmyszn.com" },
          { "@type": "ListItem", position: 2, name: "Zodiac Seasons", item: "https://itsmyszn.com/seasons" },
          { "@type": "ListItem", position: 3, name: `${season.name} Season`, item: `https://itsmyszn.com/seasons/${slug}` },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          { "@type": "Question", name: `When is ${season.name} szn?`, acceptedAnswer: { "@type": "Answer", text: whenAnswer } },
          { "@type": "Question", name: `What does ${season.name} szn mean?`, acceptedAnswer: { "@type": "Answer", text: meanAnswer } },
        ],
      },
      {
        "@type": "Article",
        headline: `${season.name} Season: ${season.dates}`,
        description: season.intro,
        about: { "@type": "Thing", name: `${season.name} zodiac season` },
        publisher: { "@type": "Organization", name: "MY SZN", url: "https://itsmyszn.com" },
      },
    ],
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <section className="px-8 py-16 md:py-24" style={{ background: "var(--dark)" }}>
        <div className="max-w-3xl mx-auto text-center">
          <div style={{ fontSize: 48, marginBottom: 16 }} aria-hidden="true">{season.emoji}</div>
          <div className="tag mb-4">{season.dates} &middot; {season.element}</div>
          <h1 style={{
            fontFamily: pp, fontSize: "clamp(36px, 6vw, 60px)", fontWeight: 800,
            color: "#fff", lineHeight: 1.05, letterSpacing: "-2px", marginBottom: 16,
          }}>
            {season.name} <span style={{ color: season.color }}>szn.</span>
          </h1>
          <p style={{
            fontFamily: pp, fontSize: 20, fontWeight: 800, color: "#fff",
            marginBottom: 12,
          }}>
            {season.vibe}
          </p>
          <p style={{
            fontSize: 11, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase",
            color: season.color,
          }}>
            {season.theme}
          </p>
        </div>
      </section>

      {/* Quick answers to "when is X szn" and "what does X szn mean" */}
      <section className="px-8 pt-14" aria-label={`${season.name} szn questions`}>
        <div className="max-w-2xl mx-auto grid grid-cols-1 md:grid-cols-2" style={{ gap: 18 }}>
          <div style={{ border: "var(--border)", borderRadius: 18, padding: "20px 22px", background: "var(--lav-light)" }}>
            <h2 style={{ fontFamily: pp, fontSize: 20, fontWeight: 800, margin: "0 0 8px", color: "var(--dark)" }}>When is {season.name} szn?</h2>
            <p style={{ fontSize: 15, lineHeight: 1.7, margin: 0, color: "var(--dark)" }}>{whenAnswer}</p>
          </div>
          <div style={{ border: "var(--border)", borderRadius: 18, padding: "20px 22px", background: "var(--pink-light)" }}>
            <h2 style={{ fontFamily: pp, fontSize: 20, fontWeight: 800, margin: "0 0 8px", color: "var(--dark)" }}>What does {season.name} szn mean?</h2>
            <p style={{ fontSize: 15, lineHeight: 1.7, margin: 0, color: "var(--dark)" }}>{meanAnswer}</p>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="px-8 py-16 md:py-24">
        <div className="max-w-2xl mx-auto">
          <p style={{ fontSize: 17, lineHeight: 2.0, color: "var(--dark)" }}>
            {season.intro}
          </p>
        </div>
      </section>

      {/* What we cover */}
      <section className="px-8 py-16 md:py-24" style={{ background: season.bg, borderTop: "var(--border)", borderBottom: "var(--border)" }}>
        <div className="max-w-3xl mx-auto">
          <div className="tag mb-6 text-center">inside {season.name.toLowerCase()} szn</div>
          <h2 style={{
            fontFamily: pp, fontSize: "clamp(26px, 4vw, 36px)", fontWeight: 800,
            letterSpacing: "-1px", lineHeight: 1.15, textAlign: "center", marginBottom: 32,
          }}>
            What we cover in the <span style={{ color: season.color }}>{season.name} szn</span> workshop.
          </h2>

          <p style={{ fontSize: 15, lineHeight: 1.9, color: "var(--dark)", marginBottom: 28 }}>
            {season.workshop}
          </p>

          {replayThumb && (
            <div style={{ marginBottom: 28 }}>
              <Link
                href="/events/replays"
                aria-label={`Watch the ${season.name} season class replay inside MY SZN`}
                style={{
                  display: "block",
                  position: "relative",
                  width: "100%",
                  aspectRatio: "16 / 9",
                  border: "var(--border)",
                  background: `#000 url("${replayThumb}") center / cover no-repeat`,
                  overflow: "hidden",
                }}
              >
                {/* darkening layer so the play button and lock label stay legible over any frame */}
                <span style={{ position: "absolute", inset: 0, background: "rgba(20,10,40,0.35)" }} aria-hidden="true" />
                {/* play button */}
                <span
                  aria-hidden="true"
                  style={{
                    position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)",
                    width: 74, height: 74, borderRadius: "50%", background: "var(--pink)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    boxShadow: "0 6px 24px rgba(0,0,0,0.4)",
                  }}
                >
                  <span style={{ borderStyle: "solid", borderWidth: "13px 0 13px 22px", borderColor: "transparent transparent transparent #fff", marginLeft: 5 }} />
                </span>
                {/* members badge */}
                <span
                  style={{
                    position: "absolute", top: 14, left: 14,
                    fontSize: 10, fontWeight: 800, letterSpacing: "0.12em", textTransform: "uppercase",
                    color: "#2E1C63", background: "#fff", padding: "5px 11px",
                  }}
                >
                  ✦ members only
                </span>
              </Link>
              <p style={{ fontSize: 13, lineHeight: 1.8, color: "var(--dark)", marginTop: 12 }}>
                The full replay of this class is saved inside MY SZN.{" "}
                <Link href="/events/replays" className="pk" style={{ fontWeight: 700 }}>
                  Join to watch it back any time.
                </Link>
              </p>
            </div>
          )}

          <div className="p-6 md:p-8" style={{ background: "#fff", border: "var(--border)" }}>
            <ul style={{ margin: 0, paddingLeft: 20 }}>
              {season.bullets.map((b) => (
                <li key={b} style={{ fontSize: 14, lineHeight: 1.8, color: "var(--dark)", marginBottom: 8 }}>
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {slug === "sagittarius" && <SagSeasonGuide />}

      {/* Affirmation */}
      <section className="px-8 py-16 md:py-20 text-center" style={{ background: "var(--dark)" }}>
        <div className="max-w-2xl mx-auto">
          <p style={{
            fontFamily: pp, fontSize: "clamp(24px, 4vw, 36px)", fontWeight: 800,
            color: "#fff", lineHeight: 1.3, letterSpacing: "-0.5px",
          }}>
            &ldquo;{season.affirmation}&rdquo;
          </p>
        </div>
      </section>

      {/* Waitlist CTA */}
      <section className="px-8 py-16 md:py-24 text-center" style={{ background: "var(--pink-light)", borderBottom: "var(--border)" }}>
        <div className="max-w-xl mx-auto">
          <div style={{
            fontSize: 11, fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase",
            color: "var(--pink)", marginBottom: 20,
          }}>
            founding members
          </div>
          <h2 style={{
            fontFamily: pp, fontSize: "clamp(24px, 4vw, 32px)", fontWeight: 800,
            letterSpacing: "-0.8px", lineHeight: 1.15, marginBottom: 16,
          }}>
            Experience {season.name} szn inside <span className="pk">MY SZN.</span>
          </h2>
          <p style={{ fontSize: 14, lineHeight: 1.8, color: "var(--dark)", maxWidth: 420, margin: "0 auto 28px" }}>
            Lock in for three months and read this season against your own chart, with a private 1:1 with Betty every month and group coaching every season. Applications are open now for the founding cohort.
          </p>
          <div className="flex justify-center">
            <Link href={JOIN_CTA.href} className="btn-pink no-underline" style={{ padding: "16px 36px" }}>
              {JOIN_CTA.label}
            </Link>
          </div>
        </div>
      </section>

      {/* Browse other seasons */}
      <section className="px-8 py-16 md:py-20">
        <div className="max-w-5xl mx-auto">
          <div className="tag mb-6 text-center">explore every season</div>
          <h2 style={{
            fontFamily: pp, fontSize: "clamp(24px, 4vw, 32px)", fontWeight: 800,
            letterSpacing: "-0.8px", lineHeight: 1.15, textAlign: "center", marginBottom: 32,
          }}>
            Every season has something to <span className="pk">teach you.</span>
          </h2>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
            {allSeasons.map(([key, s]) => (
              <Link
                key={key}
                href={`/seasons/${key}`}
                className="no-underline"
                title={`${s.name} season, ${s.dates}`}
                style={{
                  display: "block", padding: 12, textAlign: "center",
                  background: slug === key ? "var(--dark)" : s.bg,
                  border: "var(--border)",
                  transition: "opacity 0.15s",
                }}
              >
                <div style={{ fontSize: 20, marginBottom: 4 }} aria-hidden="true">{s.emoji}</div>
                <div style={{
                  fontSize: 10, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase",
                  color: slug === key ? "#fff" : "var(--dark)", marginBottom: 2,
                }}>
                  {s.name}
                </div>
                <div style={{ fontSize: 11, color: slug === key ? "var(--pink)" : s.color, fontWeight: 600 }}>
                  {s.theme}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
