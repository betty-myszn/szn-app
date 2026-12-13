import { sendBrevoEmail, type BrevoSendResult } from "@/lib/email/brevo";
import { OFFERS, type OfferSlug } from "@/lib/offers";
import { SITE_URL } from "@/lib/site";

// The "you're on the list" email, sent the moment someone joins a waitlist for the first time
// (never on a repeat signup). Copy lives here, in code, so every list gets its confirmation without
// anyone building six automations in Brevo first. Voice rules: "Hiii my love", b*tch always
// censored, no em dashes, no rhetorical questions, no invented dates or prices.

// cta replaces the default "see <offer>" button (a live workshop's Zoom link); zoom shows the meeting ID
// and passcode under the copy so she can join from the app too.
const COPY: Record<OfferSlug, { subject: string; heading: string; body: string[]; image?: { src: string; alt: string }; cta?: { href: string; label: string }; zoom?: { meetingId: string; passcode: string } }> = {
  "rich-btch-rising": {
    subject: "You're on the Rich B*tch Rising list 💸",
    heading: "your rich b*tch era is officially loading",
    body: [
      "You just put your name down for Rich B*tch Rising, your personalised money report, and I am SOOOO excited for you, because the women who get curious about their money are the women who end up with LOTS of it.",
      "Your report is written from your exact birth chart: where the money is written for you, the work that pays you best, the old good-girl rules that keep you undercharging and the self-worth that decides what lands in your bank account.",
      "You'll be the very first to know the moment it opens, so keep an eye on this inbox (and maybe start picturing what you'll do with the extra $$$).",
    ],
  },
  "rich-btch-rising-programme": {
    subject: "You're on the Rich B*tch Rising waitlist 💸",
    heading: "your rich b*tch era just got its first spell",
    body: [
      "You just put your name down for Rich B*tch Rising, my monthly money mastermind, and I am SOOOO excited for you, because you just told the universe you're done being underpaid and the universe LOVES a woman who says it out loud.",
      "We're going to read your money in your birth chart and your Human Design, dig up the money rules you inherited and are SO over, get you a 1:1 with me every single month and turn all of it into real moves that land in your real bank account.",
      "We open on Monday the 11th of January, and first pick of the spots comes to this inbox before anybody else hears a whisper, so keep an eye out, witch.",
    ],
  },
  "bad-btch-report": {
    subject: "You're on The Bad B*tch Report list 💜",
    heading: "OMGGGG you're in",
    body: [
      "You just joined the waitlist for The Bad B*tch Report, your personalised confidence report, which honestly counts as your first act of taking up MORE space.",
      "Every woman has her own flavour of baddie written into her chart, so your report reads yours: your power, your visibility, your boundaries and the exact moments you shrink to keep everyone else comfortable.",
      "The moment it opens you'll hear it from me first, before anybody else gets a look in.",
    ],
  },
  "baddie-coven": {
    subject: "Welcome to the coven, witch 🦄",
    heading: "your name is in the book",
    body: [
      "You're on the waitlist for The Bad B*tch Coven, our magical coven, and I'm OBSESSED that you're here.",
      "A live coven circle every month, a platform personalised to your birth chart, moon rituals, shadow work, a little witchcraft and a whole community of women bringing more magic into their everyday lives, all in one place.",
      "The doors, the dates and every magical detail come to this list before anyone else hears a whisper.",
    ],
  },
  "baddie-coven-la": {
    subject: "You're on the LA Bad B*tch Coven list 🌴",
    heading: "see you in LA, witch",
    body: [
      "You just joined the waitlist for the LA Bad B*tch Coven, our in-person coven in Los Angeles, and I am SOOO excited to meet you in real life.",
      "The LA coven is $88 a month: a free place at one Baddie Brunch every month, hosted by Sublime Luv, our LA Head Baddie, plus EVERYTHING in the online coven.",
      "Every new Baddie Brunch comes to this list first, before anybody else hears a whisper.",
    ],
  },
  "baddie-coven-nyc": {
    subject: "You're on the NYC Bad B*tch Coven list 🗽",
    heading: "see you in New York, baddie",
    body: [
      "You just joined the waitlist for the NYC Bad B*tch Coven, and I am SOOO excited to bring our Baddie Brunches to New York.",
      "Think astrology, manifestation, journaling, delicious food and a table full of ambitious women who want to create BIG lives together, with your own personalised astrology guide at every brunch.",
      "The first date, the spot and the price come to this list first, before anybody else hears a whisper.",
    ],
  },
  // An application since 18 Nov 2026 (the January 2027 cohort), so this thanks her for applying.
  mastermind: {
    subject: "Thanks for applying, babe 🪐 Your Mastermind application is in",
    heading: "future you just did a little happy dance",
    body: [
      "Your application for the Bad B*tch Mastermind has landed safely, and I'll be reading every word of it myself.",
      "We start on Monday the 11th of January 2027 with your 1:1 audit, then it's two private sessions with me, Telegram access between calls, group coaching every two weeks and the whole Bad B*tch Coven, included. There are only 8 spots, and it's $3,333 or 3 payments of $1,111.",
      "I'll be in touch very soon to chat about you and your 2027, so keep a little eye on this inbox. 💜",
    ],
  },
  // The retreat is an application now (26 Oct 2026), so this thanks her for applying, with the villa.
  retreat: {
    subject: "Thanks for applying, babe 🌴 Your Tulum application is in",
    heading: "thanks for applying, we'll be in touch very soon",
    body: [
      "We're SOOO excited that you want to change your life with us. Your application for The Bad B*tch Manifestation Retreat has landed safely, and I'll be reading every word of it myself.",
      "I'll be in touch very soon to chat about you, your 2027 and whether Tulum is your next chapter, so keep a little eye on this inbox.",
      "Five nights in a private oceanfront villa on Soliman Bay, 4 to 9 January 2027, with a small circle of hand-picked women. I honestly can't wait to meet you.",
    ],
    image: { src: "/retreat/villa-pool-beach.jpg", alt: "The villa's pool running down to the beach in Tulum" },
  },
  book: {
    subject: "You're on the list for the MY SZN book 📚",
    heading: "SOOOO happy you're here",
    body: [
      "You've registered your interest in the MY SZN book, all about becoming your future self through astrology, manifestation, self-concept, confidence, healing, money and creating your dream life.",
      "You'll be the first to know the moment there's a cover to swoon over, a date to circle and a way to get your hands on a copy.",
    ],
  },
  "money-workshop": {
    subject: "Your spot is saved for the Free Money Workshop 💸 Sunday 15 November, 6pm UK",
    heading: "your money glow up starts sunday",
    body: [
      "You just saved your spot for my free money workshop on Sunday 15 November, and I am SOOOO excited to have you there, because the women who show up for their money are the women who end up with LOTS of it.",
      "We're getting into what your birth chart says about how money wants to come to you, the old good-girl rules that keep you undercharging and playing small, and the self-worth shift that changes what lands in your bank account.",
      "We go live on Sunday 15 November at 6pm UK, 1pm New York, 10am LA and 5am Monday in Sydney. Your joining link comes to this inbox before we start, so keep an eye out for me.",
    ],
  },
  "sag-workshop": {
    subject: "Your spot is saved, Sag baddie ♐ Free workshop, Sunday 6th of December",
    heading: "calling all sagi baddies",
    body: [
      "You just saved your spot for my FREE manifestation workshop on Sunday 6th of December, and I am SOOOO excited to have you there, because we're going into 2027 with AUDACITYYYYY.",
      "We're talking bigger dreams, more money, more freedom, more adventure and identity shifts, looking at your Sagittarius shadow, then doing live hypnosis to reprogram you, so you can step into your bad b*tch life for real. Find somewhere comfy where you won't be disturbed.",
      "We go live on Sunday 6th of December at 3:30pm LA, 5:30pm Mexico City, 6:30pm New York, 11:30pm UK and 10:30am Monday in Sydney. Your Zoom link is right here, so pop it in your calendar now, and I'll send you a little reminder before we go live.",
      "Can't make it live? Save this email anyway, because the replay comes to this inbox afterwards.",
    ],
    cta: { href: "https://us06web.zoom.us/j/84464266131?pwd=uU7h4qxtXb2dZFpv1g5bnRpnghfMrN.1", label: "join on zoom" },
    zoom: { meetingId: "844 6426 6131", passcode: "850832" },
  },
  "leo-list": {
    subject: "You're on the Leo list, babe ♌",
    heading: "2027 is a VERY big year to be a leo",
    body: [
      "You just joined the Leo list, so every big Leo date of 2027 lands in this inbox before it happens, and I am SOOOO excited to have you, because this is one of the biggest Leo years you'll ever get.",
      "Jupiter is in Leo until the 26th of July, Mars comes back into Leo on the 21st of February, and on the 2nd of August there's a total solar eclipse at 9°55' Leo, right in the middle of Leo season.",
      "I'll tell you what each one means for Leo Suns, Moons, risings and Venuses, plus you get first look at anything I make just for Leos, so keep an eye on this inbox, babe.",
    ],
  },
};

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function waitlistConfirmHtml(offer: OfferSlug, firstName: string): { subject: string; html: string } {
  const c = COPY[offer];
  const o = OFFERS[offer];
  const url = `${SITE_URL}${o.href}`;
  const greeting = firstName ? `Hiii ${esc(firstName)}, my love` : "Hiii my love";
  const html = `<!doctype html><html><body style="margin:0;padding:0;background:#ffffff;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#ffffff;">
<tr><td align="center" style="padding:24px 12px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;border:2px solid #1a1a1a;">
<tr><td style="background:#FF2D87;padding:32px 28px;font-family:Poppins,Arial,sans-serif;">
<div style="font-size:11px;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:#ffffff;">${esc(o.name)}</div>
<div style="font-size:34px;font-weight:800;line-height:1.05;color:#1a1a1a;margin-top:14px;letter-spacing:-1px;">${esc(c.heading)}</div>
</td></tr>
${c.image ? `<tr><td style="padding:0;border-top:2px solid #1a1a1a;border-bottom:2px solid #1a1a1a;"><img src="${SITE_URL}${c.image.src}" alt="${esc(c.image.alt)}" width="556" style="display:block;width:100%;max-width:556px;height:auto;border:0;"></td></tr>` : ""}
<tr><td style="padding:30px 28px;font-family:Arial,sans-serif;font-size:16px;line-height:1.7;color:#1a1a1a;">
<p style="margin:0 0 16px;font-weight:700;">${greeting} 💜</p>
${c.body.map((p) => `<p style="margin:0 0 16px;">${esc(p)}</p>`).join("\n")}
<p style="margin:24px 0 0;"><a href="${esc(c.cta?.href ?? url)}" style="display:inline-block;background:#1a1a1a;color:#ffffff;text-decoration:none;font-family:Poppins,Arial,sans-serif;font-weight:800;font-size:13px;letter-spacing:2px;text-transform:uppercase;padding:16px 28px;">${esc(c.cta?.label ?? `see ${o.name}`)}</a></p>
${c.zoom ? `<p style="margin:16px 0 0;font-size:14px;line-height:1.6;">Zoom meeting ID: <strong>${esc(c.zoom.meetingId)}</strong><br>Passcode: <strong>${esc(c.zoom.passcode)}</strong></p>` : ""}
<p style="margin:28px 0 0;">Love,<br><strong>Betty</strong> 🪩</p>
</td></tr>
<tr><td style="background:#1a1a1a;padding:18px 28px;font-family:Arial,sans-serif;font-size:12px;color:#ffffff;">my<span style="color:#FF2D87;">szn</span> · You're getting this because you ${offer === "retreat" ? "applied for the retreat" : "joined a waitlist"} at itsmyszn.com.</td></tr>
</table></td></tr></table></body></html>`;
  return { subject: c.subject, html };
}

export async function sendWaitlistConfirmation(offer: OfferSlug, email: string, firstName: string): Promise<BrevoSendResult> {
  const { subject, html } = waitlistConfirmHtml(offer, firstName);
  return sendBrevoEmail({ to: { email, name: firstName || undefined }, subject, htmlContent: html });
}
