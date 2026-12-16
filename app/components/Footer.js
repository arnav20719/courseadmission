import Link from "next/link";
import { BrandMark, PhoneIcon, MailIcon, MapPinIcon } from "./ui/Icons";

const COLUMNS = [
  {
    title: "Explore Streams",
    links: [
      { label: "Engineering (B.Tech / BE)", href: "/engineering" },
      { label: "Medical (MBBS / BDS)", href: "/medical" },
      { label: "Other Popular Courses", href: "/other-courses" },
      { label: "Browse All Colleges", href: "/colleges" },
      { label: "Compare Colleges", href: "/compare" },
      { label: "Free Career Counselling", href: "/counselling" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Careers After 12th", href: "/careers-after-12th" },
      { label: "Courses After 12th", href: "/courses-after-12th" },
      { label: "Ask a Question", href: "/ask-question" },
      { label: "Write a College Review", href: "/write-review" },
    ],
  },
  {
    title: "Important Updates",
    links: [
      { label: "All Entrance Exams 2026", href: "/exams" },
      { label: "NEET 2026", href: "/neet-2026" },
      { label: "JEE Main 2026", href: "/jee-main-2026" },
      { label: "CAT 2026", href: "/cat-2026" },
      { label: "BITSAT 2026", href: "/bitsat-2026" },
    ],
  },
  {
    title: "Bihar Credit Card",
    links: [
      { label: "Scheme Details", href: "/bihar-credit-card" },
      { label: "Eligibility Criteria", href: "/bihar-credit-card" },
      { label: "Documents Required", href: "/bihar-credit-card" },
      { label: "Eligible Colleges", href: "/bihar-credit-card-eligible" },
    ],
  },
  {
    title: "About & Legal",
    links: [
      { label: "About Us", href: "/about-us" },
      { label: "Contact Us", href: "/contact-us" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms of Use", href: "/terms-of-use" },
    ],
  },
];

const QUICK_GROUPS = [
  {
    title: "Popular Streams",
    links: [
      { label: "Engineering", href: "/colleges?stream=Engineering" },
      { label: "Medical", href: "/colleges?stream=Medical" },
      { label: "Management (MBA / BBA)", href: "/colleges?stream=Management" },
      { label: "Computer Applications (BCA / MCA)", href: "/colleges?stream=Computer Applications" },
      { label: "Commerce (B.Com)", href: "/colleges?stream=Commerce" },
      { label: "Law (LL.B)", href: "/colleges?stream=Law" },
      { label: "Pharmacy (B.Pharm)", href: "/colleges?stream=Pharmacy" },
      { label: "Agriculture (B.Sc)", href: "/colleges?stream=Agriculture" },
    ],
  },
  {
    title: "2026 Entrance Exam Guides",
    links: [
      { label: "JEE Main 2026", href: "/jee-main-2026" },
      { label: "NEET UG 2026", href: "/neet-2026" },
      { label: "CAT 2026", href: "/cat-2026" },
      { label: "BITSAT 2026", href: "/bitsat-2026" },
      { label: "All Entrance Exams", href: "/exams" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="w-full border-t border-[#e4e4e4] bg-[#fafafa] text-[#121212] pb-[64px]">
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        {/* Top Multi-Column Directory */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-3 space-y-5">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <BrandMark className="h-8 w-8" />
              <div className="leading-none">
                <span className="block font-[var(--font-display)] text-[18px] font-bold tracking-[-0.03em] text-[#011845]">
                  CourseAdmission
                </span>
                <span className="mt-0.5 block text-[9px] font-semibold uppercase tracking-[0.12em] text-[#616161]">
                  RG Arnav Edu Consultancy
                </span>
              </div>
            </Link>

            <div className="space-y-2 text-[12px] leading-[1.6] text-[#52525c]">
              <p className="flex items-start gap-2">
                <MapPinIcon size={14} className="mt-1 shrink-0 text-[#004ce5]" />
                <span>Begusarai, Bihar – 851117, India</span>
              </p>
              <p className="flex items-center gap-2">
                <PhoneIcon size={14} className="shrink-0 text-[#004ce5]" />
                <a href="tel:+918809976942" className="hover:text-[#004ce5] transition-colors">
                  +91-8809976942
                </a>
              </p>
              <p className="flex items-center gap-2">
                <MailIcon size={14} className="shrink-0 text-[#004ce5]" />
                <a
                  href="mailto:rgarnaveducons@gmail.com"
                  className="hover:text-[#004ce5] transition-colors break-all"
                >
                  rgarnaveducons@gmail.com
                </a>
              </p>
            </div>

            <a
              href="https://wa.me/918809976942?text=Hello%2C%20I%20need%20help%20with%20college%20admission"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center justify-center border border-[#011a53] bg-white px-4 text-[12px] font-semibold uppercase tracking-[0.06em] text-[#011a53] transition-colors hover:bg-[#011a53] hover:text-white"
            >
              WhatsApp: 8809976942
            </a>
          </div>

          {/* Link Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-9 lg:grid-cols-5">
            {COLUMNS.map((col) => (
              <div key={col.title}>
                <h3 className="mb-4 text-[14px] font-semibold text-[#004ce5]">
                  {col.title}
                </h3>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={`${col.title}-${link.label}`}>
                      <Link
                        href={link.href}
                        className="text-[12px] leading-[1.5] text-[#121212] hover:text-[#004ce5] transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Categorized Quick Directory Rows (mirrors scaler.com footer bottom index) */}
        <div className="mt-12 space-y-5 border-t border-[#e4e4e4] pt-8">
          {QUICK_GROUPS.map((group) => (
            <div key={group.title}>
              <h4 className="mb-2 text-[13px] font-semibold text-[#004ce5]">
                {group.title}
              </h4>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-[12px] text-[#52525c]">
                {group.links.map((link, idx) => (
                  <span key={link.label} className="inline-flex items-center gap-2.5">
                    <Link
                      href={link.href}
                      className="text-[#121212] hover:text-[#004ce5] transition-colors"
                    >
                      {link.label}
                    </Link>
                    {idx < group.links.length - 1 && (
                      <span aria-hidden="true" className="text-[#d1d5dc]">
                        |
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Architectural Watermark */}
        <div className="mt-12 overflow-hidden pt-4 text-center" aria-hidden="true">
          <p className="footer-watermark text-[clamp(2.4rem,9.2vw,8rem)] tracking-[-0.04em] whitespace-nowrap">
            #GuideYourFuture
          </p>
        </div>

        {/* Legal Strip */}
        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-[#e4e4e4] pt-6 text-center text-[12px] text-[#616161] sm:flex-row sm:text-left">
          <p>
            © 2026 CourseAdmission — RG ARNAV EDU CONSULTANCY. All rights reserved.
          </p>
          <p>
            Helping students find the right college since 2024 · Trusted by 1,000+ students
          </p>
        </div>
      </div>
    </footer>
  );
}
