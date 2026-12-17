import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { SEASON_SLUGS } from "@/lib/season-pages";
import { GIFT_SIGNS } from "@/lib/gift-guide";
import { SIGN_LIST_SIGNS } from "@/lib/sign-lists";
import { writtenPlacements } from "@/lib/sign-pages/placements";
import { SIGN_SESSIONS } from "@/lib/sign-sessions";
import { livePosts, populatedCategories } from "@/lib/blog";

// Only public, indexable pages belong here. Anything the membership gate redirects, or that is a
// step inside a flow (checkout, auth callbacks, password resets), is deliberately absent: listing a
// URL that redirects or 404s for a crawler is a coverage error in Search Console, not a signal.
// Revalidated so a scheduled blog post is listed once it goes live, not only after the next deploy.
export const revalidate = 600;

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const core: MetadataRoute.Sitemap = [
    { url: SITE_URL, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/chart`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/human-design-chart`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/reports`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/reports/rich-btch-rising`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/reports/bad-btch-report`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/baddie-coven`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/baddie-coven/la`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/baddie-coven/nyc`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/baddie-season-2027`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/rich-btch-rising`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/chiron-clinic`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/moon-report`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/reports/full-moon-cancer`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/saturn-neptune-direct`, lastModified: now, changeFrequency: "yearly", priority: 0.5 },
    { url: `${SITE_URL}/baddie-sessions`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    ...SIGN_SESSIONS.map((s) => ({ url: `${SITE_URL}/baddie-sessions/${s.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 })),
    { url: `${SITE_URL}/book`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/seasons`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/blog`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/podcast`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    { url: `${SITE_URL}/events`, lastModified: now, changeFrequency: "weekly", priority: 0.5 },
    { url: `${SITE_URL}/community-guidelines`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE_URL}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.1 },
    { url: `${SITE_URL}/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.1 },
  ];

  const giftGuides: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/gift-guide`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.7 },
    ...GIFT_SIGNS.map((sign) => ({
      url: `${SITE_URL}/gift-guide/${sign}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
  ];

  const seasons: MetadataRoute.Sitemap = SEASON_SLUGS.map((slug) => ({
    url: `${SITE_URL}/seasons/${slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  // The sign pages (/aries ... /pisces), one per sign, fed by the sign Instagrams.
  const signPages: MetadataRoute.Sitemap = SIGN_LIST_SIGNS.map((sign) => ({
    url: `${SITE_URL}/${sign}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  // The placement pages (/aries/sun ... /pisces/venus), only the ones that are written.
  const placementPages: MetadataRoute.Sitemap = SIGN_LIST_SIGNS.flatMap((sign) =>
    writtenPlacements(sign).map((key) => ({
      url: `${SITE_URL}/${sign}/${key}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  );

  // Category pages sit above individual posts in priority: they target the broader term and they
  // are the parent every post links back up to.
  const blogCategories: MetadataRoute.Sitemap = populatedCategories().map((c) => ({
    url: `${SITE_URL}/blog/category/${c.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  // lastModified comes from the post's own updatedAt rather than the build date, so re-deploying
  // without touching content does not tell Search Console every article changed.
  const blogPosts: MetadataRoute.Sitemap = livePosts().map((p) => ({
    url: `${SITE_URL}/blog/${p.slug}`,
    lastModified: new Date(`${p.updatedAt}T12:00:00Z`),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...core, ...signPages, ...placementPages, ...seasons, ...giftGuides, ...blogCategories, ...blogPosts];
}
