import Link from "next/link";
import { SITE } from "@/lib/site";

export default function SiteFooter() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <h4>Resources</h4>
          <Link href="/careers-after-12th">Careers after 12th</Link>
          <Link href="/courses-after-12th">Courses after 12th</Link>
          <Link href="/ask-question">Ask a question</Link>
          <Link href="/write-review">Write a college review</Link>
        </div>
        <div>
          <h4>Exams</h4>
          <Link href="/jee-main-2026">JEE Main</Link>
          <Link href="/neet-2026">NEET</Link>
          <Link href="/cat-2026">CAT</Link>
          <Link href="/bitsat-2026">BITSAT</Link>
        </div>
        <div>
          <h4>Bihar Credit Card</h4>
          <Link href="/bihar-credit-card">Scheme details</Link>
          <Link href="/bihar-credit-card-eligible">Eligible colleges</Link>
          <Link href="/counselling">Get help applying</Link>
        </div>
        <div>
          <h4>Company</h4>
          <Link href="/about-us">About us</Link>
          <Link href="/contact-us">Contact us</Link>
          <Link href="/privacy-policy">Privacy policy</Link>
          <Link href="/terms-of-use">Terms of use</Link>
        </div>
        <div>
          <h4>Contact</h4>
          <a href={SITE.phoneHref}>{SITE.phone}</a>
          <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp us</a>
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} {SITE.name} - {SITE.tagline}. All rights reserved.</p>
      </div>
    </footer>
  );
}