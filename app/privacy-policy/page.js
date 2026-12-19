import Link from "next/link";
import { SITE } from "@/lib/site";
import { Container, Card } from "../components/ui";

export const metadata = {
  title: "Privacy Policy",
};

const CLAUSES = [
  { num: "01", title: "Information we collect", body: "We collect information you provide directly, including your name, phone number, email address, course interest, and college preferences when you submit forms on this website." },
  { num: "02", title: "How we use your information", body: "We use your information to provide admission guidance, answer questions, share updates on exams or BSCC eligibility, and improve our directory." },
  { num: "03", title: "Data sharing", body: "We do not sell your personal data. Enquiry information is shared only with colleges you have shown interest in, strictly for admission follow-up." },
  { num: "04", title: "Data security", body: "We apply standard technical and operational safeguards to protect submitted records against unauthorized access or misuse." },
  { num: "05", title: "Your rights", body: `You may request access, correction, or deletion of your submitted details by writing to ${SITE.email}.` },
  { num: "06", title: "Cookies & local storage", body: "The site uses browser storage for session continuity, login state, and your selected college comparison list. You can clear or disable storage in browser settings." },
  { num: "07", title: "Contact", body: `Questions about this Privacy Policy can be directed to ${SITE.email} or ${SITE.phone}.` },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-[#f8fafc] py-12 sm:py-16">
      <Container size="narrow">
        <nav aria-label="Breadcrumb" className="text-[12.5px] text-[#475569]">
          <ol className="flex items-center gap-2">
            <li><Link href="/" className="hover:text-[#1d4ed8]">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li className="font-semibold text-[#0f172a]">Privacy Policy</li>
          </ol>
        </nav>

        <h1 className="mt-4 font-display text-[clamp(1.9rem,3.6vw,2.6rem)] font-extrabold text-[#0f172a]">
          Privacy Policy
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
