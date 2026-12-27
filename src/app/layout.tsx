import type { Metadata, Viewport } from "next";
import { siteSchema } from "@/lib/seo";
import { Anek_Latin, Kalam } from "next/font/google";
import Script from "next/script";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ButterflySymbol } from "@/components/Butterfly";
import JsonLd from "@/components/JsonLd";
import SmoothMotion from "@/components/SmoothMotion";
import { MOTION_SCRIPT } from "@/lib/motion";
import CookieChoice from "@/components/CookieChoice";
import Companion from "@/components/Companion";
import { OfferClock } from "@/components/HolidayOffer";

/** Refresh pages every hour, so the Holiday offer starts and ends on time. */
export const revalidate = 3600;

const anek = Anek_Latin({
  variable: "--font-anek",
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
  display: "swap",
});

const kalam = Kalam({
  variable: "--font-kalam",
  subsets: ["latin"],
  weight: ["400", "700"],
  preload: false,
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://shallavar.com"),
  title: { default: "Shallavar | Website and App Development in Bangalore", template: "%s | Shallavar" },
  description: "Shallavar designs and builds fast websites and mobile apps for businesses in Bangalore.",
  applicationName: "Shallavar",
  creator: "Shallavar Technologies",
  publisher: "Shallavar Technologies",
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large", "max-video-preview": -1 } },
  icons: { icon: [{ url: "/icon.svg", type: "image/svg+xml" }, { url: "/icon-192.png", sizes: "192x192" }], apple: "/apple-icon.png" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#dceefd" };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${anek.variable} ${kalam.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: MOTION_SCRIPT }} />
        <JsonLd data={siteSchema} />
        <ButterflySymbol />
        <Navbar />
        {/* Runs on the server once per refresh, so reading the clock here is safe */}
        {/* eslint-disable-next-line react-hooks/purity */}
        <OfferClock start={Date.now()}>
          <main>{children}</main>
          <Footer />
        </OfferClock>
        <Companion />
        <CookieChoice />
        <SmoothMotion />
        <SpeedInsights />
        {process.env.NEXT_PUBLIC_HQ_URL && (
          <Script src={`${process.env.NEXT_PUBLIC_HQ_URL}/t.js`} data-site="shallavar" strategy="afterInteractive" />
        )}
      </body>
    </html>
  );
}
