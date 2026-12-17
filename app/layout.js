import { Geist, Fraunces } from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/site";
import Header from "./components/Header";
import Footer from "./components/Footer";
import StickyCallBar from "./components/StickyCallBar";
import FaqChatbot from "./components/FaqChatbot";
import WhatsAppChat from "./components/WhatsAppChat";
import UniversalPopup from "./components/UniversalPopup";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — Free College & Admission Counselling Across India`,
    template: `%s | ${SITE.name}`,
  },
  description:
    "Explore 58,000+ colleges across India, compare fees and streams, check Bihar Student Credit Card eligible institutions, and get free admission guidance for 2026.",
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${fraunces.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen flex flex-col bg-[#faf7f2] text-[#162120] antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className="flex-1 w-full pb-[48px]">
          {children}
        </main>
        <Footer />
        <StickyCallBar />
        <WhatsAppChat />
        <FaqChatbot />
        <UniversalPopup />
      </body>
    </html>
  );
}
