import Link from "next/link";
import WaitlistForm from "@/components/WaitlistForm";
import type { SignPageData } from "@/lib/sign-pages";
import type { OfferSlug } from "@/lib/offers";

// The shared layout for every sign page (/leo first). All the words live in lib/sign-pages.ts.
// Long copy sits inside <details> cards so the page never turns into a wall of text.

const pp = "var(--font-poppins), Poppins, sans-serif";
const tag: React.CSSProperties = { fontSize: 11, fontWeight: 800, letterSpacing: "0.16em", textTransform: "uppercase", marginBottom: 14 };
const h2: React.CSSProperties = { fontFamily: pp, fontSize: "clamp(30px, 5vw, 48px)", fontWeight: 800, letterSpacing: "-1px", lineHeight: 1.02, marginBottom: 18 };
const card: React.CSSProperties = { background: "#fff", color: "var(--dark)", border: "var(--border)", borderRadius: 18, padding: "20px 20px 18px" };
const pill: React.CSSProperties = { fontFamily: pp, fontWeight: 800, fontSize: 14, letterSpacing: "0.06em", textTransform: "uppercase", borderRadius: 999, padding: "14px 22px", display: "inline-block" };

function Btn({ href, external, children, style }: { href: string; external?: boolean; children: React.ReactNode; style?: React.CSSProperties }) {
  if (external) {
    return <a href={href} target="_blank" rel="noopener noreferrer" className="no-underline" style={{ ...pill, ...style }}>{children}</a>;
  }
  return <Link href={href} className="no-underline" style={{ ...pill, ...style }}>{children}</Link>;
}

export default function SignPage({ data, listSlug }: { data: SignPageData; listSlug: OfferSlug }) {
  const lower = data.name.toLowerCase();
  return (
    <main>
      {/* Hero */}
      <section className="px-5 md:px-8 py-16 md:py-24" style={{ background: "var(--dark)", color: "#fff" }}>
        <div className="max-w-4xl mx-auto">
          <div style={{ ...tag, color: "var(--pink)" }}>{data.hero.kicker}</div>
          <h1 style={{ fontFamily: pp, fontSize: "clamp(44px, 9vw, 96px)", fontWeight: 800, letterSpacing: "-2px", lineHeight: 0.95, margin: 0 }}>
            {data.hero.title} <span className="pk">{data.hero.pink}</span>
          </h1>
          <p style={{ fontSize: "clamp(17px, 2.4vw, 21px)", lineHeight: 1.6, fontWeight: 600, marginTop: 22, maxWidth: 720 }}>{data.hero.body}</p>
          <div className="flex flex-wrap gap-3" style={{ marginTop: 26 }}>
            <a href="#list" className="btn-pink no-underline" style={{ ...pill, color: "var(--dark)" }}>join the {lower} list</a>
            <Btn href={`/baddie-sessions/${data.slug}`} style={{ border: "2px solid #fff", color: "#fff" }}>book a {lower} session</Btn>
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

      {/* Which Leo are you */}
      <section className="px-5 md:px-8 py-14 md:py-20" style={{ background: "var(--pink)", borderBottom: "var(--border)" }}>
        <div className="max-w-5xl mx-auto">
          <div style={{ ...tag, color: "var(--dark)" }}>{data.glyph} which {lower} are you</div>
          <h2 style={{ ...h2, color: "var(--dark)" }}>your {lower} placement.</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {data.placements.map((p) => (
              <details key={p.name} style={{ ...card, padding: "18px 22px" }}>
                <summary style={{ fontFamily: pp, fontWeight: 800, fontSize: 19, cursor: "pointer", lineHeight: 1.3 }}>
                  {p.emoji} {p.name}: <span style={{ fontWeight: 700 }}>{p.line}</span>
                </summary>
                <p style={{ fontSize: 16, lineHeight: 1.6, margin: "12px 0 0" }}>{p.body}</p>
                <p style={{ fontSize: 15, lineHeight: 1.55, margin: "10px 0 0" }}><strong>☀️ at its best:</strong> {p.best}</p>
                <p style={{ fontSize: 15, lineHeight: 1.55, margin: "6px 0 0" }}><strong>🌑 watch for:</strong> {p.watch}</p>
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
          <h2 style={{ ...h2, color: "var(--dark)" }}>every big {lower} date of <span className="pk">2027.</span></h2>
          <p style={{ fontSize: 15, lineHeight: 1.55, fontWeight: 600, marginBottom: 22 }}>All dates in US Eastern time.</p>
          <div className="grid gap-3">
            {data.dates.map((d) => (
              <div key={d.title} style={{ ...card, background: d.big ? "var(--dark)" : "#fff", color: d.big ? "#fff" : "var(--dark)" }} className="md:flex md:gap-5">
                <div style={{ fontFamily: pp, fontWeight: 800, fontSize: 15, minWidth: 150, color: d.big ? "var(--pink)" : "var(--dark)", marginBottom: 4 }}>{d.date}</div>
                <div>
                  <div style={{ fontFamily: pp, fontWeight: 800, fontSize: 17, marginBottom: 4 }}>{d.emoji} {d.title}</div>
                  <p style={{ fontSize: 15, lineHeight: 1.55, margin: 0 }}>{d.body}</p>
                </div>
              </div>
            ))}
          </div>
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
          {data.feature.body.map((b) => (
            <p key={b.slice(0, 24)} style={{ fontSize: 17, lineHeight: 1.65, fontWeight: 500, margin: "0 0 14px", maxWidth: 760 }}>{b}</p>
          ))}
          <div className="flex flex-wrap gap-3" style={{ marginTop: 18 }}>
            <a href="#list" className="btn-pink no-underline" style={{ ...pill, color: "var(--dark)" }}>get the eclipse first</a>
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

      {/* Made for Leos */}
      <section className="px-5 md:px-8 py-14 md:py-20" style={{ background: "#fff", borderBottom: "var(--border)" }}>
        <div className="max-w-5xl mx-auto">
          <div style={{ ...tag, color: "var(--dark)" }}>👑 made for {lower}s</div>
          <h2 style={{ ...h2, color: "var(--dark)" }}>your {lower} <span className="pk">era</span>, with me.</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {data.offers.map((o) => {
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
        </div>
      </section>

      {/* Famous Leos + gift guide */}
      <section className="px-5 md:px-8 py-14 md:py-20" style={{ background: "var(--pink-light)", borderBottom: "var(--border)" }}>
        <div className="max-w-4xl mx-auto">
          <div style={{ ...tag, color: "var(--dark)" }}>🌟 famous {lower}s</div>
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
            <Link href={`/seasons/${data.slug}`} className="no-underline" style={{ ...card, display: "block" }}>
              <div style={{ fontFamily: pp, fontWeight: 800, fontSize: 18 }}>{data.glyph} {lower} season</div>
              <p style={{ fontSize: 15, lineHeight: 1.55, margin: "6px 0 0" }}>The themes of {data.name} season for every sign. <span className="pk" style={{ fontWeight: 800 }}>read it →</span></p>
            </Link>
          </div>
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
          <h2 style={{ ...h2, color: "var(--dark)" }}>{data.list.title}</h2>
          <p style={{ fontSize: 16, lineHeight: 1.6, fontWeight: 600, color: "var(--dark)", marginBottom: 22 }}>{data.list.body}</p>
          <div style={{ ...card, padding: 22 }}>
            <WaitlistForm offer={listSlug} submitLabel={`join the ${lower} list`} />
          </div>
        </div>
      </section>
    </main>
  );
}
