import type { MetadataRoute } from "next";

const SITE_URL = "https://www.rentalrights.ca";

// Fixed last-modified date (launch date) so the sitemap prerenders
// statically. With Cache Components enabled, new Date() would make it
// dynamic instead.
const LAST_MODIFIED = "2026-12-04";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: Array<{
    path: string;
    priority: number;
    changeFrequency: "weekly" | "monthly";
    lastModified?: string;
  }> = [
    { path: "", priority: 1, changeFrequency: "weekly", lastModified: "2026-12-11" },
    { path: "/checker", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-12-11" },
    { path: "/calculator", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-12-11" },
    { path: "/letter", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-12-11" },
    { path: "/checklist", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-12-11" },
    { path: "/notice-letter", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-12-11" },
    { path: "/landlord-checklist", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-12-11" },
    { path: "/inspection-report", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-12-11" },
    {
      path: "/document-pack",
      priority: 0.7,
      changeFrequency: "monthly",
      lastModified: "2026-12-11",
    },
    {
      path: "/videos",
      priority: 0.8,
      changeFrequency: "monthly",
      lastModified: "2026-12-11",
    },
    {
      path: "/rent-increase-by-province",
      priority: 0.7,
      changeFrequency: "monthly",
      lastModified: "2026-12-11",
    },
    {
      path: "/bc-rent-increase-2027",
      priority: 0.7,
      changeFrequency: "monthly",
      lastModified: "2026-12-11",
    },
    {
      path: "/ontario-rent-increase-2027",
      priority: 0.7,
      changeFrequency: "monthly",
      lastModified: "2026-12-11",
    },
    {
      path: "/damage-deposit-rules",
      priority: 0.7,
      changeFrequency: "monthly",
      lastModified: "2026-12-11",
    },
    {
      path: "/landlord-entry-rules",
      priority: 0.7,
      changeFrequency: "monthly",
      lastModified: "2026-12-11",
    },
    {
      path: "/tenant-not-paying-rent",
      priority: 0.7,
      changeFrequency: "monthly",
      lastModified: "2026-12-11",
    },
    {
      path: "/rental-repairs-responsibility",
      priority: 0.7,
      changeFrequency: "monthly",
      lastModified: "2026-12-11",
    },
  ];

  return routes.map(({ path, priority, changeFrequency, lastModified }) => ({
    url: `${SITE_URL}${path}`,
    lastModified: lastModified ?? LAST_MODIFIED,
    changeFrequency,
    priority,
  }));
}
