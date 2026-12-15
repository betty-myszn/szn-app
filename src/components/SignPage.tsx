import Link from "next/link";
import Image from "next/image";
import WaitlistForm from "@/components/WaitlistForm";
import type { Metadata } from "next";
import type { SignPageData } from "@/lib/sign-pages";
import { SIGN_LIST_SIGNS, SIGN_LIST_INFO, type SignListSlug } from "@/lib/sign-lists";
import { SITE_URL } from "@/lib/site";
import { BADDIE_SEASON_2027 } from "@/lib/baddie-season-2027";
import { postBySlug, isLive } from "@/lib/blog";
import { SIGN_READING, SIGN_READING_ALL } from "@/lib/sign-pages/shared";
import { placementFor } from "@/lib/sign-pages/placements";
import { PLACEMENT_KEYS } from "@/lib/sign-pages/placement-types";

/** "Aries rising" -> /aries/rising, once that placement page is written. */
function placementHref(slug: string, cardName: string) {
  const key = PLACEMENT_KEYS.find((k) => cardName.toLowerCase().endsWith(k));
  return key && placementFor(slug, key) ? `/${slug}/${key}` : null;
}

// The shared layout for every sign page (/leo first). All the words live in lib/sign-pages.ts.
// Long copy sits inside <details> cards so the page never turns into a wall of text.

export const pp = "var(--font-poppins), Poppins, sans-serif";
export const tag: React.CSSProperties = { fontSize: 11, fontWeight: 800, letterSpacing: "0.16em", textTransform: "uppercase", marginBottom: 14 };
export const h2: React.CSSProperties = { fontFamily: pp, fontSize: "clamp(30px, 5vw, 48px)", fontWeight: 800, letterSpacing: "-1px", lineHeight: 1.02, marginBottom: 18 };
export const card: React.CSSProperties = { background: "#fff", color: "var(--dark)", border: "var(--border)", borderRadius: 18, padding: "20px 20px 18px" };
// The tap-to-open bar that folds the long sections away on a phone.
const fold: React.CSSProperties = { fontFamily: pp, fontWeight: 800, fontSize: 14, letterSpacing: "0.06em", textTransform: "uppercase", cursor: "pointer", border: "var(--border)", borderRadius: 999, padding: "14px 22px", display: "inline-block", background: "#fff", color: "var(--dark)", listStyle: "none" };

export const pill: React.CSSProperties = { fontFamily: pp, fontWeight: 800, fontSize: 14, letterSpacing: "0.06em", textTransform: "uppercase", borderRadius: 999, padding: "14px 22px", display: "inline-block" };

export function Btn({ href, external, children, style }: { href: string; external?: boolean; children: React.ReactNode; style?: React.CSSProperties }) {
  if (external) {
    return <a href={href} target="_blank" rel="noopener noreferrer" className="no-underline" style={{ ...pill, ...style }}>{children}</a>;
  }
  return <Link href={href} className="no-underline" style={{ ...pill, ...style }}>{children}</Link>;
}

/** The sign pictures from the old Cosmic Co site (women for every sign, a lion for Leo), in /public/signs.
 *  Aquarius has none yet, so its hero shows text only. */
const SIGN_IMAGE: Record<string, { w: number; h: number }> = {
  aries: { w: 1200, h: 683 }, taurus: { w: 1200, h: 549 }, gemini: { w: 1200, h: 571 }, cancer: { w: 1200, h: 604 },
  leo: { w: 1200, h: 594 }, virgo: { w: 1200, h: 632 }, libra: { w: 1200, h: 594 }, scorpio: { w: 654, h: 648 },
  sagittarius: { w: 1200, h: 600 }, capricorn: { w: 1200, h: 1200 }, pisces: { w: 1200, h: 1195 },
};

/** Search-facing wording, shared by the metadata, the h1 and the structured data. */
function seoTitle(data: SignPageData) {
  return `${data.name} 2027 Horoscope: Your Big Dates + What They Mean`;
}
function seoDescription(data: SignPageData) {
  return `Your ${data.name} 2027 horoscope: ${data.search}.`;
}

/** The page's metadata, built from its data so every sign page is titled the same way. */
export function signPageMetadata(data: SignPageData): Metadata {
  const title = seoTitle(data);
  const description = seoDescription(data);
  const url = `/${data.slug}`;
  return {
    title,
    description,
    keywords: [`${data.name} 2027 horoscope`, `${data.name} horoscope 2027`, `${data.name} 2027`, `${data.name} rising`, `${data.name} moon`, `${data.name} sun`, `${data.name} venus`],
    alternates: { canonical: url },
    openGraph: { title: `${data.name} 2027 horoscope ${data.glyph}`, description, url, type: "article", images: [{ url: `${url}/opengraph-image`, width: 1200, height: 630, alt: `${data.name} 2027 horoscope on MY SZN` }] },
    twitter: { card: "summary_large_image", title: `${data.name} 2027 horoscope ${data.glyph}`, description },
  };
}

export default function SignPage({ data }: { data: SignPageData }) {
  const lower = data.name.toLowerCase();
  const img = SIGN_IMAGE[data.slug];
  const listSlug = `${data.slug}-list` as SignListSlug;
  const coven = data.offers.find((o) => /coven/i.test(o.name));
  const moreOffers = data.offers.filter((o) => o !== coven);
  const url = `${SITE_URL}/${data.slug}`;
  // Live posts only: season guides are written ahead and publish at the Sun's ingress, and the
  // route revalidates hourly so a guide appears here the day it goes live.
  const reading = [...(SIGN_READING[data.slug] ?? []), ...SIGN_READING_ALL]
    .map((slug) => postBySlug(slug))
    .filter((p): p is NonNullable<typeof p> => !!p && isLive(p));
  // Breadcrumbs give Google the trail; the Article block tells it this is writing about the sign's
  // 2027, dated so "2027 horoscope" searches see it's current.
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: `${data.name} 2027 Horoscope`, item: url },
        ],
      },
      {
        "@type": "Article",
        headline: seoTitle(data),
        description: seoDescription(data),
        url,
        image: `${url}/opengraph-image`,
        datePublished: "2026-12-13",
        dateModified: "2026-12-13",
        about: { "@type": "Thing", name: `${data.name} (astrology)` },
        author: { "@type": "Organization", name: "MY SZN", url: SITE_URL },
        publisher: { "@type": "Organization", name: "MY SZN", url: SITE_URL, logo: { "@type": "ImageObject", url: `${SITE_URL}/icon.png` } },
      },
    ],
  };
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {/* Hero */}
      <section className="px-5 md:px-8 py-16 md:py-24" style={{ background: "var(--dark)", color: "#fff" }}>
        <div className={img ? "max-w-6xl mx-auto" : "max-w-4xl mx-auto"}>
          <div className={img ? "grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 items-center" : undefined}>
          {img && (
            <div className="md:order-last">
              <Image src={`/signs/${data.slug}.jpg`} alt={`${data.name} illustration`} width={img.w} height={img.h} priority sizes="(min-width: 768px) 560px, 100vw" style={{ width: "100%", height: "auto", borderRadius: 18, border: "2px solid #fff", display: "block" }} />
            </div>
          )}
          <div>
          <h1 style={{ fontFamily: pp, fontSize: img ? "clamp(44px, 7vw, 80px)" : "clamp(44px, 9vw, 96px)", fontWeight: 800, letterSpacing: "-2px", lineHeight: 0.95, margin: 0 }}>
            <span style={{ ...tag, display: "block", fontFamily: "inherit", letterSpacing: "0.16em", lineHeight: 1.4, color: "var(--pink)" }}>{data.glyph} {lower} 2027 horoscope · {data.hero.kicker.replace(/^\S+\s+\S+\s+/, "")}</span>
            {data.hero.title} <span className="pk">{data.hero.pink}</span>
          </h1>
          <p style={{ fontSize: "clamp(17px, 2.4vw, 21px)", lineHeight: 1.6, fontWeight: 600, marginTop: 22, maxWidth: 720 }}>{data.hero.body}</p>
          <div className="flex flex-wrap gap-3" style={{ marginTop: 26 }}>
            <a href="#list" className="btn-pink no-underline" style={{ ...pill, color: "var(--dark)" }}>join the {lower} list</a>
            <Btn href={`/baddie-sessions/${data.slug}`} style={{ border: "2px solid #fff", color: "#fff" }}>book {/^[aeiou]/.test(lower) ? "an" : "a"} {lower} session</Btn>
          </div>
          </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3" style={{ marginTop: 30 }}>
            {data.heroDates.map((d) => (
              <div key={d.name} style={{ border: "2px solid #fff", borderRadius: 16, padding: "14px 16px" }}>
                <div style={{ fontFamily: pp, fontWeight: 800, fontSize: 16 }}>{d.emoji} {d.name}</div>
                <div style={{ fontSize: 14, lineHeight: 1.5, marginTop: 4, fontWeight: 700, color: "var(--pink)" }}>{d.when}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The list, straight after the hero: most visitors arrive cold from the sign's Instagram
          account, and the free list is the one thing a stranger says yes to. */}
      <section id="list" className="px-5 md:px-8 py-14 md:py-20" style={{ background: "var(--pink)", borderBottom: "var(--border)", scrollMarginTop: 80 }}>
        <div className="max-w-xl mx-auto">
          <div style={{ ...tag, color: "var(--dark)" }}>💌 free</div>
          <h2 style={{ ...h2, color: "var(--dark)" }}>{data.list.title}</h2>
          <p style={{ fontSize: 16, lineHeight: 1.6, fontWeight: 600, color: "var(--dark)", marginBottom: 22 }}>{data.list.body}</p>
          <div style={{ ...card, padding: 22 }}>
            <WaitlistForm offer={listSlug} submitLabel={`join the ${lower} list`} />
          </div>
        </div>
      </section>

      {/* Banner three: the 2027 guide is the main thing every sign page points to. */}
      <section className="px-5 md:px-8 py-14 md:py-20" style={{ background: "var(--dark)", color: "#fff", borderBottom: "var(--border)" }}>
        <div className="max-w-4xl mx-auto">
          <Link href={BADDIE_SEASON_2027.href} style={{ display: "block", maxWidth: 560, marginBottom: 26 }}>
            <Image src="/coven/baddie-2027-email-hero.jpg" alt="Your 2027 starts now: Betty in pink sequins beside May and August 2027 calendars with the big dates circled" width={1112} height={1000} sizes="(min-width: 768px) 560px, 100vw" style={{ width: "100%", height: "auto", borderRadius: 18, border: "2px solid #fff", display: "block" }} />
          </Link>
          <div style={{ ...tag, color: "var(--pink)" }}>🪐 your 2027 guide</div>
          <h2 style={{ ...h2, color: "#fff" }}>
            {lower}, find out how to <span className="pk">manifest more money</span>, live your best life and what you need to know for 2027.
          </h2>
          <p style={{ fontSize: 17, lineHeight: 1.6, fontWeight: 600, maxWidth: 720, margin: "0 0 18px" }}>
            Your Baddie Season: 2027 reads YOUR whole birth chart and your Human Design, so you know exactly which months are your money months, your love months and your rest months, plus the power dates that are only yours.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2" style={{ marginBottom: 22, maxWidth: 720 }}>
            {["your 12-month astrology forecast", "your personal 2027 power dates", "your manifestation blueprint", "in your inbox within 48 hours"].map((x) => (
              <div key={x} style={{ border: "2px solid #fff", borderRadius: 12, padding: "10px 14px", fontSize: 15, fontWeight: 700 }}>✨ {x}</div>
            ))}
          </div>
          <div className="flex flex-wrap gap-3">
            <Btn href={BADDIE_SEASON_2027.href} style={{ background: "var(--pink)", color: "var(--dark)" }}>get my 2027 guide →</Btn>
            <Btn href={BADDIE_SEASON_2027.report.buyUrl} external style={{ border: "2px solid #fff", color: "#fff" }}>buy it now · ${BADDIE_SEASON_2027.report.priceUsd}</Btn>
          </div>
        </div>
      </section>

      {/* The Coven, kept on show as a slim strip under the guide */}
      {coven && (
        <section className="px-5 md:px-8 py-10 md:py-12" style={{ background: "var(--lav)", borderBottom: "var(--border)" }}>
          <div className="max-w-4xl mx-auto md:flex md:items-center md:gap-8">
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: pp, fontWeight: 800, fontSize: 20 }}>{coven.emoji} {coven.name} <span style={{ fontSize: 14 }}>· {coven.price}</span></div>
              <p style={{ fontSize: 15, lineHeight: 1.55, margin: "8px 0 16px" }}>{coven.body}</p>
            </div>
            <Btn href={coven.href} external={coven.external} style={{ background: "var(--dark)", color: "#fff" }}>{coven.cta}</Btn>
          </div>
        </section>
      )}

      {/* Which Leo are you */}
      <section className="px-5 md:px-8 py-14 md:py-20" style={{ background: "var(--pink)", borderBottom: "var(--border)" }}>
        <div className="max-w-5xl mx-auto">
          <div style={{ ...tag, color: "var(--dark)" }}>{data.glyph} which {lower} are you</div>
          <h2 style={{ ...h2, color: "var(--dark)" }}>{lower} sun, moon, rising + venus.</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {data.placements.map((p) => (
              <details key={p.name} style={{ ...card, padding: "18px 22px" }}>
                <summary style={{ fontFamily: pp, fontWeight: 800, fontSize: 19, cursor: "pointer", lineHeight: 1.3 }}>
                  {p.emoji} {p.name}: <span style={{ fontWeight: 700 }}>{p.line}</span>
                </summary>
                <p style={{ fontSize: 16, lineHeight: 1.6, margin: "12px 0 0" }}>{p.body}</p>
                <p style={{ fontSize: 15, lineHeight: 1.55, margin: "10px 0 0" }}><strong>☀️ at its best:</strong> {p.best}</p>
                <p style={{ fontSize: 15, lineHeight: 1.55, margin: "6px 0 0" }}><strong>🌑 watch for:</strong> {p.watch}</p>
                {placementHref(data.slug, p.name) && (
                  <Link href={placementHref(data.slug, p.name) as string} className="no-underline" style={{ ...pill, background: "var(--dark)", color: "#fff", fontSize: 12, padding: "12px 16px", marginTop: 14 }}>
                    read the full {p.name.toLowerCase()} page →
                  </Link>
                )}
              </details>
            ))}
          </div>
          <p style={{ fontSize: 16, lineHeight: 1.6, fontWeight: 700, color: "var(--dark)", marginTop: 22 }}>
            Not sure where {data.name} sits in your chart?{" "}
            <Link href="/chart" style={{ color: "var(--dark)", textDecoration: "underline" }}>Get your free chart here</Link>, it takes about a minute, babe.
          </p>
        </div>
      </section>

      {/* The year's dates */}
      <section className="px-5 md:px-8 py-14 md:py-20" style={{ background: "#fff", borderBottom: "var(--border)" }}>
        <div className="max-w-4xl mx-auto">
          <div style={{ ...tag, color: "var(--dark)" }}>🗓️ your {lower} year</div>
          <h2 style={{ ...h2, color: "var(--dark)" }}>your {lower} 2027 horoscope: <span className="pk">every big date.</span></h2>
          <details>
          <summary style={fold}>see all {data.dates.length} big dates →</summary>
          <p style={{ fontSize: 15, lineHeight: 1.55, fontWeight: 600, margin: "18px 0 22px" }}>All dates in US Eastern time.</p>
          <div className="grid gap-3">
            {data.dates.map((d) => (
              <div key={d.date + d.title} style={{ ...card, background: d.big ? "var(--dark)" : "#fff", color: d.big ? "#fff" : "var(--dark)" }} className="md:flex md:gap-5">
                <div style={{ fontFamily: pp, fontWeight: 800, fontSize: 15, minWidth: 150, color: d.big ? "var(--pink)" : "var(--dark)", marginBottom: 4 }}>{d.date}</div>
                <div>
                  <div style={{ fontFamily: pp, fontWeight: 800, fontSize: 17, marginBottom: 4 }}>{d.emoji} {d.title}</div>
                  <p style={{ fontSize: 15, lineHeight: 1.55, margin: 0 }}>{d.body}</p>
                </div>
              </div>
            ))}
          </div>
          </details>
        </div>
      </section>

      {/* The eclipse */}
      <section className="px-5 md:px-8 py-14 md:py-20" style={{ background: "var(--dark)", color: "#fff", borderBottom: "var(--border)" }}>
        <div className="max-w-4xl mx-auto">
          <div style={{ ...tag, color: "var(--pink)" }}>{data.feature.kicker}</div>
          <h2 style={{ ...h2, color: "#fff" }}>{data.feature.title} <span className="pk">{data.feature.pink}</span></h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3" style={{ marginBottom: 22 }}>
            {data.feature.facts.map((f) => (
              <div key={f.k} style={{ border: "2px solid var(--pink)", borderRadius: 14, padding: "12px 14px" }}>
                <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--pink)" }}>{f.k}</div>
                <div style={{ fontFamily: pp, fontWeight: 800, fontSize: 15, lineHeight: 1.35, marginTop: 4 }}>{f.v}</div>
              </div>
            ))}
          </div>
          <details>
            <summary style={{ ...fold, background: "transparent", color: "#fff", border: "2px solid #fff" }}>what it means for you →</summary>
            <div style={{ marginTop: 18 }}>
              {data.feature.body.map((b) => (
                <p key={b.slice(0, 24)} style={{ fontSize: 17, lineHeight: 1.65, fontWeight: 500, margin: "0 0 14px", maxWidth: 760 }}>{b}</p>
              ))}
            </div>
          </details>
          <div className="flex flex-wrap gap-3" style={{ marginTop: 18 }}>
            <a href="#list" className="btn-pink no-underline" style={{ ...pill, color: "var(--dark)" }}>{data.feature.cta}</a>
            <Btn href="/chart" style={{ border: "2px solid #fff", color: "#fff" }}>check my degrees</Btn>
          </div>
        </div>
      </section>

      {/* Money, love, style */}
      <section className="px-5 md:px-8 py-14 md:py-20" style={{ background: "var(--lav)", borderBottom: "var(--border)" }}>
        <div className="max-w-5xl mx-auto">
          <div style={{ ...tag, color: "var(--dark)" }}>💸 💘 👗 the {lower} edit</div>
          <h2 style={{ ...h2, color: "var(--dark)" }}>{lower} money, love + style.</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
            {data.themes.map((t) => (
              <details key={t.title} style={card}>
                <summary style={{ cursor: "pointer" }}>
                  <span style={{ fontSize: 26 }} aria-hidden="true">{t.emoji}</span>
                  <span style={{ display: "block", fontFamily: pp, fontWeight: 800, fontSize: 20, marginTop: 6 }}>{t.title}</span>
                  <span style={{ display: "block", fontSize: 15, fontWeight: 700, marginTop: 2 }}>{t.line} <span className="pk">read more</span></span>
                </summary>
                {t.body.map((b) => <p key={b.slice(0, 24)} style={{ fontSize: 15, lineHeight: 1.6, margin: "12px 0 0" }}>{b}</p>)}
                <div style={{ marginTop: 16 }}>
                  <Btn href={t.offer.href} external={t.offer.external} style={{ background: "var(--dark)", color: "#fff", fontSize: 12, padding: "12px 16px" }}>{t.offer.label}</Btn>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* The moves: what she actually does with her 2027 */}
      <section className="px-5 md:px-8 py-14 md:py-20" style={{ background: "var(--dark)", color: "#fff", borderBottom: "var(--border)" }}>
        <div className="max-w-5xl mx-auto">
          <div style={{ ...tag, color: "var(--pink)" }}>🔥 do this, babe</div>
          <h2 style={{ ...h2, color: "#fff" }}>your 2027 <span className="pk">baddie moves.</span></h2>
          <details>
          <summary style={{ ...fold, background: "transparent", color: "#fff", border: "2px solid #fff" }}>see your {data.moves.length} moves →</summary>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4" style={{ marginTop: 18 }}>
            {data.moves.map((m) => (
              <div key={m.title} style={card}>
                <div style={{ fontSize: 28 }} aria-hidden="true">{m.emoji}</div>
                <div style={{ fontFamily: pp, fontWeight: 800, fontSize: 18, margin: "6px 0 8px" }}>{m.title}</div>
                <p style={{ fontSize: 15, lineHeight: 1.6, margin: 0 }}>{m.body}</p>
              </div>
            ))}
          </div>
          </details>
        </div>
      </section>

      {/* Made for Leos */}
      <section className="px-5 md:px-8 py-14 md:py-20" style={{ background: "#fff", borderBottom: "var(--border)" }}>
        <div className="max-w-5xl mx-auto">
          <div style={{ ...tag, color: "var(--dark)" }}>{data.glyph} made for {data.plural.toLowerCase()}</div>
          <h2 style={{ ...h2, color: "var(--dark)" }}>your {lower} <span className="pk">era</span>, with me.</h2>
          <details>
          <summary style={fold}>more ways to work with me →</summary>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4" style={{ marginTop: 18 }}>
            {moreOffers.map((o) => {
              const dark = o.bg === "var(--dark)";
              return (
                <div key={o.name} style={{ ...card, background: o.bg, color: dark ? "#fff" : "var(--dark)", display: "flex", flexDirection: "column" }}>
                  <div style={{ fontSize: 28 }} aria-hidden="true">{o.emoji}</div>
                  <div style={{ fontFamily: pp, fontWeight: 800, fontSize: 19, margin: "6px 0 2px" }}>{o.name}</div>
                  <div style={{ fontSize: 13, fontWeight: 800, letterSpacing: "0.04em", color: dark ? "var(--pink)" : "var(--dark)", marginBottom: 10 }}>{o.price}</div>
                  <p style={{ fontSize: 15, lineHeight: 1.55, margin: "0 0 16px", flex: 1 }}>{o.body}</p>
                  <div>
                    <Btn href={o.href} external={o.external} style={dark ? { background: "var(--pink)", color: "var(--dark)" } : { background: "var(--dark)", color: "#fff" }}>{o.cta}</Btn>
                  </div>
                </div>
              );
            })}
          </div>
          </details>
        </div>
      </section>

      {/* Famous Leos + gift guide */}
      <section className="px-5 md:px-8 py-14 md:py-20" style={{ background: "var(--pink-light)", borderBottom: "var(--border)" }}>
        <div className="max-w-4xl mx-auto">
          <div style={{ ...tag, color: "var(--dark)" }}>🌟 famous {data.plural.toLowerCase()} + more to read</div>
          <h2 style={{ ...h2, color: "var(--dark)" }}>you&apos;re in <span className="pk">good company.</span></h2>
          <div className="flex flex-wrap gap-2">
            {data.famous.map((f) => (
              <div key={f.name} style={{ background: "#fff", border: "var(--border)", borderRadius: 999, padding: "10px 16px" }}>
                <span style={{ fontFamily: pp, fontWeight: 800, fontSize: 15 }}>{f.name}</span>{" "}
                <span style={{ fontSize: 13, fontWeight: 600 }}>{f.born}</span>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4" style={{ marginTop: 28 }}>
            <Link href={`/gift-guide/${data.slug}`} className="no-underline" style={{ ...card, display: "block" }}>
              <div style={{ fontFamily: pp, fontWeight: 800, fontSize: 18 }}>🎁 the {lower} gift guide</div>
              <p style={{ fontSize: 15, lineHeight: 1.55, margin: "6px 0 0" }}>What to buy the {data.name} in your life, or yourself, obviously. <span className="pk" style={{ fontWeight: 800 }}>shop it →</span></p>
            </Link>
            {reading.map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}`} className="no-underline" style={{ ...card, display: "block" }}>
                <div style={{ fontFamily: pp, fontWeight: 800, fontSize: 18 }}>📖 {p.title}</div>
                <p style={{ fontSize: 15, lineHeight: 1.55, margin: "6px 0 0" }}>On the MY SZN blog. <span className="pk" style={{ fontWeight: 800 }}>read it →</span></p>
              </Link>
            ))}
            <Link href={`/seasons/${data.slug}`} className="no-underline" style={{ ...card, display: "block" }}>
              <div style={{ fontFamily: pp, fontWeight: 800, fontSize: 18 }}>{data.glyph} {lower} season</div>
              <p style={{ fontSize: 15, lineHeight: 1.55, margin: "6px 0 0" }}>The themes of {data.name} season for every sign. <span className="pk" style={{ fontWeight: 800 }}>read it →</span></p>
            </Link>
          </div>
        </div>
      </section>

      {/* Every sign's 2027: crawl links between the twelve pages */}
      <section className="px-5 md:px-8 py-12 md:py-16" style={{ background: "#fff", borderBottom: "var(--border)" }}>
        <div className="max-w-5xl mx-auto">
          <div style={{ ...tag, color: "var(--dark)" }}>🔮 every sign</div>
          <h2 style={{ ...h2, color: "var(--dark)", fontSize: "clamp(26px, 4vw, 36px)" }}>2027 horoscopes for <span className="pk">every sign.</span></h2>
          <p style={{ fontSize: 15, lineHeight: 1.55, fontWeight: 600, marginBottom: 18 }}>Check your Moon and rising sign too, babe, because they get their own 2027.</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
            {SIGN_LIST_SIGNS.map((s) => (
              <Link key={s} href={`/${s}`} className="no-underline" style={{ border: "var(--border)", borderRadius: 12, padding: "10px 12px", fontFamily: pp, fontWeight: 800, fontSize: 14, color: s === data.slug ? "#fff" : "var(--dark)", background: s === data.slug ? "var(--dark)" : "#fff" }}>
                {SIGN_LIST_INFO[s].glyph} {SIGN_LIST_INFO[s].name} 2027
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Affirmation */}
      <section className="px-5 md:px-8 py-14 md:py-20 text-center" style={{ background: "var(--dark)" }}>
        <p className="max-w-2xl mx-auto" style={{ fontFamily: pp, fontSize: "clamp(24px, 4vw, 36px)", fontWeight: 800, color: "#fff", lineHeight: 1.3, letterSpacing: "-0.5px", margin: "0 auto" }}>
          &ldquo;{data.affirmation}&rdquo;
        </p>
      </section>

    </main>
  );
}
