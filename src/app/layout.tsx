import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Instrument_Serif, Noto_Sans_Devanagari } from "next/font/google";
import "./webaagan.css";
import { BRAND } from "@/data/webaagan";
import { AppShell } from "@/components/AppShell";
import { LanguageProvider } from "@/components/LanguageContext";
import { AnalyticsScripts } from "@/components/AnalyticsScripts";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-serif-accent",
  display: "swap",
});

const devanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari", "latin"],
  weight: ["400", "700"],
  variable: "--font-devanagari",
  display: "swap",
  preload: false,
});

export const viewport: Viewport = {
  themeColor: "#0D2C54",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://webaagan.com"),
  title: {
    default: "WebAagan — Websites for Business | Banke, Bardiya, Surkhet, Nepal & Global",
    template: "%s — WebAagan",
  },
  description:
    "WebAagan builds fast mobile-first websites starting from Rs. 14,999 ($199 USD) — including 1st-year domain & hosting, Google Search Console, SEO, Google Maps & custom Linktree. Based in Kohalpur serving Banke, Bardiya, Surkhet, all Nepal & international clients.",
  keywords: [
    "WebAagan",
    "website design Kohalpur",
    "web developer Nepalgunj",
    "website company Banke",
    "web design Bardiya",
    "website design Surkhet",
    "web development Nepal",
    "ecommerce website Nepal",
    "business website Nepal",
    "international web design studio Nepal",
  ],
  authors: [{ name: "WebAagan", url: "https://webaagan.com" }],
  creator: "WebAagan",
  publisher: "WebAagan",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/assets/favicon.png?v=2",
    apple: "/assets/favicon.png?v=2",
  },
  openGraph: {
    title: "WebAagan — Websites for Business (From Rs. 14,999 / $199)",
    description:
      "Fast mobile-first websites with Domain, Hosting, Google Maps, SEO & WhatsApp — crafted in Kohalpur for Banke, Bardiya, Surkhet, all Nepal & international clients.",
    url: "https://webaagan.com",
    type: "website",
    locale: "en_US",
    siteName: "WebAagan",
    images: [
      {
        url: "/assets/og-share.jpg",
        width: 1200,
        height: 630,
        alt: "WebAagan — Websites for Business in Nepal & Worldwide",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "WebAagan — Websites for Business",
    description:
      "Mobile-first websites starting from Rs. 14,999 ($199) with Domain, Hosting, SEO, Google Maps & WhatsApp.",
    images: ["/assets/og-share.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": "https://webaagan.com/#organization",
        name: BRAND.name,
        url: "https://webaagan.com",
        logo: "https://webaagan.com/assets/logo-stacked.png",
        image: "https://webaagan.com/assets/og-share.jpg",
        slogan: BRAND.tagline,
        description:
          "Web design, e-commerce, and custom web development studio based in Kohalpur, Banke serving Banke, Bardiya, Surkhet, all of Nepal, and international clients.",
        email: BRAND.email,
        telephone: BRAND.phoneDisplay,
        priceRange: "NPR 14,999 - 55,000+ / USD 199 - 699+",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Kohalpur",
          addressRegion: "Banke, Lumbini Province",
          addressCountry: "NP",
        },
        contactPoint: {
          "@type": "ContactPoint",
          telephone: BRAND.phoneTel,
          contactType: "sales",
          availableLanguage: ["English", "Nepali"],
        },
        areaServed: [
          { "@type": "AdministrativeArea", name: "Banke District" },
          { "@type": "AdministrativeArea", name: "Bardiya District" },
          { "@type": "AdministrativeArea", name: "Surkhet District" },
          { "@type": "City", name: "Kohalpur" },
          { "@type": "City", name: "Nepalgunj" },
          { "@type": "Country", name: "Nepal" },
          { "@type": "Place", name: "Worldwide" },
        ],
        sameAs: BRAND.socials.map((s) => s.href),
      },
      {
        "@type": "WebSite",
        "@id": "https://webaagan.com/#website",
        url: "https://webaagan.com",
        name: BRAND.name,
        description:
          "Fast mobile-first business websites, online stores, and custom web apps crafted in Nepal for local and global businesses.",
        inLanguage: ["en", "ne"],
        publisher: {
          "@id": "https://webaagan.com/#organization",
        },
      },
    ],
  };

  return (
    <html
      lang="en"
      data-lang="en"
      className={`${jakarta.variable} ${instrumentSerif.variable} ${devanagari.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <AnalyticsScripts />
        <LanguageProvider>
          <AppShell>{children}</AppShell>
        </LanguageProvider>
      </body>
    </html>
  );
}
