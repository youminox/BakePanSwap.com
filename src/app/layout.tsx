import type { Metadata } from "next";
import Script from "next/script";
import { Outfit, Inter } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import ReadingProgress from "@/components/ReadingProgress";
import ClientEffects from "@/components/ClientEffects";
import BakePanSwapChatWidget from "@/components/BakePanSwapChatWidget";
import { ADSENSE_CLIENT, SITE_NAME, SITE_URL } from "@/lib/content";
import "./globals.css";
import AmazonClickTracker from "./AmazonClickTracker";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — Baking Pan Conversion Calculator & Bakeware Guides`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Convert any baking recipe between round, rectangular, square, bundt, and portion pans while keeping batter height and baking time accurate.",
  other: {
    "google-adsense-account": ADSENSE_CLIENT,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${inter.variable}`}>
      <head>
        <Script
          async
          strategy="afterInteractive"
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-screen antialiased">
        <ReadingProgress />
        <SmoothScroll />
        <Header />
        <main>{children}</main>
        <Footer />
        <ClientEffects />
        <BakePanSwapChatWidget />
              <AmazonClickTracker />
      </body>
    </html>
  );
}
