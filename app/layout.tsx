import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { StickyFloatingCTA } from "@/components/StickyFloatingCTA";
import {
  SITE_URL,
  SITE_NAME,
  SITE_TITLE_DEFAULT,
  SITE_DESCRIPTION_DEFAULT,
  SITE_OG_IMAGE,
} from "@/lib/site";
import { YandexMetrika } from "@/components/YandexMetrika";
import { LocalBusinessSchema } from "@/components/LocalBusinessSchema";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin", "cyrillic"],
  variable: "--font-playfair",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#1a1f2e",
};

const siteName = SITE_NAME;
const title = SITE_TITLE_DEFAULT;
const description = SITE_DESCRIPTION_DEFAULT;
const keywords = [
  "ритуальные услуги Ревда",
  "похороны Ревда",
  "организация похорон Ревда",
  "ритуальный сервис Ревда",
  "кремация Ревда",
  "ритуальные услуги",
  "организация похорон",
  "Свердловская область",
  "траурный зал Ревда",
  "гробы венки Ревда",
];

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: title,
    template: `%s | ${siteName}`,
  },
  description,
  keywords,
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  formatDetection: { email: false, address: false, telephone: false },
  openGraph: {
    type: "website",
    locale: "ru_RU",
    url: SITE_URL,
    siteName,
    title,
    description,
    images: [
      {
        url: SITE_OG_IMAGE,
        alt: `${SITE_NAME}, траурный зал в Ревде`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [SITE_OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${inter.variable} ${playfair.variable}`}>
      <body className="min-h-screen flex flex-col font-sans pb-20 md:pb-8 overflow-x-hidden">
        <LocalBusinessSchema />
        <YandexMetrika />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <StickyFloatingCTA />
      </body>
    </html>
  );
}
