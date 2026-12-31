import type { Metadata } from "next";
import "../styles/globals.css";
import React from "react";
import Providers from "../components/Providers";
import type { Locale } from "../contexts/LanguageContext";

const siteUrl = "https://iemaduddin.github.io";
const siteName = "Iemaduddin - Full Stack Web Developer Portfolio";
const author = "Iemaduddin";

const metaContent: Record<Locale, { title: string; description: string; ogLocale: string; alternateLocale: string }> = {
  en: {
    title: siteName,
    description:
      "Iemaduddin (Didin) — Full Stack Web Developer with 2+ years of experience in Laravel, Next.js, React, TypeScript, and modern web technologies. Explore portfolio projects, experience, and skills.",
    ogLocale: "en_US",
    alternateLocale: "id_ID",
  },
  id: {
    title: "Iemaduddin - Full Stack Web Developer | Portofolio",
    description:
      "Iemaduddin (Didin) — Full Stack Web Developer dengan pengalaman 3+ tahun di Laravel, Next.js, React, TypeScript, dan teknologi web modern. Jelajahi proyek, pengalaman, dan keahlian saya.",
    ogLocale: "id_ID",
    alternateLocale: "en_US",
  },
};

export function generateStaticParams() {
  return [{ locale: "en" }, { locale: "id" }];
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = rawLocale === "en" ? "en" : "id";
  const content = metaContent[locale];

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: content.title,
      template: `%s | ${content.title}`,
    },
    description: content.description,
    authors: [{ name: author, url: siteUrl }],
    keywords: [
      "Iemaduddin",
      "Didin",
      "Full Stack Developer",
      "Web Developer",
      "Portfolio",
      "Laravel",
      "Next.js",
      "React",
      "TypeScript",
      "JavaScript",
      "PHP",
      "Node.js",
      "Politeknik Negeri Malang",
      "Freelance Developer",
      "Web Development Indonesia",
    ],
    creator: author,
    publisher: author,
    openGraph: {
      type: "website",
      locale: content.ogLocale,
      alternateLocale: content.alternateLocale,
      url: `${siteUrl}/${locale}/`,
      siteName: "Iemaduddin Portfolio",
      title: content.title,
      description: content.description,
      images: [
        {
          url: "/_foto_didin.png",
          width: 800,
          height: 800,
          alt: "Iemaduddin - Full Stack Web Developer",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: content.title,
      description: content.description,
      images: ["/_foto_didin.png"],
      creator: "@iemaduddin",
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    icons: {
      icon: "/icon.ico",
    },
    alternates: {
      canonical: `${siteUrl}/${locale}/`,
      languages: {
        en: `${siteUrl}/en/`,
        id: `${siteUrl}/id/`,
        "x-default": `${siteUrl}/id/`,
      },
    },
  };
}

const jsonLdPerson = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Iemaduddin",
  alternateName: "Didin",
  givenName: "Iemaduddin",
  jobTitle: "Full Stack Web Developer",
  description:
    "Full Stack Web Developer with over 2 years of experience building modern web applications using Laravel, Next.js, React, TypeScript, and various database technologies.",
  url: siteUrl,
  sameAs: [
    "https://github.com/Iemaduddin",
    "https://linkedin.com/in/iemaduddin",
  ],
  image: `${siteUrl}/_foto_didin.png`,
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "State Polytechnic of Malang",
  },
  knowsAbout: [
    "Full Stack Development",
    "Laravel",
    "Next.js",
    "React",
    "TypeScript",
    "JavaScript",
    "PHP",
    "Node.js",
    "Python",
    "MySQL",
    "PostgreSQL",
    "Tailwind CSS",
  ],
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = rawLocale === "en" ? "en" : "id";
  const content = metaContent[locale];

  const jsonLdWebSite = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: content.title,
    url: `${siteUrl}/${locale}/`,
    description: content.description,
    inLanguage: locale,
    author: {
      "@type": "Person",
      name: author,
    },
  };

  return (
    <html lang={locale} className="dark" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdPerson) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdWebSite) }}
        />
      </head>
      <body suppressHydrationWarning>
        <Providers locale={locale}>{children}</Providers>
      </body>
    </html>
  );
}
