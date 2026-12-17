"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { SITE, NAV, STREAMS } from "@/lib/site";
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
} from "./ui/Icons";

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
    const onScroll = () => setScrolled(window.scrollY > 10);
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
    router.push(q ? `/colleges?search=${encodeURIComponent(q)}` : "/colleges");
  };

  const isGroupActive = (item) => {
    if (pathname === item.href) return true;
    if (Array.isArray(item.items)) {
      return item.items.some((sub) => pathname === sub.href);
    }
    return false;
  };

  const navLinkClass = (active) =>
    `relative inline-flex items-center gap-1 h-[64px] px-2.5 xl:px-3 text-[13.5px] font-medium whitespace-nowrap transition-colors duration-150 ${
      active ? "text-[#0f5c56]" : "text-[#162120] hover:text-[#0f5c56]"
    }`;

  return (
    <>
      {/* Editorial Announcement Ribbon */}
      <div className="bg-[#082e2b] text-white border-b border-white/10">
        <div className="mx-auto flex min-h-[38px] max-w-[1240px] flex-wrap items-center justify-between gap-2 px-4 py-1.5 sm:px-6 lg:px-8 text-[12.5px]">
          <p className="flex items-center gap-2 text-white/90">
            <span className="inline-block h-2 w-2 rounded-full bg-[#f59e0b]" aria-hidden="true" />
            <span>{SITE.announcement}</span>
          </p>
          <div className="flex items-center gap-4">
            <a
              href={SITE.phoneHref}
              className="inline-flex items-center gap-1.5 font-medium text-[#fcd34d] hover:text-white transition-colors"
            >
              <PhoneIcon size={13} />
              {SITE.phone}
            </a>
            <Link
              href="/counselling"
              className="hidden sm:inline-flex items-center gap-1 font-semibold text-white underline underline-offset-4 hover:text-[#fcd34d] transition-colors"
            >
              Book Free Call <ArrowRightIcon size={12} />
            </Link>
          </div>
        </div>
      </div>

      <header
        ref={navRef}
        className={`sticky top-0 z-50 w-full border-b border-[#e3ddd1] transition-colors duration-150 ${
          scrolled ? "bg-[#faf7f2]/95 backdrop-blur-md shadow-[0_2px_12px_rgba(8,46,43,0.06)]" : "bg-[#faf7f2]"
        }`}
      >
        <div className="mx-auto flex h-[64px] w-full max-w-[1240px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2.5 group"
            onClick={() => setOpenDropdown(null)}
          >
            <BrandMark className="h-8 w-8 shrink-0 transition-transform duration-150 group-hover:scale-[1.03]" />
            <div className="leading-none">
              <span className="block font-[var(--font-display)] text-[18px] font-semibold tracking-[-0.02em] text-[#162120]">
                {SITE.name}
              </span>
              <span className="mt-0.5 block lg:hidden xl:block text-[9.5px] font-semibold uppercase tracking-[0.11em] text-[#62706e]">
                {SITE.tagline}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation driven from lib/site.js */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
            {NAV.map((item) => {
              const hasMenu = Array.isArray(item.items) && item.items.length > 0;
              const active = isGroupActive(item) || openDropdown === item.label;

              if (!hasMenu) {
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={navLinkClass(pathname === item.href)}
                  >
                    {item.label}
                    {pathname === item.href && (
                      <span className="absolute bottom-0 left-2.5 right-2.5 h-[2px] rounded-full bg-[#0f5c56]" />
                    )}
                  </Link>
                );
              }

              const isCollegesMenu = item.label === "Colleges";

              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    aria-expanded={openDropdown === item.label}
                    aria-haspopup="menu"
                    onClick={() =>
                      setOpenDropdown((d) => (d === item.label ? null : item.label))
                    }
                    className={`${navLinkClass(active)} cursor-pointer`}
                  >
                    {item.label}
                    <ChevronDownIcon
                      size={14}
                      className={`transition-transform duration-150 ${
                        openDropdown === item.label ? "rotate-180" : ""
                      }`}
                    />
                    {active && (
                      <span className="absolute bottom-0 left-2.5 right-2.5 h-[2px] rounded-full bg-[#0f5c56]" />
                    )}
                  </button>

                  {openDropdown === item.label && (
                    <div
                      role="menu"
                      className={`animate-modal-in absolute left-0 top-[64px] rounded-b-xl border border-[#e3ddd1] border-t-2 border-t-[#0f5c56] bg-white p-4 shadow-[0_16px_40px_rgba(8,46,43,0.14)] ${
                        isCollegesMenu ? "w-[480px]" : "w-[260px]"
                      }`}
                    >
                      <div className={isCollegesMenu ? "grid grid-cols-2 gap-4" : "space-y-1"}>
                        <div className="space-y-1">
                          <p className="px-2.5 pb-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#62706e]">
                            {item.label}
                          </p>
                          {item.items.map((sub) => (
                            <Link
                              key={sub.href}
                              href={sub.href}
                              role="menuitem"
                              onClick={() => setOpenDropdown(null)}
                              className="flex items-center justify-between rounded-lg px-2.5 py-2 text-[13.5px] font-medium text-[#162120] hover:bg-[#e4f2ef] hover:text-[#0f5c56] transition-colors"
                            >
                              <span>{sub.label}</span>
                              <ArrowRightIcon size={13} className="opacity-50" />
                            </Link>
                          ))}
                        </div>

                        {isCollegesMenu && (
                          <div className="border-l border-[#e3ddd1] pl-4 space-y-1">
                            <p className="px-2 pb-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#62706e]">
                              By Stream
                            </p>
                            {STREAMS.map((st) => (
                              <Link
                                key={st.key}
                                href={`/colleges?stream=${encodeURIComponent(st.name)}`}
                                role="menuitem"
                                onClick={() => setOpenDropdown(null)}
                                className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-[13px] text-[#4b5856] hover:bg-[#faf7f2] hover:text-[#0f5c56] transition-colors"
                              >
                                <span
                                  className="h-2 w-2 rounded-full shrink-0"
                                  style={{ backgroundColor: st.color }}
                                />
                                <span className="truncate">{st.name}</span>
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Right Action Area */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setShowSearch((s) => !s)}
              aria-label="Toggle college search"
              aria-expanded={showSearch}
              className="hidden sm:inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#cbc3b3] bg-white text-[#162120] cursor-pointer transition-colors hover:border-[#0f5c56] hover:text-[#0f5c56]"
            >
              {showSearch ? <CloseIcon size={16} /> : <SearchIcon size={16} />}
            </button>

            <div className="hidden lg:flex items-center gap-2">
              {isLoggedIn ? (
                <>
                  <Link
                    href="/dashboard"
                    className="inline-flex h-10 items-center rounded-lg px-3 text-[13px] font-semibold text-[#0f5c56] hover:bg-[#e4f2ef] max-w-[140px] truncate transition-colors"
                  >
                    Hi, {userName}
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="inline-flex h-10 items-center justify-center rounded-lg border border-[#b91c1c] bg-white px-3.5 text-[13px] font-medium text-[#b91c1c] cursor-pointer transition-colors hover:bg-[#b91c1c] hover:text-white"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => setShowLogin(true)}
                    className="inline-flex h-10 items-center justify-center rounded-lg border border-[#cbc3b3] bg-white px-3.5 text-[13px] font-medium text-[#162120] cursor-pointer whitespace-nowrap transition-colors hover:border-[#0f5c56] hover:bg-[#e4f2ef]"
                  >
                    Login
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowSignup(true)}
                    className="signup-btn inline-flex h-10 items-center justify-center rounded-lg bg-[#0f5c56] px-4 text-[13px] font-semibold text-white cursor-pointer whitespace-nowrap transition-colors hover:bg-[#0b4641]"
                  >
                    Sign Up
                  </button>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={() => setIsMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={isMenuOpen}
              className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-lg border border-[#cbc3b3] bg-white text-[#162120] cursor-pointer hover:border-[#0f5c56]"
            >
              <MenuIcon size={20} />
            </button>
          </div>
        </div>

        {/* Expandable Search Bar Row */}
        {showSearch && (
          <div className="border-t border-[#e3ddd1] bg-white">
            <form
              onSubmit={handleSearchSubmit}
              className="mx-auto flex w-full max-w-[1240px] items-center gap-2 px-4 py-3 sm:px-6 lg:px-8"
            >
              <SearchIcon size={17} className="text-[#4b5856] shrink-0" />
              <input
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search 58,000+ colleges, cities, or streams..."
                aria-label="Search colleges"
                className="flex-1 min-h-[40px] bg-transparent text-[15px] text-[#162120] placeholder:text-[#62706e] focus:outline-none"
              />
              <button
                type="submit"
                className="min-h-[40px] rounded-lg bg-[#0f5c56] px-5 text-[13px] font-semibold text-white cursor-pointer hover:bg-[#0b4641] transition-colors"
              >
                Search
              </button>
            </form>
          </div>
        )}
      </header>

      {/* Mobile Navigation Drawer */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 z-[90] lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div
            className="fixed inset-0 bg-[#082e2b]/60 backdrop-blur-[2px]"
            onClick={() => setIsMenuOpen(false)}
          />
          <div className="animate-drawer-in fixed right-0 top-0 bottom-0 flex w-full max-w-[340px] flex-col bg-[#faf7f2] border-l border-[#e3ddd1]">
            <div className="flex h-[64px] items-center justify-between border-b border-[#e3ddd1] bg-white px-5">
              <span className="font-[var(--font-display)] text-[17px] font-semibold text-[#162120]">
                Menu
              </span>
              <button
                type="button"
                onClick={() => setIsMenuOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#e3ddd1] bg-white text-[#162120] cursor-pointer hover:border-[#0f5c56]"
              >
                <CloseIcon size={18} />
              </button>
            </div>

            <form
              onSubmit={handleSearchSubmit}
              className="flex items-center gap-2 border-b border-[#e3ddd1] bg-white p-4"
            >
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search colleges, cities..."
                aria-label="Mobile search colleges"
                className="flex-1 min-h-[42px] rounded-lg border border-[#cbc3b3] bg-[#faf7f2] px-3 text-[14px] text-[#162120] placeholder:text-[#62706e] focus:border-[#0f5c56] focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Submit search"
                className="inline-flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-lg bg-[#0f5c56] text-white cursor-pointer"
              >
                <SearchIcon size={16} />
              </button>
            </form>

            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
              {NAV.map((item) => (
                <div key={item.label} className="space-y-1">
                  <Link
                    href={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className={`flex min-h-[44px] items-center justify-between rounded-lg px-3 text-[14.5px] font-semibold ${
                      pathname === item.href
                        ? "bg-[#e4f2ef] text-[#0f5c56]"
                        : "text-[#162120] hover:bg-white"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowRightIcon size={14} className="opacity-50" />
                  </Link>
                  {Array.isArray(item.items) && (
                    <div className="pl-3 space-y-0.5">
                      {item.items.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          onClick={() => setIsMenuOpen(false)}
                          className={`flex min-h-[38px] items-center rounded-lg px-3 text-[13.5px] ${
                            pathname === sub.href
                              ? "font-semibold text-[#0f5c56]"
                              : "text-[#4b5856] hover:bg-white hover:text-[#162120]"
                          }`}
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="border-t border-[#e3ddd1] bg-white p-4 space-y-2.5">
              {isLoggedIn ? (
                <div className="flex items-center justify-between gap-2">
                  <Link
                    href="/dashboard"
                    onClick={() => setIsMenuOpen(false)}
                    className="text-[14px] font-semibold text-[#0f5c56] truncate"
                  >
                    Hi, {userName}
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="min-h-[40px] rounded-lg border border-[#b91c1c] px-4 text-[13px] font-semibold text-[#b91c1c] cursor-pointer"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setIsMenuOpen(false);
                      setShowLogin(true);
                    }}
                    className="min-h-[44px] rounded-lg border border-[#cbc3b3] bg-white text-[13.5px] font-medium text-[#162120] cursor-pointer"
                  >
                    Login
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsMenuOpen(false);
                      setShowSignup(true);
                    }}
                    className="min-h-[44px] rounded-lg bg-[#0f5c56] text-[13.5px] font-semibold text-white cursor-pointer"
                  >
                    Sign Up
                  </button>
                </div>
              )}
              <a
                href={SITE.phoneHref}
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#f3ede2] text-[13.5px] font-semibold text-[#082e2b]"
              >
                <PhoneIcon size={15} />
                Call {SITE.phone}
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
        }}
      />
      <LoginPopup
        isOpen={showLogin}
        onClose={() => setShowLogin(false)}
        onSuccess={(name) => {
          setUserName(name);
          setIsLoggedIn(true);
        }}
      />
    </>
  );
}
