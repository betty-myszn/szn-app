import type Stripe from "stripe";
import type { createAdminClient } from "@/lib/supabase/admin";
import { sendBrevoEmail, sendBrevoTemplateEmail } from "@/lib/email/brevo";
import { adminRecipients } from "@/lib/email/admin-notify";
import { detailsUrl, ensurePendingOrder, sessionHasBirth } from "@/lib/order-details";

type SupabaseAdmin = ReturnType<typeof createAdminClient>;

// The Bad B*tch Report and Rich B*tch Rising are one-off $111 Payment Links ($88 until 16 Nov 2026) (no membership). Birth
// details are collected as custom fields on the Stripe checkout page. When one is paid, the Stripe
// webhook hands the session here, which:
//   1. files the buyer on that report's Brevo PAID list with her birth details as attributes,
//   2. sends her the "on its way, within 48 hours" transactional (Brevo template, editable in Brevo),
//   3. emails the team the order with the birth details, since reports are made by hand for now.
// Every step is best-effort and never throws, and the two emails are exactly-once per checkout via
// the transactional_emails (stripe_session_id, kind) unique index, so a Stripe retry can't resend.

// Hardcoded like the welcome-email prices so a missing env var can't silently drop an order;
// env still overrides.
export interface PaidReport { name: string; emoji: string; priceIds: string[]; templateId: number; buyerKind: string; adminKind: string }

const ids = (...v: (string | undefined)[]) => v.map((x) => x?.trim() ?? "").filter(Boolean);

const REPORTS: PaidReport[] = [
  {
    name: "Bad B*tch Report", emoji: "💜",
    // $111 from 16 Nov 2026 (plink_1UcLPzJ6s9fRhiJoexg6LCvU); the old $88 price stays recognised.
    priceIds: ids(process.env.STRIPE_PRICE_BAD_BTCH_REPORT, "price_1UcLPyJ6s9fRhiJoaKdbVJPK", "price_1UTmY8J6s9fRhiJoUy8SWs7w"),
    templateId: Number(process.env.BREVO_TEMPLATE_BAD_BTCH_REPORT_PAID?.trim() || 77),
    buyerKind: "bad_btch_report_paid", adminKind: "admin_bad_btch_report_order",
  },
  {
    // Payment Link plink_1UVxdoJ6s9fRhiJo4QetRK8i, Brevo list "💸 Rich B*tch Rising PAID" (29 Oct 2026).
    name: "Rich B*tch Rising", emoji: "💸",
    // $111 from 16 Nov 2026 (plink_1UcLPxJ6s9fRhiJo4r6pK786); the old $88 price stays recognised.
    priceIds: ids(process.env.STRIPE_PRICE_RICH_BTCH_RISING, "price_1UcLPxJ6s9fRhiJoVCytIxWy", "price_1UVxdnJ6s9fRhiJoBJBhLKyo"),
    templateId: Number(process.env.BREVO_TEMPLATE_RICH_BTCH_RISING_PAID?.trim() || 87),
    buyerKind: "rich_btch_rising_paid", adminKind: "admin_rich_btch_rising_order",
  },
  {
    // Your Baddie Season: 2027, the report on its own ($111 from 19 Nov 2026, plink_1UdYtFJ6s9fRhiJoCLRJpJFR).
    // The $333 report + Zoom activation bundle runs through the Baddie Session flow instead.
    name: "Your Baddie Season: 2027 report", emoji: "🔮",
    priceIds: ids(process.env.STRIPE_PRICE_BADDIE_SEASON_2027_REPORT, "price_1UdYtDJ6s9fRhiJoI5OHHSrg"),
    templateId: Number(process.env.BREVO_TEMPLATE_BADDIE_SEASON_2027_REPORT_PAID?.trim() || 94),
    buyerKind: "baddie_season_2027_report_paid", adminKind: "admin_baddie_season_2027_report_order",
  },
  {
    // The Gemini Full Moon: Manifest a New Reality, $55, 15 spots (Stripe caps the link at 15 sales), 23 Nov 2026.
    // plink_1Uf4EhJ6s9fRhiJo914NM8b2 (the $44 price_1Uf4Ci… link was retired before launch). Release window: 24 Nov full moon to 9 Dec Sagittarius New Moon.
    name: "The Gemini Full Moon report", emoji: "🌕",
    priceIds: ids(process.env.STRIPE_PRICE_FULL_MOON_GEMINI, "price_1Uf4EgJ6s9fRhiJoSNfVWCmb"),
    templateId: Number(process.env.BREVO_TEMPLATE_FULL_MOON_GEMINI_PAID?.trim() || 95),
    buyerKind: "full_moon_gemini_paid", adminKind: "admin_full_moon_gemini_order",
  },
  {
    // The Sagittarius New Moon report + Betty's recorded activation, $66, 15 spots (Stripe caps the link at 15), 4 Dec 2026.
    // plink_1UiycNJ6s9fRhiJonMCuPue2 (the $55 link plink_1UiyO6J6s9fRhiJoBVMPd7mR was retired unsold). New moon exact 8 Dec 2026, 19:51 Eastern (16° Sagittarius).
    name: "The Sagittarius New Moon report", emoji: "🌑",
    priceIds: ids(process.env.STRIPE_PRICE_NEW_MOON_SAGITTARIUS, "price_1UiycNJ6s9fRhiJoGclhGJTI", "price_1UiyO6J6s9fRhiJoMNdr2zS3"),
    templateId: Number(process.env.BREVO_TEMPLATE_NEW_MOON_SAGITTARIUS_PAID?.trim() || 96),
    buyerKind: "new_moon_sagittarius_paid", adminKind: "admin_new_moon_sagittarius_order",
  },
  {
    // The Cancer Full Moon report + Betty's recorded activation, $66, 10 spots (Stripe caps the link at 10), 17 Dec 2026.
    // plink_1UnjqGJ6s9fRhiJoqB1Vgiqo. Full moon exact 23 Dec 2026, 20:28 Eastern (2° Cancer).
    name: "The Cancer Full Moon report", emoji: "🌕",
    priceIds: ids(process.env.STRIPE_PRICE_FULL_MOON_CANCER, "price_1UnjqFJ6s9fRhiJonQLlcqTf"),
    templateId: Number(process.env.BREVO_TEMPLATE_FULL_MOON_CANCER_PAID?.trim() || 97),
    buyerKind: "full_moon_cancer_paid", adminKind: "admin_full_moon_cancer_order",
  },
];

export const paidReportForPrice = (priceId: string | null | undefined) => (priceId ? REPORTS.find((r) => r.priceIds.includes(priceId.trim())) ?? null : null);

interface Birth { date: string; time: string; place: string }

function birthFrom(session: Stripe.Checkout.Session): Birth {
  const field = (key: string) => session.custom_fields?.find((f) => f.key === key)?.text?.value?.trim() ?? "";
  return { date: field("birthdate"), time: field("birthtime"), place: field("birthplace") };
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

async function alreadySent(admin: SupabaseAdmin, sessionId: string, kind: string): Promise<boolean> {
  const { data } = await admin.from("transactional_emails").select("id").eq("stripe_session_id", sessionId).eq("kind", kind).eq("status", "sent").maybeSingle();
  return !!data;
}

async function logSend(admin: SupabaseAdmin, row: { email: string; kind: string; sessionId: string; ok: boolean; messageId: string | null; error: string | null }) {
  const { error } = await admin.from("transactional_emails").insert({
    email: row.email, kind: row.kind, stripe_session_id: row.sessionId, status: row.ok ? "sent" : "failed",
    provider: "solstral", provider_message_id: row.messageId, error: row.error,
  });
  if (error && error.code !== "23505") console.error("transactional_emails: bad b*tch report log insert failed", error.message);
}

export async function handlePaidReportPurchase(admin: SupabaseAdmin, session: Stripe.Checkout.Session, report: PaidReport): Promise<void> {
  const email = session.customer_details?.email?.toLowerCase() ?? "";
  const name = session.customer_details?.name?.trim() ?? "";
  const birth = birthFrom(session);
  if (!email) {
    console.error(`${report.name}: paid with no email on the session`, { sessionId: session.id });
    return;
  }

  // New flow: nothing was asked on the Stripe page, so she gives her birth details on /order/details
  // (straight after paying, or from the button in this confirmation email). Her 48 hours start then.
  const needsDetails = !sessionHasBirth(session);
  if (needsDetails) await ensurePendingOrder(admin, session, { name: report.name, promises48h: true });

  try {
    if (!(await alreadySent(admin, session.id, report.buyerKind))) {
      const r = await sendBrevoTemplateEmail({
        to: { email, name: name || undefined },
        templateId: report.templateId,
        params: {
          first_name: name.split(/\s+/)[0] ?? "",
          birth_date: birth.date || "not given",
          birth_time: birth.time || "not given",
          birth_place: birth.place || "not given",
          ...(needsDetails ? { details_url: detailsUrl(session.id) } : {}),
        },
      });
      await logSend(admin, { email, kind: report.buyerKind, sessionId: session.id, ok: r.ok, messageId: r.ok ? r.messageId : null, error: r.ok ? null : r.error });
      if (!r.ok) console.error(`${report.name}: buyer email FAILED`, { sessionId: session.id, error: r.error });
    }
  } catch (e) {
    console.error(`${report.name}: buyer email threw`, e instanceof Error ? e.message : e);
  }

  try {
    if (!(await alreadySent(admin, session.id, report.adminKind))) {
      const amount = session.amount_total != null ? `$${(session.amount_total / 100).toFixed(2)}` : "";
      const rows = [["Name", name], ["Email", email], ["Date of birth", needsDetails ? "to follow" : birth.date], ["Time of birth", needsDetails ? "to follow" : birth.time], ["Place of birth", needsDetails ? "to follow" : birth.place], ["Paid", amount], ["Stripe session", session.id]];
      const htmlContent = `<div style="font-family:Arial,sans-serif;font-size:15px;color:#1a1a1a;"><p><strong>New ${report.name} order ${report.emoji}</strong> ${needsDetails ? "She gives her birth details on the page after payment. You'll get a second email the moment they land, and her 48 hours start then." : "Her report is promised within 48 hours."}</p><table cellpadding="6" style="border-collapse:collapse;">${rows.map(([k, v]) => `<tr><td style="border:1px solid #1a1a1a;font-weight:700;">${k}</td><td style="border:1px solid #1a1a1a;">${esc(v || "(not given)")}</td></tr>`).join("")}</table></div>`;
      let ok = false, lastError = "", messageId: string | null = null;
      for (const to of adminRecipients()) {
        const r = await sendBrevoEmail({ to: { email: to }, subject: `New ${report.name} order: ${name || email}`, htmlContent });
        if (r.ok) { ok = true; messageId = messageId ?? r.messageId; } else lastError = r.error;
      }
      await logSend(admin, { email: adminRecipients().join(","), kind: report.adminKind, sessionId: session.id, ok, messageId, error: ok ? null : lastError });
    }
  } catch (e) {
    console.error(`${report.name}: admin alert threw`, e instanceof Error ? e.message : e);
  }
}
