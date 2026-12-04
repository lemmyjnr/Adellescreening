import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://www.yourdomain.com";

  return [
    { url: `${baseUrl}/`, lastModified: new Date(), priority: 1.0 },
    { url: `${baseUrl}/about`, lastModified: new Date(), priority: 0.8 },
    { url: `${baseUrl}/drug-screening`, lastModified: new Date(), priority: 0.9 },
    { url: `${baseUrl}/dna-testing`, lastModified: new Date(), priority: 0.9 },
    { url: `${baseUrl}/mobile-collection-services`, lastModified: new Date(), priority: 0.9 },
    { url: `${baseUrl}/employers-business-services`, lastModified: new Date(), priority: 0.9 },
    { url: `${baseUrl}/contact`, lastModified: new Date(), priority: 0.8 },
    { url: `${baseUrl}/request-an-appointment`, lastModified: new Date(), priority: 0.9 },
  ];
}