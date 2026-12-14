import type { Metadata } from "next";
import { Barlow, Inter } from "next/font/google";
import "./globals.css";
import { IS_PREVIEW_NOINDEX, SITE_URL, siteConfig } from "@/data/site";
import { buildLocalBusinessJsonLd } from "@/lib/seo";
import { QuoteTrayProvider } from "@/components/QuoteTrayProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileStickyBar } from "@/components/MobileStickyBar";
import { LiveChatWidget } from "@/components/LiveChatWidget";
import { AnalyticsScripts } from "@/components/AnalyticsScripts";

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-barlow",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${siteConfig.shortName} | Used Mini Excavator Spare Parts Malaysia`,
    template: `%s | ${siteConfig.shortName}`,
  },
  description:
    "Used original & replacement mini excavator spare parts, used mini excavators, repairs and rental in Batu Caves, Selangor. WhatsApp Ah Ming across Malaysia.",
  robots: IS_PREVIEW_NOINDEX
    ? { index: false, follow: false }
    : { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localBusinessJsonLd = buildLocalBusinessJsonLd();

  return (
    <html
      lang="en-MY"
      className={`${barlow.variable} ${inter.variable}`}
    >
      <body className="min-h-screen bg-white text-[#111418] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd),
          }}
        />
        <QuoteTrayProvider>
          <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1 pb-20 sm:pb-0">{children}</main>
            <Footer />
            <MobileStickyBar />
            <LiveChatWidget />
            <AnalyticsScripts />
          </div>
        </QuoteTrayProvider>
      </body>
    </html>
  );
}
