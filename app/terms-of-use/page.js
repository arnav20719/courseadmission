import Link from "next/link";
import { SITE } from "@/lib/site";
import { Container, Card } from "../components/ui";

export const metadata = {
  title: "Terms of Use",
};

const CLAUSES = [
  { num: "01", title: "Acceptance of terms", body: "By accessing and using this website, you agree to these Terms of Use." },
  { num: "02", title: "Informational purpose", body: "Listings, fee notes, exam dates, and BSCC records are provided for guidance only. Verify final figures on official college, NTA, and MNSSBY portals before applying or paying fees." },
  { num: "03", title: "No admission guarantee", body: "We do not guarantee admission to any institution or any exam outcome. Our role is limited to information and counselling." },
  { num: "04", title: "User responsibilities", body: "Submit accurate details in enquiry forms. Abuse of forms or automated misuse may result in blocked access." },
  { num: "05", title: "Intellectual property", body: `Site text, interface code, and branding belong to ${SITE.tagline}. Public datasets remain subject to their respective source attributions.` },
  { num: "06", title: "Limitation of liability", body: `${SITE.tagline} is not liable for loss or damage arising from reliance on third-party fee or schedule changes.` },
  { num: "07", title: "Updates", body: "We may revise these terms as the platform evolves. Continued use constitutes acceptance of updated terms." },
  { num: "08", title: "Contact", body: `Questions can be sent to ${SITE.email} or by calling ${SITE.phone}.` },
];

export default function TermsOfUsePage() {
  return (
    <div className="bg-[#f8fafc] py-12 sm:py-16">
      <Container size="narrow">
        <nav aria-label="Breadcrumb" className="text-[12.5px] text-[#475569]">
          <ol className="flex items-center gap-2">
            <li><Link href="/" className="hover:text-[#1d4ed8]">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li className="font-semibold text-[#0f172a]">Terms of Use</li>
          </ol>
        </nav>

        <h1 className="mt-4 font-display text-[clamp(1.9rem,3.6vw,2.6rem)] font-extrabold text-[#0f172a]">
          Terms of Use
        </h1>
        <p className="mt-1.5 font-mono-num text-[12px] uppercase tracking-[0.08em] text-[#475569]">
          Last updated: May 2026
        </p>

        <Card tone="white" className="mt-8 divide-y divide-[#e2e8f0]" padding="p-6 sm:p-8">
          {CLAUSES.map((c) => (
            <section key={c.num} className="py-5 first:pt-0 last:pb-0">
              <p className="font-mono-num text-[11.5px] font-semibold text-[#1d4ed8]">{c.num}</p>
              <h2 className="mt-1 font-display text-[19px] font-bold text-[#0f172a]">{c.title}</h2>
              <p className="mt-2 text-[14.5px] leading-[1.65] text-[#475569]">{c.body}</p>
            </section>
          ))}
        </Card>
      </Container>
    </div>
  );
}
