// Edit brand, contact details, and menu in ONE place.
export const SITE = {
  name: "CourseAdmission",
  tagline: "RG ARNAV EDU CONSULTANCY",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.careersathhi.com",
  phone: "+91-8809976942",
  phoneHref: "tel:+918809976942",
  whatsapp: "https://wa.me/918809976942",
  email: "rgarnaveducons@gmail.com",
  callbackPromise: "within 24 hours",
  hours: "Mon–Sat, 10:00 AM – 7:00 PM IST",
  address: "Begusarai, Bihar – 851117, India",
};

export const NAV = [
  {
    label: "Colleges",
    href: "/colleges",
    items: [
      { label: "All Colleges", href: "/colleges" },
      { label: "Engineering", href: "/engineering" },
      { label: "Medical", href: "/medical" },
      { label: "Other Courses", href: "/other-courses" },
      { label: "Compare Colleges", href: "/compare" },
    ],
  },
  {
    label: "Exams",
    href: "/exams",
    items: [
      { label: "All Exams", href: "/exams" },
      { label: "JEE Main 2026", href: "/jee-main-2026" },
      { label: "NEET 2026", href: "/neet-2026" },
      { label: "CAT 2026", href: "/cat-2026" },
      { label: "BITSAT 2026", href: "/bitsat-2026" },
    ],
  },
  {
    label: "After 12th",
    href: "/courses-after-12th",
    items: [
      { label: "Courses After 12th", href: "/courses-after-12th" },
      { label: "Careers After 12th", href: "/careers-after-12th" },
    ],
  },
  { label: "BSCC", href: "/bihar-credit-card" },
  { label: "Help Center", href: "/help-center" },
  { label: "Counselling", href: "/counselling" },
];

export const STREAMS = [
  { name: "Engineering", key: "engineering", code: "ENG" },
  { name: "Medical", key: "medical", code: "MED" },
  { name: "Management", key: "management", code: "MGM" },
  { name: "Computer Applications", key: "computer", code: "BCA" },
  { name: "Commerce", key: "commerce", code: "COM" },
  { name: "Law", key: "law", code: "LAW" },
  { name: "Pharmacy", key: "pharmacy", code: "PHM" },
  { name: "Agriculture", key: "agri", code: "AGR" },
];
