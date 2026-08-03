import { Archivo, Roboto } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "700"],
});

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F6F0E2" },
    { media: "(prefers-color-scheme: dark)", color: "#081832" },
  ],
};

export const metadata = {
  metadataBase: new URL("https://markora.com.au"),
  title: {
    default: "Markora | Build Your Market — Student Acquisition for Education Providers",
    template: "%s | Markora",
  },
  description:
    "MARKORA helps education providers across Australia build direct student acquisition systems. Generate qualified enquiries, strengthen your brand, and grow without intermediaries.",
  keywords: [
    "student acquisition",
    "education marketing Australia",
    "university marketing",
    "college student enquiries",
    "RTO marketing",
    "direct student recruitment",
    "education growth partner",
    "Markora",
  ],
  authors: [{ name: "Markora" }],
  creator: "Markora",
  publisher: "Markora",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_AU",
    url: "https://markora.com.au",
    siteName: "Markora",
    title: "Markora — Build Your Market.",
    description:
      "Own your student pipeline. Build direct relationships. Grow without intermediaries.",
    images: [
      {
        url: "/mockup-hero.png",
        width: 1200,
        height: 630,
        alt: "Markora",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Markora — Build Your Market.",
    description:
      "Direct student acquisition systems for education providers across Australia.",
    images: ["/mockup-hero.png"],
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
  alternates: {
    canonical: "https://markora.com.au",
  },
  category: "education marketing",
};

export default function RootLayout({ children }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Markora",
    url: "https://markora.com.au",
    logo: "https://markora.com.au/logo.png",
    description:
      "MARKORA helps education providers build direct student acquisition systems that generate qualified enquiries and sustainable institutional growth.",
    email: "hello@markora.com.au",
    address: {
      "@type": "PostalAddress",
      addressCountry: "AU",
    },
    sameAs: [],
  };

  return (
    <html lang="en-AU">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${archivo.variable} ${roboto.variable} antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
