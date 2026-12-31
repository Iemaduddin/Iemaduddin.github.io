import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Iemaduddin - Full Stack Web Developer",
  description:
    "Iemaduddin (Didin) — Full Stack Web Developer dengan pengalaman 3+ tahun di Laravel, Next.js, React, TypeScript, dan teknologi web modern.",
  alternates: {
    canonical: "https://iemaduddin.github.io/id/",
  },
};

export default function RootRedirectLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta httpEquiv="refresh" content="0; url=/id/" />
        <script dangerouslySetInnerHTML={{ __html: 'window.location.replace("/id/");' }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
