import Link from "next/link";
import { SITE, STREAMS } from "@/lib/site";
import { BrandMark, PhoneIcon, MailIcon, MapPinIcon } from "./ui/Icons";

const DEFAULT_STATES = [
  "Uttar Pradesh",
  "Maharashtra",
  "Karnataka",
  "Rajasthan",
  "Madhya Pradesh",
  "Gujarat",
  "Tamil Nadu",
  "Bihar",
];

const EXAM_LINKS = [
  { label: "All Entrance Exams", href: "/exams" },
  { label: "JEE Main 2026", href: "/jee-main-2026" },
  { label: "NEET 2026", href: "/neet-2026" },
  { label: "CAT 2026", href: "/cat-2026" },
  { label: "BITSAT 2026", href: "/bitsat-2026" },
];

const BSCC_LINKS = [
  { label: "BSCC Scheme Guide", href: "/bihar-credit-card" },
  { label: "Eligible Bihar Colleges", href: "/bihar-credit-card-eligible" },
  { label: "BSCC Filter in Directory", href: "/colleges?bscc=true" },
  { label: "Compare Colleges", href: "/compare" },
  { label: "AI Help Center", href: "/help-center" },
];

const COMPANY_LINKS = [
  { label: "About Us", href: "/about-us" },
  { label: "Free Counselling", href: "/counselling" },
  { label: "Contact Us", href: "/contact-us" },
  { label: "Courses After 12th", href: "/courses-after-12th" },
  { label: "Careers After 12th", href: "/careers-after-12th" },
  { label: "Ask a Question", href: "/ask-question" },
  { label: "Write a Review", href: "/write-review" },
];

const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Use", href: "/terms-of-use" },
];

export default function Footer({ topStates = DEFAULT_STATES, sourceNote = "" }) {
  const statesList = topStates.length ? topStates : DEFAULT_STATES;

  return (
    <footer className="w-full border-t border-[#e2e8f0] bg-[#f8fafc] text-[#0f172a]">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Brand & Real Contact Details */}
          <div className="lg:col-span-3 space-y-5">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <BrandMark className="h-8 w-8 shrink-0" />
              <div className="leading-none">
                <span className="block font-display text-[17.5px] font-extrabold tracking-[-0.025em] text-[#0f172a]">
                  {SITE.name}
                </span>
                <span className="mt-1 block font-mono-num text-[9.5px] font-medium uppercase tracking-[0.08em] text-[#475569]">
                  {SITE.tagline}
                </span>
              </div>
            </Link>

            <p className="max-w-[280px] text-[13.5px] leading-[1.6] text-[#475569]">
              Structured Indian college directory and free admission counselling
              for students and parents evaluating courses, cutoffs, and BSCC
              eligibility.
            </p>

            <div className="space-y-2.5 text-[13px] text-[#475569]">
              <p className="flex items-start gap-2">
                <MapPinIcon size={15} className="mt-0.5 shrink-0 text-[#0f172a]" />
                <span>{SITE.address}</span>
              </p>
              <p className="flex items-center gap-2">
                <PhoneIcon size={15} className="shrink-0 text-[#0f172a]" />
                <a
                  href={SITE.phoneHref}
                  className="font-mono-num font-medium text-[#0f172a] hover:text-[#1d4ed8] transition-colors"
                >
                  {SITE.phone}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <MailIcon size={15} className="shrink-0 text-[#0f172a]" />
                <a
                  href={`mailto:${SITE.email}`}
                  className="text-[#0f172a] hover:text-[#1d4ed8] transition-colors break-all"
                >
                  {SITE.email}
                </a>
              </p>
            </div>
          </div>

          {/* Directory Grid */}
          <div className="lg:col-span-9 grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-5">
            <div>
              <h3 className="mb-3 font-mono-num text-[11px] font-semibold uppercase tracking-[0.1em] text-[#0f172a]">
                By State
              </h3>
              <ul className="space-y-2">
                {statesList.map((stateName) => (
                  <li key={stateName}>
                    <Link
                      href={`/colleges?state=${encodeURIComponent(stateName)}`}
                      className="text-[13px] text-[#475569] hover:text-[#1d4ed8] transition-colors"
                    >
                      {stateName}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-3 font-mono-num text-[11px] font-semibold uppercase tracking-[0.1em] text-[#0f172a]">
                Streams
              </h3>
              <ul className="space-y-2">
                {STREAMS.map((st) => (
                  <li key={st.key}>
                    <Link
                      href={`/colleges?stream=${encodeURIComponent(st.name)}`}
                      className="text-[13px] text-[#475569] hover:text-[#1d4ed8] transition-colors"
                    >
                      {st.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-3 font-mono-num text-[11px] font-semibold uppercase tracking-[0.1em] text-[#0f172a]">
                Exams
              </h3>
              <ul className="space-y-2">
                {EXAM_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-[13px] text-[#475569] hover:text-[#1d4ed8] transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-3 font-mono-num text-[11px] font-semibold uppercase tracking-[0.1em] text-[#0f172a]">
                BSCC &amp; Tools
              </h3>
              <ul className="space-y-2">
                {BSCC_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-[13px] text-[#475569] hover:text-[#1d4ed8] transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-3 font-mono-num text-[11px] font-semibold uppercase tracking-[0.1em] text-[#0f172a]">
                Company
              </h3>
              <ul className="space-y-2">
                {COMPANY_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-[13px] text-[#475569] hover:text-[#1d4ed8] transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <h3 className="mt-6 mb-2.5 font-mono-num text-[11px] font-semibold uppercase tracking-[0.1em] text-[#0f172a]">
                Legal
              </h3>
              <ul className="space-y-2">
                {LEGAL_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-[13px] text-[#475569] hover:text-[#1d4ed8] transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Thin Bottom Legal Strip */}
      <div className="border-t border-[#e2e8f0] bg-white">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-2 px-4 pt-4 pb-24 sm:pb-20 text-[12px] text-[#475569] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>
            © {new Date().getFullYear()} {SITE.name} ({SITE.tagline}). All rights reserved.
          </p>
          <p className="font-mono-num text-[11.5px]">
            {sourceNote ? `Data: ${sourceNote} · ` : ""}
            {SITE.hours}
          </p>
        </div>
      </div>
    </footer>
  );
}
