
import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import Sidebar from "@/components/Sidebar";

const siteUrl = "https://phyto-billy-2026.vercel.app";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "PHYTO-NET",
  alternateName: "PHYTO-NET Global Plant Knowledge and Research Network",
  url: siteUrl,
  description:
    "A global plant knowledge and research platform born in Rwanda, exploring plant species, botanical science, biodiversity and plant health.",
  inLanguage: ["en"],
  publisher: {
    "@type": "Organization",
    name: "PHYTO-NET",
    url: siteUrl,
    founder: {
      "@type": "Person",
      name: "Beza Ben Billy",
    },
    contributor: {
      "@type": "Person",
      name: "Cyusa Arnold",
    },
  },
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "PHYTO-NET | Global Plant Knowledge and Research Network",
    template: "%s | PHYTO-NET",
  },

  description:
    "Discover PHYTO-NET, a global plant knowledge and research platform born in Rwanda. Explore plant species, botanical science, plant diseases, biodiversity and educational research.",

  applicationName: "PHYTO-NET",

  authors: [
    { name: "Beza Ben Billy" },
    { name: "Cyusa Arnold" },
  ],

  creator: "Beza Ben Billy",
  publisher: "PHYTO-NET",

  alternates: {
    canonical: "/",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },

  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "PHYTO-NET",
    title: "PHYTO-NET | Global Plant Knowledge and Research Network",
    description:
      "Explore plant science, botanical knowledge, biodiversity and research from Rwanda to the world.",
    locale: "en_US",
    images: [
      {
        url: "/phyto-net-logo.png",
        alt: "PHYTO-NET official botanical science emblem",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "PHYTO-NET | Global Plant Knowledge and Research Network",
    description:
      "Explore global plant knowledge, botanical science and research with PHYTO-NET.",
    images: ["/phyto-net-logo.png"],
  },

  category: "science",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        <Sidebar />
        <main className="ml-0 min-h-screen md:ml-[272px]">
          {children}
        </main>
      </body>
    </html>
  );
}
