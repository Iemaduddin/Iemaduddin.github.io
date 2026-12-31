import type { MetadataRoute } from "next";

const siteUrl = "https://iemaduddin.github.io";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: `${siteUrl}/id/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 1.0,
      alternates: {
        languages: {
          en: `${siteUrl}/en/`,
          id: `${siteUrl}/id/`,
        },
      },
    },
    {
      url: `${siteUrl}/en/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
      alternates: {
        languages: {
          en: `${siteUrl}/en/`,
          id: `${siteUrl}/id/`,
        },
      },
    },
  ];
}
