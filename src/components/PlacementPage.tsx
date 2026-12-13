import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import WaitlistForm from "@/components/WaitlistForm";
import { Btn, pp, tag, h2, card } from "@/components/SignPage";
import type { SignPageData } from "@/lib/sign-pages";
import { PLACEMENT_KEYS, PLACEMENT_LABEL, type PlacementKey, type PlacementPageData } from "@/lib/sign-pages/placement-types";
import { placementFor, writtenPlacements } from "@/lib/sign-pages/placements";
import { SIGN_LIST_SIGNS, SIGN_LIST_INFO, type SignListSlug } from "@/lib/sign-lists";
import { SITE_URL } from "@/lib/site";
import { BADDIE_SEASON_2027 } from "@/lib/baddie-season-2027";

// One full page per sign per placement: /aries/sun, /aries/moon, /aries/rising, /aries/venus.
// The words live in lib/sign-pages/placements/<sign>.ts. Each card on the sign page links here.

const title = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
/** "Aries Sun", "Aries Rising": the search phrase. */
export const placementName = (sign: SignPageData, key: PlacementKey) => `${sign.name} ${title(PLACEMENT_LABEL[key].word)}`;

function seoTitle(sign: SignPageData, key: PlacementKey) {
  return `${placementName(sign, key)} Meaning: Light, Shadow, Love, Money + 2027`;
}

export function placementMetadata(sign: SignPageData, key: PlacementKey): Metadata {
  const data = placementFor(sign.slug, key);
  if (!data) return {};
  const name = placementName(sign, key);
  const url = `/${sign.slug}/${key}`;
  return {
    title: seoTitle(sign, key),
    description: data.search,
    keywords: [`${name.toLowerCase()}`, `${name.toLowerCase()} meaning`, `${name.toLowerCase()} traits`, `${name.toLowerCase()} woman`, `${name.toLowerCase()} 2027`, `${name.toLowerCase()} in love`, `${name.toLowerCase()} shadow`],
    alternates: { canonical: url },
    openGraph: { title: `${name} ${sign.glyph}`, description: data.search, url, type: "article", images: [{ url: `/${sign.slug}/opengraph-image`, width: 1200, height: 630, alt: `${name} on MY SZN` }] },
    twitter: { card: "summary_large_image", title: `${name} ${sign.glyph}`, description: data.search },
  };
}


function Cards({ items, dark }: { items: { title: string; body: string; fix?: string }[]; dark?: boolean }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {items.map((c) => (
        <div key={c.title} style={{ ...card, ...(dark ? { background: "var(--dark)", color: "#fff", border: "2px solid var(--pink)" } : {}) }}>
          <div style={{ fontFamily: pp, fontWeight: 800, fontSize: 19, lineHeight: 1.25, marginBottom: 8 }}>{c.title}</div>
          <p style={{ fontSize: 16, lineHeight: 1.6, margin: 0 }}>{c.body}</p>
          {c.fix && (
            <p style={{ fontSize: 15, lineHeight: 1.55, margin: "12px 0 0" }}>
              <strong style={{ color: "var(--pink)" }}>✨ the glow up:</strong> {c.fix}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}

export default function PlacementPage({ sign, placement }: { sign: SignPageData; placement: PlacementKey }) {
  const data = placementFor(sign.slug, placement) as PlacementPageData;
  const label = PLACEMENT_LABEL[placement];
  const name = placementName(sign, placement);
  const lower = name.toLowerCase();
  const signLower = sign.name.toLowerCase();
  const url = `${SITE_URL}/${sign.slug}/${placement}`;
  const others = PLACEMENT_KEYS.filter((k) => k !== placement && !!placementFor(sign.slug, k));
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: `${sign.name} 2027 Horoscope`, item: `${SITE_URL}/${sign.slug}` },
          { "@type": "ListItem", position: 3, name, item: url },
        ],
      },
      {
        "@type": "Article",
        headline: seoTitle(sign, placement),
        description: data.search,
        url,
        image: `${SITE_URL}/${sign.slug}/opengraph-image`,
        datePublished: "2026-12-13",
        dateModified: "2026-12-13",
        about: { "@type": "Thing", name: `${name} (astrology)` },
        author: { "@type": "Organization", name: "MY SZN", url: SITE_URL },
        publisher: { "@type": "Organization", name: "MY SZN", url: SITE_URL, logo: { "@type": "ImageObject", url: `${SITE_URL}/icon.png` } },
      },
    ],
  };
  const session = sign.offers[0];
  const reports = sign.offers.slice(1, 4);

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <section className="px-5 md:px-8 py-16 md:py-24" style={{ background: "var(--dark)", color: "#fff" }}>
        <div className="max-w-4xl mx-auto">
          <Link href={`/${sign.slug}`} className="no-underline" style={{ fontSize: 14, fontWeight: 800, color: "#fff", textDecoration: "underline" }}>← every {signLower} placement</Link>
          <h1 style={{ fontFamily: pp, fontSize: "clamp(44px, 9vw, 96px)", fontWeight: 800, letterSpacing: "-2px", lineHeight: 0.95, margin: "22px 0 0" }}>
            <span style={{ ...tag, display: "block", fontFamily: "inherit", lineHeight: 1.4, color: "var(--pink)" }}>{sign.glyph} {label.emoji} {lower} meaning</span>
            {lower} <span className="pk">baddie.</span>
          </h1>
          <p style={{ fontFamily: pp, fontSize: "clamp(20px, 3vw, 26px)", fontWeight: 800, lineHeight: 1.3, marginTop: 18, color: "var(--pink)" }}>{data.line}</p>
          <p style={{ fontSize: "clamp(17px, 2.4vw, 20px)", lineHeight: 1.6, fontWeight: 600, marginTop: 14, maxWidth: 720 }}>{data.intro}</p>
          <div className="flex flex-wrap gap-3" style={{ marginTop: 26 }}>
            <Btn href={`/${sign.slug}/${placement}#list`} style={{ background: "var(--pink)", color: "var(--dark)" }}>join the {signLower} list</Btn>
            <Btn href={`/baddie-sessions/${sign.slug}`} style={{ border: "2px solid #fff", color: "#fff" }}>book {/^[aeiou]/.test(signLower) ? "an" : "a"} {signLower} session</Btn>
          </div>
          <div className="flex flex-wrap gap-2" style={{ marginTop: 26 }}>
            {["know", "light", "shadow", "business", "money", "life", "manifesting", "2027"].map((s) => (
              <a key={s} href={`#${s}`} className="no-underline" style={{ border: "2px solid #fff", borderRadius: 999, padding: "6px 14px", fontSize: 13, fontWeight: 800, color: "#fff" }}>{s}</a>
            ))}
          </div>
        </div>
      </section>

      {/* What you need to know */}
      <section id="know" className="px-5 md:px-8 py-14 md:py-20" style={{ background: "#fff", borderBottom: "var(--border)", scrollMarginTop: 80 }}>
        <div className="max-w-5xl mx-auto">
          <div style={{ ...tag, color: "var(--dark)" }}>🔮 read this first</div>
          <h2 style={{ ...h2, color: "var(--dark)" }}>what you need to know <span className="pk">about yourself.</span></h2>
          <Cards items={data.know} />
        </div>
      </section>

      {/* The light */}
      <section id="light" className="px-5 md:px-8 py-14 md:py-20" style={{ background: "var(--pink)", borderBottom: "var(--border)", scrollMarginTop: 80 }}>
        <div className="max-w-5xl mx-auto">
          <div style={{ ...tag, color: "var(--dark)" }}>☀️ the good</div>
          <h2 style={{ ...h2, color: "var(--dark)" }}>your light.</h2>
          <Cards items={data.light} />
        </div>
      </section>

      {/* The shadow */}
      <section id="shadow" className="px-5 md:px-8 py-14 md:py-20" style={{ background: "var(--dark)", color: "#fff", borderBottom: "var(--border)", scrollMarginTop: 80 }}>
        <div className="max-w-5xl mx-auto">
          <div style={{ ...tag, color: "var(--pink)" }}>🌑 the bad, and the way through it</div>
          <h2 style={{ ...h2, color: "#fff" }}>your <span className="pk">shadow.</span></h2>
          <Cards items={data.shadow} dark />
        </div>
      </section>

      {/* Business */}
      <section id="business" className="px-5 md:px-8 py-14 md:py-20" style={{ background: "var(--lav)", borderBottom: "var(--border)", scrollMarginTop: 80 }}>
        <div className="max-w-4xl mx-auto">
          <div style={{ ...tag, color: "var(--dark)" }}>💼 how you work</div>
          <h2 style={{ ...h2, color: "var(--dark)" }}>{lower} in business.</h2>
          {data.business.body.map((b) => (
            <p key={b.slice(0, 24)} style={{ fontSize: 17, lineHeight: 1.65, fontWeight: 500, color: "var(--dark)", margin: "0 0 14px", maxWidth: 760 }}>{b}</p>
          ))}
          <div style={{ fontFamily: pp, fontWeight: 800, fontSize: 17, color: "var(--dark)", margin: "18px 0 10px" }}>you thrive as:</div>
          <div className="flex flex-wrap gap-2">
            {data.business.fits.map((f) => (
              <span key={f} style={{ background: "#fff", border: "var(--border)", borderRadius: 999, padding: "8px 14px", fontSize: 15, fontWeight: 700, color: "var(--dark)" }}>{f}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Money, its own thing */}
      <section id="money" className="px-5 md:px-8 py-14 md:py-20" style={{ background: "#fff", borderBottom: "var(--border)", scrollMarginTop: 80 }}>
        <div className="max-w-4xl mx-auto">
          <div style={{ ...tag, color: "var(--dark)" }}>💸 how money finds you</div>
          <h2 style={{ ...h2, color: "var(--dark)" }}>{lower} <span className="pk">money.</span></h2>
          <p style={{ fontSize: 17, lineHeight: 1.65, fontWeight: 500, margin: "0 0 20px", maxWidth: 760 }}>{data.money}</p>
          <Btn href="/reports/rich-btch-rising" style={{ background: "var(--dark)", color: "#fff" }}>read my whole money chart · $111</Btn>
        </div>
      </section>

      {/* Life */}
      <section id="life" className="px-5 md:px-8 py-14 md:py-20" style={{ background: "var(--pink-light)", borderBottom: "var(--border)", scrollMarginTop: 80 }}>
        <div className="max-w-5xl mx-auto">
          <div style={{ ...tag, color: "var(--dark)" }}>💘 love, friends + home</div>
          <h2 style={{ ...h2, color: "var(--dark)" }}>{lower} in life.</h2>
          <Cards items={data.life} />
        </div>
      </section>

      {/* Manifesting */}
      <section id="manifesting" className="px-5 md:px-8 py-14 md:py-20" style={{ background: "var(--dark)", color: "#fff", borderBottom: "var(--border)", scrollMarginTop: 80 }}>
        <div className="max-w-4xl mx-auto">
          <div style={{ ...tag, color: "var(--pink)" }}>🪄 how you call it in</div>
          <h2 style={{ ...h2, color: "#fff" }}>how {/^[aeiou]/.test(lower) ? "an" : "a"} {lower} <span className="pk">manifests.</span></h2>
          <p style={{ fontSize: 17, lineHeight: 1.65, fontWeight: 500, margin: "0 0 22px", maxWidth: 760 }}>{data.manifest.body}</p>
          <div className="grid gap-3">
            {data.manifest.steps.map((s, i) => (
              <div key={s.slice(0, 24)} style={{ ...card, display: "flex", gap: 14, alignItems: "flex-start" }}>
                <div style={{ fontFamily: pp, fontWeight: 800, fontSize: 22, color: "var(--pink)", minWidth: 28 }}>{i + 1}</div>
                <p style={{ fontSize: 16, lineHeight: 1.6, margin: 0 }}>{s}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2027 */}
      <section id="2027" className="px-5 md:px-8 py-14 md:py-20" style={{ background: "#fff", borderBottom: "var(--border)", scrollMarginTop: 80 }}>
        <div className="max-w-4xl mx-auto">
          <div style={{ ...tag, color: "var(--dark)" }}>🗓️ your year</div>
          <h2 style={{ ...h2, color: "var(--dark)" }}>{lower} <span className="pk">2027.</span></h2>
          {data.year.map((b) => (
            <p key={b.slice(0, 24)} style={{ fontSize: 17, lineHeight: 1.65, fontWeight: 500, margin: "0 0 14px", maxWidth: 760 }}>{b}</p>
          ))}
          <p style={{ fontSize: 15, lineHeight: 1.55, fontWeight: 600, margin: "4px 0 22px" }}>All dates in US Eastern time.</p>
          <div style={{ ...card, background: "var(--pink)" }}>
            <div style={{ fontFamily: pp, fontWeight: 800, fontSize: 20, marginBottom: 6 }}>this is every {lower}&apos;s year. your report has YOURS.</div>
            <p style={{ fontSize: 16, lineHeight: 1.6, margin: "0 0 16px" }}>Your personalised 2027 report reads the whole year from YOUR birth chart and your Human Design: your money months, your love months, your rest months and the power dates that are only yours, in your inbox within 48 hours.</p>
            <div className="flex flex-wrap gap-3">
              <Btn href={BADDIE_SEASON_2027.report.buyUrl} external style={{ background: "var(--dark)", color: "#fff" }}>get my 2027 report · ${BADDIE_SEASON_2027.report.priceUsd}</Btn>
              <Btn href={`/${sign.slug}`} style={{ background: "#fff", color: "var(--dark)", border: "var(--border)" }}>every {signLower} date of 2027</Btn>
            </div>
          </div>
        </div>
      </section>

      {/* Offers */}
      <section className="px-5 md:px-8 py-14 md:py-20" style={{ background: "var(--lav)", borderBottom: "var(--border)" }}>
        <div className="max-w-5xl mx-auto">
          <div style={{ ...tag, color: "var(--dark)" }}>{sign.glyph} go deeper, with me</div>
          <h2 style={{ ...h2, color: "var(--dark)" }}>your {lower} is one piece. <span className="pk">let&apos;s read all of you.</span></h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[session, ...reports].map((o) => {
              const dark = o.bg === "var(--dark)";
              return (
                <div key={o.name} style={{ ...card, background: dark ? "var(--dark)" : "#fff", color: dark ? "#fff" : "var(--dark)", display: "flex", flexDirection: "column" }}>
                  <div style={{ fontFamily: pp, fontWeight: 800, fontSize: 19 }}>{o.emoji} {o.name}</div>
                  <div style={{ fontSize: 13, fontWeight: 800, color: dark ? "var(--pink)" : "var(--dark)", margin: "2px 0 10px" }}>{o.price}</div>
                  <p style={{ fontSize: 15, lineHeight: 1.55, margin: "0 0 16px", flex: 1 }}>{o.body}</p>
                  <div><Btn href={o.href} external={o.external} style={dark ? { background: "var(--pink)", color: "var(--dark)" } : { background: "var(--dark)", color: "#fff" }}>{o.cta}</Btn></div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* More placements: the rest of this sign, then this placement in every sign */}
      <section className="px-5 md:px-8 py-12 md:py-16" style={{ background: "#fff", borderBottom: "var(--border)" }}>
        <div className="max-w-5xl mx-auto">
          <div style={{ ...tag, color: "var(--dark)" }}>{sign.glyph} the rest of your chart</div>
          <h2 style={{ ...h2, color: "var(--dark)", fontSize: "clamp(26px, 4vw, 36px)" }}>more {signLower} <span className="pk">placements.</span></h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3" style={{ marginBottom: 26 }}>
            {others.map((k) => (
              <Link key={k} href={`/${sign.slug}/${k}`} className="no-underline" style={{ ...card, display: "block" }}>
                <div style={{ fontFamily: pp, fontWeight: 800, fontSize: 18 }}>{PLACEMENT_LABEL[k].emoji} {placementName(sign, k).toLowerCase()}</div>
                <p style={{ fontSize: 14, lineHeight: 1.5, margin: "6px 0 0" }}>{placementFor(sign.slug, k)?.line} <span className="pk" style={{ fontWeight: 800 }}>read it →</span></p>
              </Link>
            ))}
          </div>
          <div style={{ fontFamily: pp, fontWeight: 800, fontSize: 18, marginBottom: 10 }}>{label.emoji} {label.word} in every sign</div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
            {SIGN_LIST_SIGNS.filter((s) => !!placementFor(s, placement)).map((s) => (
              <Link key={s} href={`/${s}/${placement}`} className="no-underline" style={{ border: "var(--border)", borderRadius: 12, padding: "10px 12px", fontFamily: pp, fontWeight: 800, fontSize: 14, color: s === sign.slug ? "#fff" : "var(--dark)", background: s === sign.slug ? "var(--dark)" : "#fff" }}>
                {SIGN_LIST_INFO[s].glyph} {SIGN_LIST_INFO[s].name} {label.word}
              </Link>
            ))}
          </div>
          <p style={{ fontSize: 16, lineHeight: 1.6, fontWeight: 700, marginTop: 22 }}>
            Not sure what your Moon, rising or Venus is?{" "}
            <Link href="/chart" style={{ color: "var(--dark)", textDecoration: "underline" }}>Get your free chart here</Link>, it takes about a minute, babe.
          </p>
        </div>
      </section>

      {/* Affirmation */}
      <section className="px-5 md:px-8 py-14 md:py-20 text-center" style={{ background: "var(--dark)" }}>
        <p className="max-w-2xl mx-auto" style={{ fontFamily: pp, fontSize: "clamp(24px, 4vw, 36px)", fontWeight: 800, color: "#fff", lineHeight: 1.3, letterSpacing: "-0.5px", margin: "0 auto" }}>
          &ldquo;{data.affirmation}&rdquo;
        </p>
      </section>

      {/* The list */}
      <section id="list" className="px-5 md:px-8 py-14 md:py-20" style={{ background: "var(--pink)", scrollMarginTop: 80 }}>
        <div className="max-w-xl mx-auto">
          <div style={{ ...tag, color: "var(--dark)" }}>💌 free</div>
          <h2 style={{ ...h2, color: "var(--dark)" }}>{sign.list.title}</h2>
          <p style={{ fontSize: 16, lineHeight: 1.6, fontWeight: 600, color: "var(--dark)", marginBottom: 22 }}>{sign.list.body}</p>
          <div style={{ ...card, padding: 22 }}>
            <WaitlistForm offer={`${sign.slug}-list` as SignListSlug} submitLabel={`join the ${signLower} list`} />
          </div>
        </div>
      </section>
    </main>
  );
}

/** Everything a sign's app/<sign>/[placement]/page.tsx needs, so each route file is three lines. */
export function placementRoute(sign: SignPageData) {
  return {
    generateStaticParams: () => writtenPlacements(sign.slug).map((placement) => ({ placement })),
    generateMetadata: async ({ params }: { params: Promise<{ placement: string }> }) => {
      const { placement } = await params;
      return placementMetadata(sign, placement as PlacementKey);
    },
    Page: async ({ params }: { params: Promise<{ placement: string }> }) => {
      const { placement } = await params;
      if (!placementFor(sign.slug, placement as PlacementKey)) notFound();
      return <PlacementPage sign={sign} placement={placement as PlacementKey} />;
    },
  };
}

