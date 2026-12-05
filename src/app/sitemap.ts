import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://" + "adellescreeningservices.com";
  const lastModified = new Date();

  return [
    { url: `${baseUrl}/`, lastModified, changeFrequency: "weekly", priority: 1.0 },
    { url: `${baseUrl}/dna-testing`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/drug-screening`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/mobile-collection-services`, lastModified, changeFrequency: "monthly", priority: 0.85 },
    { url: `${baseUrl}/employers-business-services`, lastModified, changeFrequency: "monthly", priority: 0.85 },
    { url: `${baseUrl}/about`, lastModified, changeFrequency: "monthly", priority: 0.75 },
    { url: `${baseUrl}/contact`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/request-an-appointment`, lastModified, changeFrequency: "monthly", priority: 0.9 },
  ];
}