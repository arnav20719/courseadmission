# CourseAdmission UI/UX Design Spec (Scaler-Inspired Architectural System)

> **Reference source:** Live captures from `https://www.scaler.com/`, `/academy/`, `/school-of-technology/`, and `/topics/` via SnapSite (`../reference/scaler/extracted/home/`) and Puppeteer (`../reference/scaler/screenshots/`, `../reference/scaler/tokens.json`).
> **Brand guardrail:** Only the visual system, layout rhythm, typography scale, spacing, sharp architectural geometry, and interaction patterns are adopted. All brand names, logos, copy, icons, photos, fonts, and content belong exclusively to **CourseAdmission (RG ARNAV EDU CONSULTANCY)**. Zero Scaler assets, font files, or scripts are copied or hotlinked.

---

## 1. Design Tokens

### 1.1 Color Palette

| Token | Value | Usage |
| --- | --- | --- |
| `--color-canvas` | `#ffffff` | Primary light background canvas, navbar, cards |
| `--color-surface` | `#fafaf9` / `#fafafa` | Footer surface, alternating soft bands |
| `--color-surface-subtle` | `#f5f5f5` | Input fills, muted pills, secondary surfaces |
| `--color-surface-muted` | `#f0f0f0` | Divider strips, disabled buttons |
| `--color-navy-950` | `#011845` | Deep primary ink, display headings, dark sections, sticky bar |
| `--color-navy-900` | `#011a53` | Outlined login button border/text, dark cards, sticky bottom bar |
| `--color-navy-800` | `#00236e` | Deep blue feature bands ("Built Different" band equivalent) |
| `--color-navy-700` | `#003092` | Secondary dark band accent & interactive depth |
| `--color-brand-primary` | `#004ce5` | Primary royal blue CTA fill, active underlines, key numerals |
| `--color-brand-hover` | `#003bb3` | Hover state for primary CTA |
| `--color-brand-bright` | `#0052ff` | Active gradient mid-stop & highlight badge |
| `--color-brand-sky` | `#148eff` | Gradient end-stop for headlines and blue bento cards |
| `--color-brand-cyan` | `#06b6d4` | Subtle teal-cyan highlight accent in hero gradient text |
| `--color-ice-100` | `#e9f1ff` | Soft highlight strip gradient wash, eyebrow tag tint |
| `--color-ice-200` | `#e6f0ff` | Selected tab/chip fill, subtle info callout surface |
| `--color-ice-300` | `#c8daff` | Light border accent on blue-tinted banners |
| `--color-ink` | `#000000` | Primary body copy on light surfaces |
| `--color-ink-strong` | `#121212` | High-contrast secondary headings & nav links |
| `--color-ink-muted` | `#52525c` | Subheadings, card descriptions, table metadata (WCAG AA on white: 7.5:1) |
| `--color-ink-subtle` | `#616161` | Secondary captions, footer legal text (WCAG AA on `#fafafa`: 5.9:1) |
| `--color-border` | `#e4e4e4` | Standard 1px hairline border across cards, header, dividers |
| `--color-border-strong` | `#d1d5dc` | Form input borders, divider emphasis |
| `--color-success` | `#006624` / `#dcfce7` | Government badge, verified eligibility, form success banner |
| `--color-warning` | `#92400e` / `#fef3c7` | Private badge, deadline notice |
| `--color-danger` | `#b91c1c` / `#fee2e2` | Validation errors, logout/remove actions |
| `--color-whatsapp` | `#16a34a` / `#25d366` | Floating WhatsApp contact action only |

**Gradients:**
- **Hero headline accent:** `linear-gradient(90deg, #06b6d4 0%, #006aff 48%, #004ce5 100%)`
- **Subpage / Program hero mesh (from `/academy/`):** `linear-gradient(180deg, #0d9488 0%, #1d7cc2 38%, #63a4e8 72%, #ffffff 100%)` (or navy variant `linear-gradient(135deg, #011845 0%, #00236e 60%, #004ce5 100%)`)
- **Blue feature bento card:** `linear-gradient(135deg, #003092 0%, #004ce5 55%, #148eff 100%)`
- **Callout ribbon wash:** `linear-gradient(90deg, #e9f1ff 0%, #f5f9ff 45%, #e9f1ff 100%)`

### 1.2 Typography

Fonts loaded via `next/font/google` (no external CDN `<link>` or hotlinked `.woff2` files):
- **Display font (`--font-display`):** `Space Grotesk` (closest free Google geometric grotesque to `clashGrotesk`), weights `400`, `500`, `600`, `700`.
- **Body & UI font (`--font-sans`):** `Plus Jakarta Sans` (exact body family used by `scaler.com`), weights `400`, `500`, `600`, `700`.

| Role | Font Family | Desktop Size | Mobile Size (390px) | Weight | Line Height | Letter Spacing |
| --- | --- | --- | --- | --- | --- | --- |
| Hero H1 | Display | `clamp(2.5rem, 5.2vw, 4.625rem)` (74px max) | `40px` (`2.5rem`) | `500` | `1.05` | `-0.03em` |
| Page H1 (Inner) | Display | `clamp(2rem, 3.8vw, 3.25rem)` (52px max) | `32px` | `500` | `1.12` | `-0.025em` |
| Section H2 | Display | `clamp(1.875rem, 3vw, 2.5rem)` (40px max) | `30px` | `500` | `1.2` | `-0.02em` |
| Card H3 | Sans | `22px–24px` | `20px` | `600` | `1.3` | `-0.01em` |
| Stat Numeral | Display | `clamp(2rem, 3.4vw, 2.75rem)` | `30px` | `600` | `1.1` | `-0.02em` |
| Lead / Subhead | Sans | `16px–18px` | `15px` | `400` | `1.6` | `0` |
| Body | Sans | `16px` | `15px` | `400` | `1.55` | `0` |
| Small / Card Meta | Sans | `14px` | `13px–14px` | `400–500` | `1.45` | `0` |
| Nav Link | Sans | `13px` | `14px` (drawer) | `500` | `1` | `0.06em` uppercase |
| Button Primary | Sans | `13px–14px` | `13px` | `600` | `1` | `0.1em` uppercase |
| Eyebrow Tag | Sans | `12px` | `11px` | `600` | `1.2` | `0.12em` uppercase |
| Footer Link / Legal | Sans | `12px` | `12px` | `400` | `1.6` | `0` |

### 1.3 Spacing, Layout & Container Widths

- **Base spacing unit:** `4px` (`0.25rem`)
- **Section vertical padding:** `py-14 md:py-20 lg:py-24` (`56px` mobile / `80px` tablet / `96px` desktop)
- **Container max-widths:**
  - Standard content: `max-w-[1280px]` (`80rem`), horizontal gutter `px-4 sm:px-6 lg:px-8`
  - Narrow prose / forms / legal: `max-w-[820px]`
  - Wide showcase / hero: `max-w-[1440px]` centered, background bands **100% full-bleed**
- **Grid gap:** `gap-4` (compact pills/stats), `gap-6` (cards), `gap-8` to `gap-12` (two-column splits)

### 1.4 Border Radii, Borders & Elevation

Scaler's 2026 visual identity is **sharp, architectural, flat-with-hairlines**:
- `--radius-none: 0px` — Buttons, nav items, inputs, primary editorial cards, modals, announcement/sticky bars, tabs.
- `--radius-sm: 4px` — Subtle media thumbnails, small tags, icon badges inside cards.
- `--radius-pill: 9999px` — Only circular floating WhatsApp / Chat bubble trigger and status indicator dots.
- **Hairlines over shadows:** Prefer `border border-[#e4e4e4]` on light cards and `border border-white/15` on dark `#011845` cards. Reserve shadows strictly for overlays/popups/floating widgets (`--shadow-popover: 0 12px 36px rgba(1, 24, 69, 0.14)`, `--shadow-float: 0 8px 24px rgba(1, 24, 69, 0.18)`).

### 1.5 Z-Index Layers

| Layer | z-index | Elements |
| --- | --- | --- |
| Base content | `0` | Page sections, backgrounds |
| Local sticky | `20` | Section sub-nav / sticky college filters |
| Bottom sticky CTA | `40` | Fixed midnight-navy callback strip |
| Top navbar | `50` | Sticky white header + mega dropdowns |
| Floating widgets | `60` | Chat assistant launcher & WhatsApp bubble (offset above bottom bar) |
| Drawer backdrop & panel | `80` / `90` | Mobile navigation drawer |
| Modals / Popups | `100` / `110` | `LoginPopup`, `SignupPopup`, `UniversalPopup`, open chat window |

---

## 2. Layout Map Per Page

### Global Shell (`app/layout.js`)
- `<main>` is **full-bleed** (`w-full`) so alternating white, ice-blue, and midnight-navy bands span 100% viewport width without an outer `.container` constraint.
- Sticky **Header** (`65px` desktop, `60px` mobile) at top (`z-50`).
- **Footer** (`#fafafa` light multi-column directory + categorized link strips + subtle watermark typography).
- **Bottom Sticky Callback Strip** (`#011a53`, `48px` height, phone link + "Request a Call ↗" scrolling/linking to `#counselling-form` or `/counselling`).
- **FaqChatbot** + **WhatsAppChat** stacked cleanly bottom-right above the sticky bar so they never overlap CTA text on mobile.
- **LoginPopup**, **SignupPopup**, **UniversalPopup** mounted and preserving every existing `localStorage` key and API payload.

### Home (`/`)
Full alternating editorial rhythm inspired by `scaler.com`:
1. **Announcement Strip** (`AnimatedBanner`): crisp slim `#011845` top announcement strip rotating CourseAdmission batch messages.
2. **Hero Section** (White + subtle CSS radial perspective grid lines):
   - Centered `< FREE 2026 ADMISSION GUIDANCE >` eyebrow in `#004ce5`
   - Bold 2-line Display H1 with subtle `#e9f1ff` highlight box around one anchor word and cyan→blue gradient accent on the concluding phrase
   - concise value proposition subtitle
   - Horizontal fading marquee of top streams/programs (`B.Tech Engineering · MBBS Medical · MBA Management · BCA/MCA · Bihar Credit Card · Law & Pharmacy`)
   - Two sharp CTAs side-by-side (stacked on 390px): primary `#004ce5` `EXPLORE COLLEGES` + outlined `#011a53` `FREE COUNSELLING`
3. **Hero Showcase + Lead Form Band** (Anchored dark-navy framed split container echoing Scaler's hero media showcase):
   - Left: Editorial CourseAdmission highlights panel with 4 trust points & `TODO:` placeholder slot for campus/mentorship banner photo
   - Right: Inline **Free Admission Guidance Form** (exact original fields: `name`, `phone`, `course`, `interestedCollege`, `budget` → `POST /api/leads`)
4. **Partner / Exam Trust Strip**: clean monochrome wordmark strip of major Indian entrance exams / accreditation boards (original text-based typographic marks — JEE, NEET, CAT, BITSAT, CLAT, UGC/AICTE info tags, no third-party trademarks).
5. **Midnight-Navy Value Band (`#00236e` / `#011845`)** — mirrors "Built Different, Designed to Last":
   - Eyebrow + white H2 + 3-tab interactive showcase switcher (`Stream Guidance`, `Bihar Credit Card`, `Direct Comparison`) with sliding details panel & dual CTA (`EXPLORE COLLEGES` white button + `BOOK COUNSELLING` royal blue button).
6. **Stream Explorer Bento Grid** (White canvas) — mirrors "Find the AI Path for your role" / "Practice the real work":
   - Two flagship blue-gradient bento cards (`Engineering & Tech`, `Medical & Healthcare`) with inner sharp pill tags + 6 hairline-bordered course cards (`Management`, `Computer Applications`, `Commerce`, `Law`, `Pharmacy`, `Agriculture`) linking to `/colleges?stream=...`.
7. **Top Ranked Colleges Grid** (Soft `#fafafa` band):
   - 3-column architectural hairline card grid of the 6 featured NIRF colleges (`IIT Bombay`, `IIT Delhi`, `IIT Madras`, `AIIMS Delhi`, `IIM Ahmedabad`, `NIT Trichy`) with crisp rank badge, fees, placement average, and link to `/colleges`.
8. **Outcome / Impact Stats Strip** (Full-bleed visual frame with overlapping 4-column white hairline stat grid + light ice-blue callout ribbon echoing `96% / 25LPA / 150% / ₹48 LPA`):
   - `10,000+` Students Guided · `1,200+` Colleges Listed · `100%` Free Guidance · `₹4 Lakh` Bihar Credit Card Cap
   - Callout ribbon: `Explore 2026 Bihar Student Credit Card Eligible Colleges` → CTA button to `/bihar-credit-card`.
9. **Counselor / Mentorship Carousel & Testimonials** (Original CourseAdmission counselors from existing `/counselling` page — Dr. Arnav Kumar, Prof. Rajesh Singh, Ms. Priya Sharma — plus `TODO:` for real student review quotes).
10. **Editorial Guides & Exams Desk** (3-column hairline cards linking to `/jee-main-2026`, `/neet-2026`, `/cat-2026`, `/careers-after-12th`, `/courses-after-12th`).
11. **Interactive FAQ Accordion** (Reusing existing CourseAdmission counselling FAQs + Bihar Credit Card FAQs from `app/data/faqData.js`).

### Listing & Discovery Pages (`/colleges`, `/engineering`, `/medical`, `/other-courses`, `/exams`, `/compare`)
- **Slim Hero Header** (Ice-blue/white or `/academy/`-inspired teal→royal→white wash on flagship stream pages with crisp breadcrumb, H1, count badge, and search bar).
- **Sticky Filter Bar** (hairline bordered white bar with crisp `0px` select inputs, search input, clear button).
- **3-column Architectural College Cards** (`1px solid #e4e4e4`, subtle `#004ce5` top/border hover accent, type/stream hairline badges, location icon, hover arrow).
- **Pagination Bar** (sharp bordered Previous / Page Indicator / Next controls, min 44px tap targets).
- `/compare`: sticky horizontal-scrollable comparison matrix (`#011845` header row, crisp zebra hairline rows, remove chip per column) + selectable college grid below.
- `/exams`: horizontal scrollable sharp tab strip replacing bubbly pills + rich structured 2-column detail grid cards + preparation checklist.

### Detail Pages (`/colleges/[slug]`, `/bihar-college/[slug]`)
- Clean hero header card with back link, college name H1, hairline metadata pills (`City, State`, `Government / Private`, `Stream`, `Active`).
- 2-column desktop layout (main tabbed content `Overview / Details / Contact` or fees/courses + sticky sidebar with `AdmissionForm` lead capture card & quick action buttons — preserving the existing `hasSubmitted` gate on `/colleges/[slug]`).

### Exam Guides & Resource Pages (`/neet-2026`, `/jee-main-2026`, `/cat-2026`, `/bitsat-2026`, `/counselling`, `/courses-after-12th`, `/careers-after-12th`)
- Consistent sharp subpage hero + 4-column key metric strip + hairline structured tables/cards + interactive FAQ accordion + embedded inquiry/counselling form (same exact fields & handlers).

### Forms, Auth, Info & Credit Card Pages (`/bihar-credit-card`, `/bihar-credit-card-eligible`, `/ask-question`, `/write-review`, `/about-us`, `/contact-us`, `/privacy-policy`, `/terms-of-use`)
- Structured 2-column or narrow editorial prose (`max-w-[820px]`) layout with numbered section headers (`01`, `02`, ... echoing Scaler's architectural numbered index style), sharp tables, and hairline form cards.

### App Utility Pages (`/dashboard`, `/admin`, `/admin/leads`, `/test-popup`)
- Consistent tokens, typography, sharp `#011845` table headers, status badges, horizontal scroll wrapper on tables, CSV export button, and `Call / WhatsApp` action links. No changes to auth/sessionStorage/fetch logic.

---

## 3. Component Inventory

### Shared UI Primitives (`app/components/ui/`)
1. **`Icons.js`** — Lightweight, zero-dependency inline SVG icon set (ChevronDown, ArrowRight, ArrowUpRight, Search, Menu, X, MapPin, Building2, BookOpen, CheckCircle2, Phone, Mail, MessageCircle, ShieldCheck, GraduationCap, Compass, Clock, Award, BarChart3, Sparkles, Plus, Minus, ExternalLink).
2. **`Button.js`** — Variants: `primary` (`#004ce5` fill, white text, sharp `0px`), `secondary` (white fill, `1px solid #011a53`, navy text), `ghost` (transparent, hover `#f5f5f5`), `light` (white fill, navy text for dark bands), `danger` (`#b91c1c`). Sizes: `sm`, `md`, `lg` (mobile tap target ≥ 44px on primary controls). Supports `as="link"` via Next `Link` or native `<button>`.
3. **`Container.js`** — Width presets: `default` (`1280px`), `wide` (`1440px`), `narrow` (`820px`).
4. **`SectionHeading.js`** — Bracketed `< EYEBROW >` tag + Display H2 + muted subtitle; `align="left" | "center"` and `tone="light" | "dark"`.
5. **`Card.js`** — Hairline bordered `0px` architectural card with optional `interactive` hover border shift (`#e4e4e4 → #004ce5`), `tone="light" | "dark" | "blue"`.
6. **`Badge.js`** — Sharp/subtle uppercase tag (`neutral`, `blue`, `navy`, `success`, `warning`, `danger`, `outline-light`).
7. **`Accordion.js`** — Accessible keyboard-navigable accordion (`aria-expanded`, `aria-controls`, smooth CSS grid-row expand animation, reduced-motion safe).
8. **`Carousel.js`** — Touch/drag + arrow-button horizontal track with snap alignment, dot/bar indicators, and accessible `aria-label` controls (pure React/CSS, zero extra dependency).
9. **`Modal.js`** — Accessible modal shell (`role="dialog"`, `aria-modal="true"`, Escape-to-close, focus trap & scroll lock, backdrop blur/darken, sharp architectural container).
10. **`Input.js`** — Exports `Input`, `Select`, `Textarea`, `FieldLabel`, `FieldError` with crisp `1px solid #d1d5dc`, `0px` radius, `min-h-[44px]`, and visible `#004ce5` focus ring.
11. **`Skeleton.js`** — Shimmer loading skeleton blocks for colleges/tables/detail pages.
12. **`Reveal.js`** — Lightweight `IntersectionObserver` scroll-reveal wrapper (GPU `transform` + `opacity` only; respects `prefers-reduced-motion`).

### Layout & Feature Components (`app/components/`)
- **`Header.js`** — Sticky white bar (`65px`), logo (`CourseAdmission` SVG geometric mark + wordmark + `RG ARNAV EDU CONSULTANCY`), desktop nav with **Programs / Colleges** mega-menu dropdown and **Resources / Exams** dropdown, compact expandable/inline search bar routing to `/colleges?search=...`, `Login` (outlined navy) + `Sign Up` (solid `#004ce5`, retains `.signup-btn` class!), logged-in user greeting + Logout button, mobile slide-in drawer (`< 1024px`).
- **`Footer.js`** — Light `#fafafa` multi-column directory (Brand + address/app-free tagline + contact, Explore Streams, Entrance Exams, Bihar Credit Card, Company & Legal) + horizontal categorized link strips + subtle typographic watermark (`#CourseAdmission`).
- **`StickyCallBar.js`** — Fixed bottom `#011a53` bar (`48px`), phone link `+91-8809976942`, and `Request a Call ↗` CTA linking to `/counselling`.
- **`AnimatedBanner.js`** — Slim `#011845` rotating announcement bar with clean fade/slide text transition.
- **`AdmissionForm.js`** — Restyled lead capture form (exact `name`, `phone`, `message` → `POST /api/leads`).
- **`LoginPopup.js`** — Restyled inside `Modal` (exact login + forgot password OTP steps, endpoints, and `localStorage` keys).
- **`SignupPopup.js`** — Restyled inside `Modal` (exact 3-step OTP signup, step indicator progress bar, endpoints, and `localStorage` keys).
- **`UniversalPopup.js`** — Restyled inside `Modal` (exact click interception on `/colleges/`, `/engineering`, `/medical`, exact validation, `hasSubmitted` localStorage key, and redirect).
- **`FaqChatbot.js`** — Restyled sharp navy/blue chat panel anchored above sticky bar (`bottom: 68px` mobile / `64px` desktop) with working quick-reply buttons (fixes stale closure bug on click while keeping exact `faqData` lookup logic).
- **`WhatsAppChat.js`** — Compact circular green WhatsApp action icon (`48px`, `bottom: 68px` / `132px` so it never collides with `FaqChatbot` launcher or sticky bar!).

---

## 4. Interaction & Motion Spec

- **Curve & Duration:**
  - Micro-interactions (color, border, background, underline): `150ms cubic-bezier(0.4, 0, 0.2, 1)` (matches captured `scaler.com` transitions).
  - Structural transitions (drawers, modals, tabs, dropdowns, accordion): `280ms–320ms cubic-bezier(0.22, 1, 0.36, 1)`.
  - Scroll reveals: `500ms cubic-bezier(0.22, 1, 0.36, 1)`, subtle `translateY(16px) → 0` + `opacity: 0 → 1`.
- **Hover states:**
  - Buttons: subtle background darken (`#004ce5 → #003bb3`), diagonal arrow icons shift `translate(2px, -2px)`.
  - Cards: border transitions `#e4e4e4 → #004ce5` (or `#011a53`), subtle `translateY(-2px)` lift without heavy blur shadow.
  - Nav dropdown triggers: bottom `#004ce5` active underline + rotated chevron `180deg`.
- **Marquee strip:** Smooth infinite CSS `@keyframes marquee` (`32s linear infinite`), paused on hover/focus.
- **Sticky header:** Solid `#ffffff` with `backdrop-blur-md bg-white/95` and `border-b border-[#e4e4e4]` after scroll.
- **Reduced motion:** `@media (prefers-reduced-motion: reduce)` disables marquee motion, scroll-reveal transforms, and smooth animations while keeping instant readable visibility.

---

## 5. Responsive Rules

| Breakpoint | Width | Key Changes |
| --- | --- | --- |
| Small mobile | `320px–639px` | Single-column stacks, hero CTAs full-width stacked, stats `2x2` grid, header Logo + hamburger (min 44px touch targets), zero horizontal overflow, sticky bar condensed to short CTA + phone. |
| Tablet portrait | `640px–767px` | Hero CTAs side-by-side, courses/colleges `2-col`, footer `2-col`, filter bar wraps cleanly. |
| Tablet landscape | `768px–1023px` | Header keeps compact logo + hamburger (like Scaler at 768px), stats `4-col`, bento grids `2-col`. |
| Desktop | `1024px–1279px` | Full single-row desktop nav (`HOME`, `COLLEGES`, `STREAMS ▾`, `EXAMS ▾`, `BIHAR CC`, `COUNSELLING`, `COMPARE`) + `Login` + `SIGN UP`, 2-col hero showcase + lead form, 3-col college grid. |
| Large desktop | `1280px–1440px+` | Full `1280px` container centered with generous `96px` vertical section breathing room; full-bleed background bands edge-to-edge. |

---

## 6. Mapping Table: Scaler.com → CourseAdmission

| Scaler.com Pattern | CourseAdmission Equivalent | Notes |
| --- | --- | --- |
| Sticky white single-row header with dropdowns (`PROGRAM`, `RESOURCES`) + `Login` + `PLACEMENT REPORT` | Sticky white `Header.js` with `STREAMS ▾` mega menu (Engineering, Medical, Other Courses, Colleges), `EXAMS ▾` dropdown (Exam Hub, NEET, JEE, CAT, BITSAT, Careers/Courses after 12th), direct links (`BIHAR CREDIT CARD`, `COMPARE`, `FREE COUNSELLING`), `Login` + `SIGN UP` | Preserves all original menu routes & auth logic; adds search toggle |
| `< EYEBROW >` + 74px Clash Grotesk Hero + gradient word + fading marquee + 2 sharp CTAs | `< FREE 2026 ADMISSION GUIDANCE >` + Space Grotesk H1 + stream marquee + `EXPLORE COLLEGES` / `FREE COUNSELLING` CTAs | Original CourseAdmission copy & radial perspective CSS lines |
| Hero video/showcase banner below fold | Dark-navy framed split showcase + inline Free Admission Guidance Form (`POST /api/leads`) | Replaces passive media with high-conversion lead form (`TODO:` for campus photo) |
| Dark midnight-navy `#00236e` "Built Different" tabbed band | Midnight-navy "Admission Guidance, Built Around You" 3-tab band (`Stream Guidance`, `Bihar Credit Card`, `Direct Comparison`) | Interactive tabs with sharp white + royal blue CTAs |
| Royal-blue gradient "Learning Labs" bento cards | Flagship gradient cards for **Engineering (B.Tech)** & **Medical (MBBS)** + hairline cards for 6 other streams | Links to `/colleges?stream=...` |
| People / Instructors portrait grid | Expert Counselors showcase (`Dr. Arnav Kumar`, `Prof. Rajesh Singh`, `Ms. Priya Sharma` from existing `/counselling` page) | Initials/geometric avatars with `TODO:` markers for real portraits |
| Stats overlap strip (`96% / 25LPA / 150% / ₹48 LPA`) + ice-blue banner ribbon | Impact Stats (`10,000+`, `1,200+`, `100%`, `₹4L`) + Bihar Student Credit Card eligibility ribbon | Uses existing CourseAdmission metrics |
| Editorial blog 3-column grid | Entrance Exam & Career Guides 3-column grid (`JEE Main 2026`, `NEET 2026`, `CAT 2026` + resource links) | Links to real internal pages |
| Bottom dark sticky callback bar + WhatsApp icon | `StickyCallBar.js` (`+91-8809976942` + `Request a Call ↗`) + `FaqChatbot` + `WhatsAppChat` | Stacked cleanly to prevent overlap on 320px–1440px |
| Multi-column light footer + categorized directory + bottom `#Create Impact` SVG | Light `#fafafa` `Footer.js` with real links (`Resources`, `Exams`, `Bihar Credit Card`, `About & Legal`, `Contact`) + subtle `#CourseAdmission` typographic watermark | Zero Scaler branding or broken links |
| `/academy/` teal→blue→white subpage hero | Used on flagship stream & counselling pages (`/engineering`, `/medical`, `/counselling`, `/bihar-credit-card`) | Creates strong subpage hierarchy |
| "Talk to a counsellor" CTA / modal | `AdmissionForm.js`, `UniversalPopup.js`, `/counselling` | All lead fields & API payloads preserved verbatim |

---

## 7. Preserved Contracts (Zero Business Logic Changes)

- All `app/api/**`, `prisma/**`, `lib/**`, `scripts/**`, `data/**`, `next.config.js`, and `package.json` scripts remain untouched.
- `localStorage` keys preserved verbatim: `userName`, `userPhone`, `userEmail`, `isLoggedIn`, `hasSubmitted`.
- `sessionStorage` keys on `/dashboard` preserved verbatim: `hasSubmittedLead`, `userName`.
- `.signup-btn` class preserved on Sign Up trigger so `LoginPopup`'s cross-modal switch keeps working.
- API call signatures preserved verbatim: `/api/login`, `/api/signup`, `/api/send-otp`, `/api/verify-otp`, `/api/forgot-password`, `/api/leads`, `/api/colleges`, `/api/college/[slug]`, `/api/bihar-eligible-colleges`, `/api/bihar-college/[slug]`, `/api/ask-question`, `/api/write-review`.
