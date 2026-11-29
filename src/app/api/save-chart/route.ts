import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { checkAndRecordRate, clientIp } from "@/lib/rate-limit";
import { calculateChart } from "@/lib/astrology";
import { calculateHumanDesign } from "@/lib/human-design";
import { encodeBirthData } from "@/lib/url-params";
import { syncContactToSolstral } from "@/lib/solstral";
import { sendBrevoEmail } from "@/lib/email/brevo";
import { orderEmailHtml } from "@/lib/order-details";
import { SITE_URL } from "@/lib/site";
import type { BirthData } from "@/types/chart";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// "Save my charts" on the free results page. There is no account behind a free chart, so saving
// means emailing her a permanent link: /results rebuilds both charts (astrology and Human Design)
// from the birth details in its URL, on any device. Both charts are recalculated here from the birth
// details rather than trusting signs sent by the browser, so the email can never say something the
// link won't show. She also joins the free chart list in Solstral, same as the form's email box.

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function parseBirth(raw: unknown): BirthData | null {
  if (!raw || typeof raw !== "object") return null;
  const b = raw as Record<string, unknown>;
  const loc = (b.location ?? {}) as Record<string, unknown>;
  const str = (v: unknown, max = 200) => (typeof v === "string" && v.trim() && v.length <= max ? v.trim() : null);
  const name = str(b.name, 80);
  const dob = str(b.dateOfBirth, 10);
  const time = str(b.birthTime, 5);
  const placeName = str(loc.placeName);
  const city = str(loc.city);
  const country = str(loc.country);
  const timezone = str(loc.timezone, 64);
  const lat = Number(loc.latitude);
  const lng = Number(loc.longitude);
  if (!name || !dob || !time || !placeName || !city || !country || !timezone) return null;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dob) || !/^\d{2}:\d{2}$/.test(time)) return null;
  if (!Number.isFinite(lat) || !Number.isFinite(lng) || Math.abs(lat) > 90 || Math.abs(lng) > 180) return null;
  return {
    name,
    dateOfBirth: dob,
    birthTime: time,
    birthTimeApproximate: b.birthTimeApproximate === true,
    location: { placeName, city, country, latitude: lat, longitude: lng, timezone },
  };
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254)
    return NextResponse.json({ error: "That email doesn't look quite right, babe" }, { status: 400 });

  const birth = parseBirth(body?.birthData);
  if (!birth) return NextResponse.json({ error: "We lost your birth details, make your chart again and save it from there" }, { status: 400 });

  const admin = createAdminClient();
  const { allowed } = await checkAndRecordRate(admin, {
    bucket: "save-chart", email, ip: clientIp(request), emailLimit: 5, ipLimit: 20, windowMinutes: 60,
  });
  if (!allowed) return NextResponse.json({ error: "Too many tries, give it a minute" }, { status: 429 });

  let big3 = "";
  let hdLine = "";
  try {
    const chart = calculateChart(birth);
    const sign = (id: string) => chart.planets?.find((p) => p.id === id)?.sign;
    big3 = [sign("sun") && `${sign("sun")} Sun`, sign("moon") && `${sign("moon")} Moon`, chart.houses?.[0]?.sign && `${chart.houses[0].sign} Rising`]
      .filter(Boolean)
      .join(", ");
  } catch (e) {
    console.error("save-chart: astrology calc failed", e instanceof Error ? e.message : e);
  }
  try {
    const hd = calculateHumanDesign(birth);
    hdLine = `${hd.type}, ${hd.profile} profile, ${hd.authorityLabel}${/authority/i.test(hd.authorityLabel) ? "" : " authority"}`;
  } catch (e) {
    console.error("save-chart: human design calc failed", e instanceof Error ? e.message : e);
  }

  const url = `${SITE_URL}/results?${encodeBirthData(birth)}`;
  const first = esc(birth.name.split(/\s+/)[0] ?? "");
  const summary = [big3 && `<strong>Your birth chart:</strong> ${esc(big3)}`, hdLine && `<strong>Your Human Design:</strong> ${esc(hdLine)}`]
    .filter(Boolean)
    .join("<br>");

  const html = orderEmailHtml({
    eyebrow: "☉ ◈ your charts, saved",
    headline: `both of your charts, <span style="color:#FF2D87;">saved.</span>`,
    footer: `my szn · You&apos;re getting this because you saved your free charts at itsmyszn.com.`,
    bodyHtml: `<p style="margin:0 0 16px;font-weight:700;">Hiii ${first ? `${first}, ` : ""}my love 💜</p>
<p style="margin:0 0 16px;">Here they are, saved for you. Tap the button any time, on your phone or your laptop, and your birth chart and your Human Design open right back up, exactly as you made them, with nothing to log into.</p>
${summary ? `<p style="margin:0 0 16px;">${summary}</p>` : ""}
<table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 16px;"><tr><td style="background:#1a1a1a;"><a href="${url}" style="display:inline-block;padding:16px 26px;font-family:Poppins,Arial,sans-serif;font-size:14px;font-weight:800;letter-spacing:1.5px;text-transform:uppercase;color:#ffffff;text-decoration:none;">open my charts</a></td></tr></table>
<p style="margin:0 0 16px;">Star this email so you can always find it, because this link IS your chart, and I&apos;d hate for you to lose it.</p>
<p style="margin:0 0 16px;">Want me to show you what all of it means for your money, your love life and the year you&apos;re about to have? That&apos;s what the <a href="${SITE_URL}/baddie-coven" style="color:#1a1a1a;font-weight:700;">Bad B*tch Coven</a> is for.</p>`,
  });

  const r = await sendBrevoEmail({
    to: { email, name: birth.name },
    subject: "Your birth chart + Human Design, saved 💜",
    htmlContent: html,
  });

  void syncContactToSolstral({ email, name: birth.name, list: "Free birthchart generator" }).then((s) => {
    if (!s.ok) console.error("save-chart: solstral sync failed", s.error);
  });

  if (!r.ok) {
    console.error("save-chart: email FAILED", r.error);
    return NextResponse.json({ error: "That didn't send, try again in a sec" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
