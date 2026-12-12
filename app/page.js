import Link from "next/link";
import { prisma } from "@/lib/prisma";
import EnquiryForm from "./components/EnquiryForm";
import h from "./home.module.css";
import { SITE, STREAMS } from "@/lib/site";

export const revalidate = 3600; // rebuild the page with fresh database numbers at most once an hour
export const metadata = { title: { absolute: `${SITE.name}: Find colleges, courses and exams in India` }, alternates: { canonical: "/" } };

const EXAMS = [
  { name: "JEE Main", about: "Engineering entrance", href: "/jee-main-2026" },
  { name: "NEET UG", about: "Medical entrance", href: "/neet-2026" },
  { name: "CAT", about: "MBA entrance", href: "/cat-2026" },
  { name: "BITSAT", about: "BITS admissions", href: "/bitsat-2026" },
];
const STEPS = [
  ["Search", "Find colleges by course, city and budget."],
  ["Compare", "Put fees and details side by side."],
  ["Talk to a counsellor", "Get free, personal guidance."],
  ["Apply", "Apply with support at every step."],
];
const inr = (n) => (n ? `\u20B9${new Intl.NumberFormat("en-IN").format(n)}/yr` : "On request");

async function getData() {
  try {
    const [total, bihar, groups, featured] = await Promise.all([
      prisma.college.count(),
      prisma.biharCreditCardCollege.count(),
      prisma.college.groupBy({ by: ["stream"], _count: { _all: true } }),
      prisma.college.findMany({ where: { fees_ug_inr: { not: null } }, orderBy: { updatedAt: "desc" }, take: 8,
        select: { id: true, name: true, slug: true, city: true, state: true, type: true, stream: true, fees_ug_inr: true } }),
    ]);

    return { total, bihar, groups, featured };
  } catch (e) { console.error("home data:", e.message); return { total: 0, bihar: 0, groups: [], featured: [] }; }
}

export default async function Home() {
  const { total, bihar, groups, featured } = await getData();
  const countFor = (key) => groups.filter((g) => g.stream?.toLowerCase().includes(key)).reduce((a, g) => a + g._count._all, 0);
  const stats = [total > 0 && [new Intl.NumberFormat("en-IN").format(total), "Colleges listed"], bihar > 0 && [new Intl.NumberFormat("en-IN").format(bihar), "Bihar Credit Card colleges"], ["Free", "Admission guidance"]].filter(Boolean);
  const ld = { "@context": "https://schema.org", "@type": "Organization", name: SITE.name, url: SITE.url, telephone: SITE.phone, email: SITE.email };

  return (
    <div className={h.bleed}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <div className={h.notice}>{SITE.announcement}</div>

      <section className={h.hero}>
        <div className={`${h.wrap} ${h.heroGrid}`}>
          <div>
            <h1 className={h.heroTitle}>Find the right college, course and exam in one place</h1>
            <p className={h.heroSub}>Search colleges, compare fees and details, and get free counselling from experts.</p>
            <form action="/colleges" method="get" className={h.search} role="search">
              <select name="stream" aria-label="Course" defaultValue="">
                <option value="">All courses</option>{STREAMS.map((s) => <option key={s.name} value={s.name}>{s.name}</option>)}
              </select>
              <input name="q" placeholder="Search colleges, e.g. Patna, NIT, MBBS" aria-label="Search colleges" />
              <button type="submit">Search</button>
            </form>
            <div className={h.chips}>
              <Link href="/colleges?stream=Engineering">Engineering colleges</Link><Link href="/colleges?stream=Medical">Medical colleges</Link>
              <Link href="/bihar-credit-card">Bihar Credit Card</Link><Link href="/compare">Compare colleges</Link>
            </div>
            <div className={h.stats}>{stats.map(([n, l]) => <div key={l}><b>{n}</b><span>{l}</span></div>)}</div>

          </div>
          <EnquiryForm source="home" />
        </div>
      </section>

      <section className={h.section}>
        <div className={h.wrap}>
          <div className={h.head}><h2>Explore by course</h2><Link href="/colleges">View all colleges</Link></div>
          <div className={h.streamGrid}>
            {STREAMS.map((s) => { const n = countFor(s.key); return (
              <Link key={s.name} href={`/colleges?stream=${encodeURIComponent(s.name)}`} className={h.stream}>
                <span className={h.streamIcon} style={{ background: `${s.color}18`, color: s.color }}>{s.name[0]}</span>
                <b>{s.name}</b>{n > 0 && <small>{n} colleges</small>}
              </Link>); })}
          </div>
        </div>
      </section>

      {featured.length > 0 && (
        <section className={`${h.section} ${h.alt}`}>
          <div className={h.wrap}>
            <div className={h.head}><h2>Featured colleges</h2><Link href="/colleges">See more</Link></div>
            <div className={h.colGrid}>
              {featured.map((c) => (
                <article key={c.id} className={h.col}>
                  <h3>{c.name}</h3>
                  <p className={h.loc}>{[c.city, c.state].filter(Boolean).join(", ")}</p>
                  <div className={h.tags}>{c.type && <span>{c.type}</span>}{c.stream && <span>{c.stream}</span>}</div>
                  <p className={h.fee}>Fees (UG): <b>{inr(c.fees_ug_inr)}</b></p>
                  <div className={h.actions}><Link href={`/colleges/${c.slug}`} className={h.primary}>View details</Link><a href="#enquiry" className={h.outline}>Get guidance</a></div>
                </article>))}
            </div>

          </div>
        </section>
      )}

      <section className={h.section}>
        <div className={h.wrap}>
          <div className={h.head}><h2>Entrance exams</h2><Link href="/exams">All exams</Link></div>
          <div className={h.examGrid}>
            {EXAMS.map((e) => (<Link key={e.name} href={e.href} className={h.exam}><b>{e.name}</b><span>{e.about}</span><em>Dates, syllabus and tips &rarr;</em></Link>))}
          </div>
        </div>
      </section>

      <section className={h.section}>
        <div className={`${h.wrap} ${h.band}`}>
          <div><h2>Bihar Student Credit Card</h2><p>Understand the scheme, check eligibility and find colleges covered by it.</p></div>
          <div className={h.bandBtns}><Link href="/bihar-credit-card" className={h.primary}>Scheme details</Link><Link href="/bihar-credit-card-eligible" className={h.outlineLight}>Eligible colleges</Link></div>
        </div>
      </section>

      <section className={`${h.section} ${h.alt}`}>
        <div className={h.wrap}>
          <div className={h.head}><h2>How it works</h2></div>
          <div className={h.steps}>{STEPS.map(([t, d], i) => (<div key={t} className={h.step}><span>{i + 1}</span><b>{t}</b><p>{d}</p></div>))}</div>
        </div>
      </section>

      <section className={h.final}>
        <div className={`${h.wrap} ${h.finalIn}`}>
          <div><h2>Not sure which college is right for you?</h2><p>Talk to a counsellor. It is free.</p></div>
          <div className={h.bandBtns}><a href={SITE.phoneHref} className={h.primary}>Call {SITE.phone}</a><a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className={h.outlineLight}>WhatsApp us</a></div>
        </div>

      </section>
    </div>
  );
}