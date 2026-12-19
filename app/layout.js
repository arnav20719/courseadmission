import { Plus_Jakarta_Sans, DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/site";
import { getSiteStats } from "@/lib/site-stats";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HelpLauncher from "./components/HelpLauncher";
import UniversalPopup from "./components/UniversalPopup";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["700", "800"],
  style: ["normal", "italic"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-dm-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export async function generateMetadata() {
  const stats = await getSiteStats();
  return {
    metadataBase: new URL(SITE.url),
    title: {
      default: `${SITE.name} — Verified College Data & Admission Counselling`,
      template: `%s | ${SITE.name}`,
    },
    description: `Search ${stats.totalColleges.toLocaleString("en-IN")} indexed colleges across ${stats.totalStates} states and UTs, check ${stats.totalBscc.toLocaleString("en-IN")} Bihar Student Credit Card eligible institutions, and book free admission counselling.`,
    alternates: {
      canonical: "/",
    },
  };
}

export default async function RootLayout({ children }) {
  const stats = await getSiteStats();

  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen flex flex-col bg-white text-[#0f172a] antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Header totalColleges={stats.totalColleges} />
        <main id="main-content" className="flex-1 w-full pb-20 sm:pb-0">
          {children}
        </main>
        <Footer
          topStates={stats.statesByCount.slice(0, 8).map((s) => s.state)}
          sourceNote={stats.sourceNote}
        />
        <HelpLauncher />
        <UniversalPopup />
      </body>
    </html>
  );
}
