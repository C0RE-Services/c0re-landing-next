import type { MetadataRoute } from "next";

const pages = [
  "/",
  "/strength/support",
  "/strength/privacy",
  "/support",
  "/privacy-policy",
  "/terms-of-service",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((path) => ({ url: `https://www.c0re.com${path}` }));
}
