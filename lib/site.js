// Edit your brand, contact details and menu in ONE place.
export const SITE = {
  name: "CourseAdmission",
  tagline: "RG ARNAV EDU CONSULTANCY",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.careersathhi.com",
  phone: "+91-8809976942",
  phoneHref: "tel:+918809976942",
  whatsapp: "https://wa.me/918809976942",
  email: "rgarnaveducons@gmail.com",
  callbackPromise: "within 24 hours", // only keep this if your team can honour it
  announcement: "Free admission counselling for students. Talk to an expert today.",
};
export const NAV = [
  { label: "Colleges", href: "/colleges", items: [
    { label: "All colleges", href: "/colleges" }, { label: "Engineering", href: "/engineering" }, { label: "Medical", href: "/medical" },
    { label: "Other courses", href: "/other-courses" }, { label: "Compare colleges", href: "/compare" } ] },
  { label: "Exams", href: "/exams", items: [
    { label: "JEE Main", href: "/jee-main-2026" }, { label: "NEET", href: "/neet-2026" }, { label: "CAT", href: "/cat-2026" },
    { label: "BITSAT", href: "/bitsat-2026" }, { label: "All exams", href: "/exams" } ] },
  { label: "After 12th", href: "/courses-after-12th", items: [
    { label: "Courses after 12th", href: "/courses-after-12th" }, { label: "Careers after 12th", href: "/careers-after-12th" } ] },
  { label: "Bihar Credit Card", href: "/bihar-credit-card" },
  { label: "Free counselling", href: "/counselling" },
  { label: "Ask a question", href: "/ask-question" },
];
export const STREAMS = [
  { name: "Engineering", key: "engineering", color: "#2563eb" }, { name: "Medical", key: "medical", color: "#059669" },
  { name: "Management", key: "management", color: "#d97706" }, { name: "Computer Applications", key: "computer", color: "#7c3aed" },
  { name: "Commerce", key: "commerce", color: "#0891b2" }, { name: "Law", key: "law", color: "#dc2626" },
  { name: "Pharmacy", key: "pharmacy", color: "#db2777" }, { name: "Agriculture", key: "agri", color: "#65a30d" },
];