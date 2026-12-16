"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import SignupPopup from "./SignupPopup";
import LoginPopup from "./LoginPopup";
import {
  BrandMark,
  ChevronDownIcon,
  SearchIcon,
  MenuIcon,
  CloseIcon,
  ArrowRightIcon,
  PhoneIcon,
  GraduationCapIcon,
  StethoscopeIcon,
  BookOpenIcon,
  BuildingIcon,
  CompassIcon,
  AwardIcon,
  WalletIcon,
  BarChartIcon,
} from "./ui/Icons";

const STREAM_MENU = [
  {
    name: "Engineering (B.Tech / BE)",
    desc: "IITs, NITs, IIITs & top private engineering colleges",
    href: "/engineering",
    Icon: GraduationCapIcon,
  },
  {
    name: "Medical (MBBS / BDS)",
    desc: "AIIMS, government & private healthcare institutes",
    href: "/medical",
    Icon: StethoscopeIcon,
  },
  {
    name: "Other Popular Courses",
    desc: "MBA, BBA, BCA, Law, Pharmacy, Design & Agriculture",
    href: "/other-courses",
    Icon: BookOpenIcon,
  },
  {
    name: "Browse All Colleges",
    desc: "Filter 1,200+ colleges by state, stream, and type",
    href: "/colleges",
    Icon: BuildingIcon,
  },
];

const RESOURCES_MENU = [
  { name: "Entrance Exams Hub", href: "/exams", tag: "All 2026" },
  { name: "JEE Main 2026 Guide", href: "/jee-main-2026", tag: "Engineering" },
  { name: "NEET 2026 Guide", href: "/neet-2026", tag: "Medical" },
  { name: "CAT 2026 Guide", href: "/cat-2026", tag: "MBA" },
  { name: "BITSAT 2026 Guide", href: "/bitsat-2026", tag: "BITS" },
  { name: "Courses After 12th", href: "/courses-after-12th", tag: "Guide" },
  { name: "Careers After 12th", href: "/careers-after-12th", tag: "Guide" },
  { name: "Ask a Question", href: "/ask-question", tag: "Q&A" },
  { name: "Write a Review", href: "/write-review", tag: "Community" },
];

const MOBILE_MENU_ITEMS = [
  { name: "HOME", link: "/", Icon: CompassIcon },
  { name: "ENGINEERING", link: "/engineering", Icon: GraduationCapIcon },
  { name: "MEDICAL", link: "/medical", Icon: StethoscopeIcon },
  { name: "OTHER COURSES", link: "/other-courses", Icon: BookOpenIcon },
  { name: "EXAMS 2026", link: "/exams", Icon: AwardIcon },
  { name: "BIHAR CREDIT CARD", link: "/bihar-credit-card", Icon: WalletIcon },
  { name: "FREE COUNSELLING", link: "/counselling", Icon: CompassIcon },
  { name: "COLLEGES", link: "/colleges", Icon: BuildingIcon },
  { name: "COMPARE", link: "/compare", Icon: BarChartIcon },
];

export default function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [userName, setUserName] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef(null);
  const searchInputRef = useRef(null);

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      const name = localStorage.getItem("userName");
      const loggedIn = localStorage.getItem("isLoggedIn");
      if (loggedIn === "true" && name) {
        setUserName(name);
        setIsLoggedIn(true);
      }
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    };
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpenDropdown(null);
        setShowSearch(false);
        setIsMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    if (showSearch) {
      searchInputRef.current?.focus();
    }
  }, [showSearch]);

  useEffect(() => {
    if (!isMenuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isMenuOpen]);

  const handleLogout = () => {
    localStorage.clear();
    setUserName("");
    setIsLoggedIn(false);
    window.location.href = "/";
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const q = searchQuery.trim();
    setShowSearch(false);
    setIsMenuOpen(false);
    if (q) {
      router.push(`/colleges?search=${encodeURIComponent(q)}`);
    } else {
      router.push("/colleges");
    }
  };

  const navLinkClass = (active) =>
    `relative inline-flex items-center gap-1 h-[64px] px-2 xl:px-3 text-[11px] xl:text-[12px] font-medium uppercase tracking-[0.04em] xl:tracking-[0.06em] whitespace-nowrap transition-colors duration-150 ${
      active ? "text-[#004ce5]" : "text-[#121212] hover:text-[#004ce5]"
    }`;

  return (
    <>
      <header
        ref={navRef}
        className={`sticky top-0 z-50 w-full border-b border-[#e4e4e4] transition-colors duration-150 ${
          scrolled ? "bg-white/95 backdrop-blur-md" : "bg-white"
        }`}
      >
        <div className="mx-auto flex h-[64px] w-full max-w-[1440px] items-center justify-between gap-2 xl:gap-4 px-4 sm:px-6 lg:px-5 xl:px-8">
          {/* Logo */}
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2 xl:gap-2.5 group"
            onClick={() => setOpenDropdown(null)}
          >
            <BrandMark className="h-8 w-8 shrink-0 transition-transform duration-150 group-hover:scale-[1.03]" />
            <div className="leading-none">
              <span className="block font-[var(--font-display)] text-[16px] xl:text-[17px] font-bold tracking-[-0.03em] text-[#011845]">
                CourseAdmission
              </span>
              <span className="mt-0.5 block lg:hidden xl:block text-[9px] font-semibold uppercase tracking-[0.12em] text-[#616161]">
                RG Arnav Edu Consultancy
              </span>
            </div>
          </Link>

          {/* Desktop Primary Nav (1024px+) */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-0 xl:gap-1"
          >
            {/* Streams Mega Menu */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown("streams")}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                aria-expanded={openDropdown === "streams"}
                aria-haspopup="menu"
                onClick={() =>
                  setOpenDropdown((d) => (d === "streams" ? null : "streams"))
                }
                className={`${navLinkClass(
                  ["/engineering", "/medical", "/other-courses", "/colleges"].includes(
                    pathname
                  ) || openDropdown === "streams"
                )} cursor-pointer`}
              >
                STREAMS
                <ChevronDownIcon
                  size={14}
                  className={`transition-transform duration-150 ${
                    openDropdown === "streams" ? "rotate-180" : ""
                  }`}
                />
                {openDropdown === "streams" && (
                  <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-[#004ce5]" />
                )}
              </button>

              {openDropdown === "streams" && (
                <div
                  role="menu"
                  className="animate-modal-in absolute left-0 top-[64px] w-[540px] border border-[#e4e4e4] border-t-2 border-t-[#004ce5] bg-white p-4 shadow-[0_12px_36px_rgba(1,24,69,0.14)]"
                >
                  <p className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#616161]">
                    Explore Academic Streams
                  </p>
                  <div className="grid grid-cols-2 gap-1.5">
                    {STREAM_MENU.map((item) => {
                      const Icon = item.Icon;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          role="menuitem"
                          onClick={() => setOpenDropdown(null)}
                          className="group flex items-start gap-3 p-3 border border-transparent hover:border-[#c8daff] hover:bg-[#e9f1ff]/50 transition-colors"
                        >
                          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center bg-[#f5f5f5] text-[#004ce5] group-hover:bg-[#004ce5] group-hover:text-white transition-colors">
                            <Icon size={17} />
                          </span>
                          <span>
                            <span className="block text-[13px] font-semibold text-[#011845] group-hover:text-[#004ce5]">
                              {item.name}
                            </span>
                            <span className="mt-0.5 block text-[12px] leading-[1.35] text-[#52525c]">
                              {item.desc}
                            </span>
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                  <div className="mt-3 flex items-center justify-between border-t border-[#e4e4e4] px-3 pt-3">
                    <span className="text-[12px] text-[#52525c]">
                      Need help shortlisting colleges?
                    </span>
                    <Link
                      href="/counselling"
                      onClick={() => setOpenDropdown(null)}
                      className="inline-flex items-center gap-1 text-[12px] font-semibold uppercase tracking-[0.06em] text-[#004ce5] hover:text-[#003bb3]"
                    >
                      Free Counselling <ArrowRightIcon size={13} />
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link href="/colleges" className={navLinkClass(pathname === "/colleges")}>
              COLLEGES
              {pathname === "/colleges" && (
                <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-[#004ce5]" />
              )}
            </Link>

            <Link
              href="/bihar-credit-card"
              className={navLinkClass(pathname === "/bihar-credit-card")}
            >
              BIHAR CC
              {pathname === "/bihar-credit-card" && (
                <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-[#004ce5]" />
              )}
            </Link>

            <Link href="/compare" className={navLinkClass(pathname === "/compare")}>
              COMPARE
              {pathname === "/compare" && (
                <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-[#004ce5]" />
              )}
            </Link>

            {/* Resources & Exams Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown("resources")}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                aria-expanded={openDropdown === "resources"}
                aria-haspopup="menu"
                onClick={() =>
                  setOpenDropdown((d) => (d === "resources" ? null : "resources"))
                }
                className={`${navLinkClass(
                  ["/exams", "/jee-main-2026", "/neet-2026", "/cat-2026", "/bitsat-2026"].includes(
                    pathname
                  ) || openDropdown === "resources"
                )} cursor-pointer`}
              >
                <span className="xl:hidden">EXAMS</span>
                <span className="hidden xl:inline">EXAMS &amp; GUIDES</span>
                <ChevronDownIcon
                  size={14}
                  className={`transition-transform duration-150 ${
                    openDropdown === "resources" ? "rotate-180" : ""
                  }`}
                />
                {openDropdown === "resources" && (
                  <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-[#004ce5]" />
                )}
              </button>

              {openDropdown === "resources" && (
                <div
                  role="menu"
                  className="animate-modal-in absolute right-0 top-[64px] w-[320px] border border-[#e4e4e4] border-t-2 border-t-[#004ce5] bg-white p-2 shadow-[0_12px_36px_rgba(1,24,69,0.14)]"
                >
                  {RESOURCES_MENU.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      role="menuitem"
                      onClick={() => setOpenDropdown(null)}
                      className="flex items-center justify-between px-3 py-2.5 text-[13px] font-medium text-[#121212] hover:bg-[#e9f1ff]/60 hover:text-[#004ce5] transition-colors"
                    >
                      <span>{item.name}</span>
                      <span className="text-[10px] font-semibold uppercase tracking-[0.06em] text-[#616161]">
                        {item.tag}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/counselling"
              className={navLinkClass(pathname === "/counselling")}
            >
              COUNSELLING
              {pathname === "/counselling" && (
                <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-[#004ce5]" />
              )}
            </Link>
          </nav>

          {/* Right Action Area */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setShowSearch((s) => !s)}
              aria-label="Toggle college search"
              aria-expanded={showSearch}
              className="hidden sm:inline-flex h-10 w-10 items-center justify-center border border-[#e4e4e4] bg-white text-[#011845] cursor-pointer transition-colors hover:border-[#004ce5] hover:text-[#004ce5]"
            >
              {showSearch ? <CloseIcon size={16} /> : <SearchIcon size={16} />}
            </button>

            <div className="hidden lg:flex items-center gap-2">
              {isLoggedIn ? (
                <>
                  <span className="px-2 text-[13px] font-semibold text-[#011845] max-w-[140px] truncate">
                    Hi, {userName}
                  </span>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="inline-flex h-[38px] items-center justify-center border border-[#b91c1c] bg-white px-4 text-[12px] font-semibold uppercase tracking-[0.06em] text-[#b91c1c] cursor-pointer transition-colors hover:bg-[#b91c1c] hover:text-white"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => setShowLogin(true)}
                    className="inline-flex h-[38px] items-center justify-center border border-[#011a53] bg-white px-3 xl:px-4 text-[12px] xl:text-[13px] font-medium text-[#011a53] cursor-pointer whitespace-nowrap transition-colors hover:bg-[#e9f1ff]"
                  >
                    Login
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowSignup(true)}
                    className="signup-btn inline-flex h-[40px] items-center justify-center bg-[#004ce5] px-3.5 xl:px-5 text-[11px] xl:text-[12px] font-semibold uppercase tracking-[0.06em] xl:tracking-[0.08em] text-white cursor-pointer whitespace-nowrap transition-colors hover:bg-[#003bb3]"
                  >
                    Sign Up
                  </button>
                </>
              )}
            </div>

            {/* Mobile / Tablet Hamburger */}
            <button
              type="button"
              onClick={() => setIsMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={isMenuOpen}
              className="inline-flex lg:hidden h-11 w-11 items-center justify-center border border-[#e4e4e4] bg-white text-[#011845] cursor-pointer hover:border-[#004ce5]"
            >
              <MenuIcon size={20} />
            </button>
          </div>
        </div>

        {/* Expandable Search Bar Row */}
        {showSearch && (
          <div className="border-t border-[#e4e4e4] bg-[#fafaf9]">
            <form
              onSubmit={handleSearchSubmit}
              className="mx-auto flex w-full max-w-[1280px] items-center gap-2 px-4 py-3 sm:px-6 lg:px-8"
            >
              <SearchIcon size={17} className="text-[#52525c] shrink-0" />
              <input
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search colleges, cities, or courses..."
                aria-label="Search colleges"
                className="flex-1 min-h-[40px] bg-transparent text-[15px] text-[#121212] placeholder:text-[#616161] focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex h-[40px] items-center justify-center bg-[#004ce5] px-5 text-[12px] font-semibold uppercase tracking-[0.08em] text-white cursor-pointer hover:bg-[#003bb3]"
              >
                Search
              </button>
            </form>
          </div>
        )}
      </header>

      {/* Mobile Slide-In Navigation Drawer */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-[90] lg:hidden" role="dialog" aria-modal="true" aria-label="Mobile menu">
          <div
            onClick={() => setIsMenuOpen(false)}
            className="fixed inset-0 bg-[#011845]/60 backdrop-blur-[2px]"
            aria-hidden="true"
          />
          <div className="animate-drawer-in fixed inset-y-0 right-0 flex w-full max-w-[320px] flex-col bg-white shadow-[0_12px_36px_rgba(1,24,69,0.22)]">
            <div className="flex items-center justify-between border-b border-[#e4e4e4] bg-[#011845] px-5 py-4 text-white">
              <div className="flex items-center gap-2.5">
                <BrandMark className="h-7 w-7" />
                <div>
                  <p className="font-[var(--font-display)] text-[15px] font-bold leading-none">
                    CourseAdmission
                  </p>
                  <p className="mt-0.5 text-[9px] uppercase tracking-[0.12em] text-white/70">
                    RG Arnav Edu Consultancy
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsMenuOpen(false)}
                aria-label="Close menu"
                className="inline-flex h-10 w-10 items-center justify-center border border-white/25 text-white cursor-pointer hover:bg-white/10"
              >
                <CloseIcon size={18} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto">
              {/* Mobile Search */}
              <form
                onSubmit={handleSearchSubmit}
                className="flex items-center border-b border-[#e4e4e4] p-4 gap-2"
              >
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search colleges..."
                  aria-label="Search colleges"
                  className="flex-1 min-h-[42px] border border-[#d1d5dc] px-3 text-[14px] text-[#121212] focus:border-[#004ce5] focus:outline-none"
                />
                <button
                  type="submit"
                  className="h-[42px] bg-[#004ce5] px-4 text-[12px] font-semibold uppercase tracking-[0.06em] text-white"
                >
                  Go
                </button>
              </form>

              {isLoggedIn && (
                <div className="border-b border-[#e4e4e4] bg-[#e9f1ff] px-5 py-3">
                  <p className="text-[13px] font-semibold text-[#011845]">
                    Signed in as {userName}
                  </p>
                </div>
              )}

              <nav aria-label="Mobile navigation" className="divide-y divide-[#f0f0f0]">
                {MOBILE_MENU_ITEMS.map((item) => {
                  const Icon = item.Icon;
                  const active = pathname === item.link;
                  return (
                    <Link
                      key={item.link}
                      href={item.link}
                      onClick={() => setIsMenuOpen(false)}
                      className={`flex min-h-[48px] items-center justify-between px-5 py-3 text-[13px] font-semibold uppercase tracking-[0.06em] transition-colors ${
                        active
                          ? "bg-[#e9f1ff] text-[#004ce5]"
                          : "text-[#121212] hover:bg-[#fafaf9] hover:text-[#004ce5]"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <Icon size={16} className={active ? "text-[#004ce5]" : "text-[#52525c]"} />
                        {item.name}
                      </span>
                      <ArrowRightIcon size={14} className="text-[#9f9fa9]" />
                    </Link>
                  );
                })}
              </nav>

              <div className="border-t border-[#e4e4e4] p-5 space-y-2.5">
                {isLoggedIn ? (
                  <button
                    type="button"
                    onClick={() => {
                      handleLogout();
                      setIsMenuOpen(false);
                    }}
                    className="w-full min-h-[44px] bg-[#b91c1c] text-[13px] font-semibold uppercase tracking-[0.08em] text-white cursor-pointer"
                  >
                    Logout
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setShowLogin(true);
                        setIsMenuOpen(false);
                      }}
                      className="w-full min-h-[44px] border border-[#011a53] bg-white text-[13px] font-semibold uppercase tracking-[0.08em] text-[#011a53] cursor-pointer"
                    >
                      Login
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setShowSignup(true);
                        setIsMenuOpen(false);
                      }}
                      className="w-full min-h-[44px] bg-[#004ce5] text-[13px] font-semibold uppercase tracking-[0.08em] text-white cursor-pointer"
                    >
                      Sign Up Free
                    </button>
                  </>
                )}
              </div>
            </div>

            <div className="border-t border-[#e4e4e4] bg-[#fafaf9] px-5 py-4">
              <a
                href="tel:+918809976942"
                className="flex items-center justify-center gap-2 text-[13px] font-semibold text-[#011845]"
              >
                <PhoneIcon size={15} className="text-[#004ce5]" />
                +91-8809976942
              </a>
            </div>
          </div>
        </div>
      )}

      <SignupPopup
        isOpen={showSignup}
        onClose={() => setShowSignup(false)}
        onSuccess={(name) => {
          setUserName(name);
          setIsLoggedIn(true);
          setShowSignup(false);
        }}
      />
      <LoginPopup
        isOpen={showLogin}
        onClose={() => setShowLogin(false)}
        onSuccess={(name) => {
          setUserName(name);
          setIsLoggedIn(true);
          setShowLogin(false);
        }}
      />
    </>
  );
}
