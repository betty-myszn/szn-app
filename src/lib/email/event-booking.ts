import { sendBrevoEmail, type BrevoSendResult } from "@/lib/email/brevo";
import { adminRecipients } from "@/lib/email/admin-notify";
import { SITE_URL } from "@/lib/site";
import type { CosmicEvent } from "@/lib/events";

// The "you're booked" email for a paid event, sent by the Stripe webhook. The workshop time is
// only printed once startsAt is set in events.ts; until then it promises the details by email.

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// The in-person version: where we meet instead of a joining link, no replay, no report deadline.
// `member` is a free LA coven seat rather than a paid ticket.
function irlBookingHtml(event: CosmicEvent, firstName: string, member: boolean): { subject: string; html: string } {
  const url = `${SITE_URL}${event.href ?? `/events/${event.slug}`}`;
  const greeting = firstName ? `Hiii ${esc(firstName)}, my love` : "Hiii my love";
  const v = event.venue;
  const calendarUrl = event.startsAt
    ? `https://calendar.google.com/calendar/render?${new URLSearchParams({
        action: "TEMPLATE",
        text: event.title,
        dates: [0, 2].map((h) => new Date(new Date(event.startsAt!).getTime() + h * 3600_000).toISOString().replace(/[-:]|\.\d{3}/g, "")).join("/"),
        details: `${event.subtitle}. ${url}`,
        ...(v ? { location: `${v.name}, ${v.address}` } : {}),
      }).toString()}`
    : "";
  const link = "color:#1a1a1a;font-weight:700;text-decoration:underline;";
  const girls = event.timezoneLabel === "New York" ? "NYC girls" : "LA girls";
  const opener = member
    ? `Your free LA coven seat is saved for ${event.title}, and I am SOOOO excited for you to meet your ${girls}.`
    : `You're IN for ${event.title}, and I am SOOOO excited for you to meet your ${girls}.`;
  const rest = event.bookingNotes ?? [];
  const whenBlock = `<p style="margin:0 0 16px;"><strong>When: ${esc(event.dateLabel)}</strong>${v ? `<br><strong>Where: ${esc(v.name)}, ${esc(v.address)}</strong><br><a href="${v.mapUrl}" style="${link}">Open the map 📍</a>` : ""}${calendarUrl ? ` · <a href="${calendarUrl}" style="${link}">Add it to my calendar 📅</a>` : ""}</p>`;
  const html = `<!doctype html><html><body style="margin:0;padding:0;background:#ffffff;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#ffffff;">
<tr><td align="center" style="padding:24px 12px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;border:2px solid #1a1a1a;">
<tr><td style="background:#FF2D87;padding:32px 28px;font-family:Poppins,Arial,sans-serif;">
<div style="font-size:11px;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:#ffffff;">${esc(event.title)}</div>
<div style="font-size:34px;font-weight:800;line-height:1.05;color:#1a1a1a;margin-top:14px;letter-spacing:-1px;">${member ? "your seat is saved, baddie 🌴" : "you're booked, baddie 🪩"}</div>
</td></tr>
${event.image ? `<tr><td style="padding:0;border-top:2px solid #1a1a1a;"><a href="${url}"><img src="${SITE_URL}${event.image}" width="556" alt="${esc(event.imageAlt ?? event.title)}" style="display:block;width:100%;height:auto;border:0;"></a></td></tr>` : ""}
<tr><td style="padding:30px 28px;font-family:Arial,sans-serif;font-size:16px;line-height:1.7;color:#1a1a1a;">
<p style="margin:0 0 16px;font-weight:700;">${greeting} 💜</p>
<p style="margin:0 0 16px;">${esc(opener)}</p>
${whenBlock}
${rest.map((p) => `<p style="margin:0 0 16px;">${esc(p)}</p>`).join("\n")}
<p style="margin:24px 0 0;"><a href="${url}" style="display:inline-block;background:#1a1a1a;color:#ffffff;text-decoration:none;font-family:Poppins,Arial,sans-serif;font-weight:800;font-size:13px;letter-spacing:2px;text-transform:uppercase;padding:16px 28px;">see the event</a></p>
<p style="margin:28px 0 0;">Love,<br><strong>Betty</strong> 🪩</p>
</td></tr>
<tr><td style="background:#1a1a1a;padding:18px 28px;font-family:Arial,sans-serif;font-size:12px;color:#ffffff;">my<span style="color:#FF2D87;">szn</span> · You're getting this because you booked an event at itsmyszn.com.</td></tr>
</table></td></tr></table></body></html>`;
  return { subject: member ? `Your seat is saved for ${event.title} 🌴` : `You're booked for ${event.title} 🪩`, html };
}

export function eventBookingHtml(event: CosmicEvent, firstName: string, bookedAt = new Date(), member = false): { subject: string; html: string } {
  if (event.kind === "irl") return irlBookingHtml(event, firstName, member);
  const url = `${SITE_URL}/events/${event.slug}`;
  const reportWhen = event.reportBy && bookedAt < new Date(event.reportBy.bookBefore)
    ? `lands in your inbox by ${event.reportBy.label}, the day before we go live,`
    : "lands in your inbox before we go live,";
  const greeting = firstName ? `Hiii ${esc(firstName)}, my love` : "Hiii my love";
  // The UK time only; every other city lives on the event page (#times). The calendar link opens in
  // her own timezone.
  const calendarUrl = event.startsAt
    ? `https://calendar.google.com/calendar/render?${new URLSearchParams({
        action: "TEMPLATE",
        text: event.title,
        dates: [0, 2].map((h) => new Date(new Date(event.startsAt!).getTime() + h * 3600_000).toISOString().replace(/[-:]|\.\d{3}/g, "")).join("/"),
        details: `${event.subtitle}. Your joining link comes by email before we go live. ${url}`,
      }).toString().replace("%2F", "/")}`
    : "";
  const link = "color:#1a1a1a;font-weight:700;text-decoration:underline;";
  const whenBlock = event.startsAt
    ? `<p style="margin:0 0 16px;"><strong>When: ${esc(event.dateLabel)}</strong><br><a href="${url}#times" style="${link}">See the time in your city</a> · <a href="${calendarUrl}" style="${link}">Add it to my calendar 📅</a><br>Your joining link comes by email before we go live.</p>`
    : `<p style="margin:0 0 16px;">${esc(`When: ${event.dateLabel}. The exact time and your joining link land in this inbox the moment they're locked in.`)}</p>`;
  const body = [
    `You're IN for ${event.title}, ${event.subtitle}${event.edition ? `, ${event.edition}` : ""}, and I am SOOOO excited to make money magic with you.`,
    `Your personalised astrology report is being written from your birth chart right now, and it ${reportWhen} so you can sit with it, highlight it and come in already knowing what this Full Moon is lighting up for you.`,
    event.joinUrl ? `Join here: ${event.joinUrl}` : "",
    "Can't make it live? The full replay comes to you after the workshop, so you can do the whole experience in your own time.",
  ].filter(Boolean);
  const html = `<!doctype html><html><body style="margin:0;padding:0;background:#ffffff;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#ffffff;">
<tr><td align="center" style="padding:24px 12px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;border:2px solid #1a1a1a;">
<tr><td style="background:#FF2D87;padding:32px 28px;font-family:Poppins,Arial,sans-serif;">
<div style="font-size:11px;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:#ffffff;">${esc(event.title)}</div>
<div style="font-size:34px;font-weight:800;line-height:1.05;color:#1a1a1a;margin-top:14px;letter-spacing:-1px;">you're booked, baddie 🌕💸</div>
</td></tr>
${event.image ? `<tr><td style="padding:0;border-top:2px solid #1a1a1a;"><a href="${url}"><img src="${SITE_URL}${event.image}" width="556" alt="${esc(event.imageAlt ?? event.title)}" style="display:block;width:100%;height:auto;border:0;"></a></td></tr>` : ""}
<tr><td style="padding:30px 28px;font-family:Arial,sans-serif;font-size:16px;line-height:1.7;color:#1a1a1a;">
<p style="margin:0 0 16px;font-weight:700;">${greeting} 💜</p>
${body.slice(0, 2).map((p) => `<p style="margin:0 0 16px;">${esc(p)}</p>`).join("\n")}
${whenBlock}
${body.slice(2).map((p) => `<p style="margin:0 0 16px;">${esc(p)}</p>`).join("\n")}
<p style="margin:24px 0 0;"><a href="${url}" style="display:inline-block;background:#1a1a1a;color:#ffffff;text-decoration:none;font-family:Poppins,Arial,sans-serif;font-weight:800;font-size:13px;letter-spacing:2px;text-transform:uppercase;padding:16px 28px;">see the event</a></p>
<p style="margin:28px 0 0;">Love,<br><strong>Betty</strong> 🪩</p>
</td></tr>
<tr><td style="background:#1a1a1a;padding:18px 28px;font-family:Arial,sans-serif;font-size:12px;color:#ffffff;">my<span style="color:#FF2D87;">szn</span> · You're getting this because you booked an event at itsmyszn.com.</td></tr>
</table></td></tr></table></body></html>`;
  return { subject: `You're booked for ${event.title} 🌕💸`, html };
}

export async function sendEventBookingConfirmation(event: CosmicEvent, email: string, name: string, member = false): Promise<BrevoSendResult> {
  const { subject, html } = eventBookingHtml(event, name.split(" ")[0] ?? "", new Date(), member);
  return sendBrevoEmail({ to: { email, name: name || undefined }, subject, htmlContent: html });
}

export async function sendEventBookingAdminAlert(event: CosmicEvent, b: { email: string; name: string; birthPlace: string | null; hasBirth: boolean; member?: boolean }) {
  const what = b.member ? "Free LA coven member seat" : "New booking";
  const htmlContent = `<p>${what} for <strong>${esc(event.title)}</strong>: ${esc(b.name)} (${esc(b.email)}).</p><p>Birth details ${b.hasBirth ? `saved${b.birthPlace ? ` (${esc(b.birthPlace)})` : ""}` : "<strong>missing</strong>, she paid the link directly, so email her for them"}. Full details are in the event_bookings table.</p>`;
  for (const to of adminRecipients()) {
    const r = await sendBrevoEmail({ to: { email: to }, subject: `${event.kind === "irl" ? "🪩" : "🌕"} ${what}, ${event.title}: ${b.name || b.email}`, htmlContent, replyTo: { email: b.email } });
    if (!r.ok) console.error("event booking admin alert failed", { to, error: r.error });
  }
}
