import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";
import FaqChatbot from "./components/FaqChatbot";
import UniversalPopup from "./components/UniversalPopup";
import { SITE } from "@/lib/site";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name}: Find colleges, courses and exams in India`, template: `%s | ${SITE.name}` },
  description: "Search and compare colleges, explore courses and exams, learn about the Bihar Student Credit Card, and get free admission counselling.",
  openGraph: { type: "website", siteName: SITE.name, title: `${SITE.name}: Find the right college`, description: "Search colleges, compare fees and get free admission counselling.", url: SITE.url },
  twitter: { card: "summary_large_image" },
};
export const viewport = { width: "device-width", initialScale: 1, themeColor: "#0b2a5b" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable}`} style={{ overflowX: "clip" }}>
        <SiteHeader />
        <main className="container">{children}</main>
        <SiteFooter />
        <FaqChatbot />
        <UniversalPopup />
      </body>
    </html>
  );
}