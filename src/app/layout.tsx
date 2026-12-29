import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Instrument_Serif, Noto_Sans_Devanagari } from "next/font/google";
import "./webaagan.css";
import { BRAND } from "@/data/webaagan";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { MobileDock } from "@/components/MobileDock";
import { MotionController } from "@/components/MotionController";
import { LanguageProvider } from "@/components/LanguageContext";
import { AnalyticsScripts } from "@/components/AnalyticsScripts";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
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
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-devanagari",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://webaagan.com"),
  title: {
    default: "WebAagan — Websites for Business in Nepal",
    template: "%s — WebAagan",
  },
  description:
    "WebAagan builds fast, mobile-first websites for Nepali businesses — travel agencies, online stores, clinics, hotels, NGOs, and schools. Based in Kohalpur, Banke, Nepal.",
  icons: {
    icon: "/assets/favicon.png",
    apple: "/assets/favicon.png",
  },
  openGraph: {
    title: "WebAagan — Websites for Business in Nepal",
    description:
      "Fast, mobile-first websites with clear services, Google Maps, and WhatsApp inquiries — crafted in Kohalpur for businesses across Nepal.",
    type: "website",
    siteName: "WebAagan",
    images: ["/assets/logo-stacked.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: BRAND.name,
    slogan: BRAND.tagline,
    email: BRAND.email,
    telephone: BRAND.phoneDisplay,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Kohalpur",
      addressRegion: "Banke",
      addressCountry: "NP",
    },
    sameAs: BRAND.socials.map((s) => s.href),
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
          <a className="skip-link" href="#main">
            Skip to content
          </a>
          <SiteHeader />
          <MotionController />
          <main id="main">{children}</main>
          <SiteFooter />
          <MobileDock />
        </LanguageProvider>
      </body>
    </html>
  );
}
