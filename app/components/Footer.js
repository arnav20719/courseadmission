import Link from "next/link";
import { SITE, STREAMS } from "@/lib/site";
import { BrandMark, PhoneIcon, MailIcon, MapPinIcon } from "./ui/Icons";

const POPULAR_STATES = [
  "Bihar",
  "Uttar Pradesh",
  "Maharashtra",
  "Karnataka",
  "Tamil Nadu",
  "Delhi",
  "Madhya Pradesh",
  "West Bengal",
];

const EXAM_LINKS = [
  { label: "All Entrance Exams", href: "/exams" },
  { label: "JEE Main 2026", href: "/jee-main-2026" },
  { label: "NEET UG 2026", href: "/neet-2026" },
  { label: "CAT 2026", href: "/cat-2026" },
  { label: "BITSAT 2026", href: "/bitsat-2026" },
];

const GUIDE_LINKS = [
  { label: "AI Help Center", href: "/help-center" },
  { label: "Bihar Student Credit Card", href: "/bihar-credit-card" },
  { label: "BSCC Eligible Colleges", href: "/bihar-credit-card-eligible" },
  { label: "Courses After 12th", href: "/courses-after-12th" },
  { label: "Careers After 12th", href: "/careers-after-12th" },
  { label: "Free Counselling", href: "/counselling" },
  { label: "Compare Colleges", href: "/compare" },
];

const COMPANY_LINKS = [
  { label: "About Us", href: "/about-us" },
  { label: "Contact Us", href: "/contact-us" },
  { label: "Ask a Question", href: "/ask-question" },
  { label: "Write a Review", href: "/write-review" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Use", href: "/terms-of-use" },
];

export default function Footer() {
  return (
    <footer className="w-full border-t border-[#e3ddd1] bg-[#f3ede2] text-[#162120]">
      <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Brand & Contact */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <BrandMark className="h-9 w-9" />
              <div className="leading-none">
                <span className="block font-[var(--font-display)] text-[19px] font-semibold tracking-[-0.02em] text-[#162120]">
                  {SITE.name}
                </span>
                <span className="mt-0.5 block text-[10px] font-semibold uppercase tracking-[0.11em] text-[#62706e]">
                  {SITE.tagline}
                </span>
              </div>
            </Link>

            <p className="max-w-[320px] text-[13.5px] leading-[1.6] text-[#4b5856]">
              Helping Class 12 students and parents compare Indian colleges,
              check Bihar Student Credit Card eligibility, and plan admissions
              clearly.
            </p>

            <div className="space-y-2.5 text-[13px] text-[#4b5856]">
              <p className="flex items-start gap-2">
                <MapPinIcon size={15} className="mt-0.5 shrink-0 text-[#0f5c56]" />
                <span>Begusarai, Bihar – 851117, India</span>
              </p>
              <p className="flex items-center gap-2">
                <PhoneIcon size={15} className="shrink-0 text-[#0f5c56]" />
                <a href={SITE.phoneHref} className="font-medium hover:text-[#0f5c56] transition-colors">
                  {SITE.phone}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <MailIcon size={15} className="shrink-0 text-[#0f5c56]" />
                <a
                  href={`mailto:${SITE.email}`}
                  className="hover:text-[#0f5c56] transition-colors break-all"
                >
                  {SITE.email}
                </a>
              </p>
            </div>
          </div>

          {/* Directory Columns */}
          <div className="lg:col-span-8 grid grid-cols-2 gap-8 sm:grid-cols-3 md:grid-cols-5">
            <div>
              <h3 className="mb-3 text-[12px] font-semibold uppercase tracking-[0.07em] text-[#162120]">
                By Stream
              </h3>
              <ul className="space-y-2">
                {STREAMS.map((st) => (
                  <li key={st.key}>
                    <Link
                      href={`/colleges?stream=${encodeURIComponent(st.name)}`}
                      className="text-[13px] text-[#4b5856] hover:text-[#0f5c56] transition-colors"
                    >
                      {st.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-3 text-[12px] font-semibold uppercase tracking-[0.07em] text-[#162120]">
                By State
              </h3>
              <ul className="space-y-2">
                {POPULAR_STATES.map((stateName) => (
                  <li key={stateName}>
                    <Link
                      href={`/colleges?state=${encodeURIComponent(stateName)}`}
                      className="text-[13px] text-[#4b5856] hover:text-[#0f5c56] transition-colors"
                    >
                      {stateName}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-3 text-[12px] font-semibold uppercase tracking-[0.07em] text-[#162120]">
                Exams 2026
              </h3>
              <ul className="space-y-2">
                {EXAM_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-[13px] text-[#4b5856] hover:text-[#0f5c56] transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-3 text-[12px] font-semibold uppercase tracking-[0.07em] text-[#162120]">
                Guides &amp; BSCC
              </h3>
              <ul className="space-y-2">
                {GUIDE_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-[13px] text-[#4b5856] hover:text-[#0f5c56] transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-3 text-[12px] font-semibold uppercase tracking-[0.07em] text-[#162120]">
                Company
              </h3>
              <ul className="space-y-2">
                {COMPANY_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-[13px] text-[#4b5856] hover:text-[#0f5c56] transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-[#e3ddd1] pt-6 text-[12.5px] text-[#62706e] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE.name} ({SITE.tagline}). All rights reserved.
          </p>
          <p>
            Mon – Sat, 10:00 AM – 7:00 PM IST ·{" "}
            <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="font-medium text-[#0f5c56] hover:underline">
              WhatsApp Helpdesk
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
