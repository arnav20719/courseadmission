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

export default function Header({ totalColleges = 0 }) {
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
    `relative inline-flex items-center gap-1 h-[64px] px-2.5 xl:px-3 text-[13.5px] font-medium whitespace-nowrap transition-colors duration-[160ms] ${
      active ? "text-[#1d4ed8]" : "text-[#0f172a] hover:text-[#1d4ed8]"
    }`;

  const searchPlaceholder =
    totalColleges > 0
      ? `Search ${totalColleges.toLocaleString("en-IN")} colleges, cities, or streams...`
      : "Search colleges, cities, or streams...";

  return (
    <>
      <header
        ref={navRef}
        className="sticky top-0 z-50 w-full bg-white border-b border-[#e2e8f0]"
      >
        <div className="mx-auto flex h-[64px] w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Left: Brand Wordmark */}
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2.5"
            onClick={() => setOpenDropdown(null)}
          >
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

          {/* Center: Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center justify-center gap-0.5 flex-1 min-w-0"
          >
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
                      <span className="absolute bottom-0 left-2.5 right-2.5 h-[2px] bg-[#1d4ed8]" />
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
                      className={`transition-transform duration-[160ms] ${
                        openDropdown === item.label ? "rotate-180" : ""
                      }`}
                    />
                    {active && (
                      <span className="absolute bottom-0 left-2.5 right-2.5 h-[2px] bg-[#1d4ed8]" />
                    )}
                  </button>

                  {openDropdown === item.label && (
                    <div
                      role="menu"
                      className={`animate-modal-in absolute left-0 top-[64px] rounded-b-[6px] border border-[#cbd5e1] border-t-2 border-t-[#1d4ed8] bg-white p-4 shadow-[0_12px_32px_rgba(15,23,42,0.12)] ${
                        isCollegesMenu ? "w-[470px]" : "w-[240px]"
                      }`}
                    >
                      <div className={isCollegesMenu ? "grid grid-cols-2 gap-4" : "space-y-1"}>
                        <div className="space-y-0.5">
                          <p className="px-2.5 pb-1.5 font-mono-num text-[11px] font-semibold uppercase tracking-[0.1em] text-[#475569]">
                            {item.label}
                          </p>
                          {item.items.map((sub) => (
                            <Link
                              key={sub.href}
                              href={sub.href}
                              role="menuitem"
                              onClick={() => setOpenDropdown(null)}
                              className="flex min-h-[38px] items-center justify-between rounded-[6px] px-2.5 py-2 text-[13.5px] font-medium text-[#0f172a] hover:bg-[#f8fafc] hover:text-[#1d4ed8] transition-colors"
                            >
                              <span>{sub.label}</span>
                              <ArrowRightIcon size={13} className="opacity-50" />
                            </Link>
                          ))}
                        </div>

                        {isCollegesMenu && (
                          <div className="border-l border-[#e2e8f0] pl-4 space-y-0.5">
                            <p className="px-2 pb-1.5 font-mono-num text-[11px] font-semibold uppercase tracking-[0.1em] text-[#475569]">
                              By Stream
                            </p>
                            {STREAMS.map((st) => (
                              <Link
                                key={st.key}
                                href={`/colleges?stream=${encodeURIComponent(st.name)}`}
                                role="menuitem"
                                onClick={() => setOpenDropdown(null)}
                                className="flex min-h-[34px] items-center justify-between gap-2 rounded-[6px] px-2 py-1.5 text-[13px] text-[#475569] hover:bg-[#f8fafc] hover:text-[#0f172a] transition-colors"
                              >
                                <span className="truncate">{st.name}</span>
                                <span className="font-mono-num text-[10.5px] text-[#64748b] shrink-0">
                                  {st.code}
                                </span>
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
              className="hidden sm:inline-flex h-11 w-11 items-center justify-center rounded-[6px] border border-[#cbd5e1] bg-white text-[#0f172a] cursor-pointer transition-colors hover:border-[#0f172a]"
            >
              {showSearch ? <CloseIcon size={16} /> : <SearchIcon size={16} />}
            </button>

            <div className="hidden lg:flex items-center gap-2">
              {isLoggedIn ? (
                <>
                  <Link
                    href="/dashboard"
                    className="inline-flex min-h-[44px] items-center rounded-[6px] px-3 text-[13px] font-semibold text-[#0f172a] hover:bg-[#f8fafc] max-w-[130px] truncate transition-colors"
                  >
                    {userName}
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-[6px] border border-[#cbd5e1] bg-white px-3.5 text-[13px] font-semibold text-[#b91c1c] cursor-pointer transition-colors hover:border-[#b91c1c] hover:bg-[#fef2f2]"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => setShowLogin(true)}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-[6px] border border-transparent px-3 text-[13.5px] font-semibold text-[#0f172a] cursor-pointer whitespace-nowrap transition-colors hover:text-[#1d4ed8]"
                  >
                    Login
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowSignup(true)}
                    className="signup-btn inline-flex min-h-[44px] items-center justify-center rounded-[6px] border border-[#0f172a] bg-white px-3.5 text-[13.5px] font-semibold text-[#0f172a] cursor-pointer whitespace-nowrap transition-colors hover:bg-[#f8fafc]"
                  >
                    Sign Up
                  </button>
                </>
              )}

              <Link
                href="/counselling"
                className="inline-flex min-h-[44px] items-center justify-center rounded-[6px] bg-[#1d4ed8] px-4 text-[13.5px] font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#1e40af]"
              >
                Book Free Call
              </Link>
            </div>

            <button
              type="button"
              onClick={() => setIsMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={isMenuOpen}
              className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-[6px] border border-[#cbd5e1] bg-white text-[#0f172a] cursor-pointer hover:border-[#0f172a]"
            >
              <MenuIcon size={20} />
            </button>
          </div>
        </div>

        {/* Expandable Search Bar Row */}
        {showSearch && (
          <div className="border-t border-[#e2e8f0] bg-[#f8fafc]">
            <form
              onSubmit={handleSearchSubmit}
              className="mx-auto flex w-full max-w-7xl items-center gap-3 px-4 py-3 sm:px-6 lg:px-8"
            >
              <SearchIcon size={17} className="text-[#475569] shrink-0" />
              <input
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={searchPlaceholder}
                aria-label="Search colleges"
                className="flex-1 min-h-[44px] bg-transparent text-[14.5px] text-[#0f172a] placeholder:text-[#64748b] focus:outline-none"
              />
              <button
                type="submit"
                className="min-h-[44px] rounded-[6px] bg-[#1d4ed8] px-5 text-[13.5px] font-semibold text-white cursor-pointer hover:bg-[#1e40af] transition-colors"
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
            className="fixed inset-0 bg-[#0f172a]/55"
            onClick={() => setIsMenuOpen(false)}
          />
          <div className="animate-drawer-in fixed right-0 top-0 bottom-0 flex w-full max-w-[340px] flex-col bg-white border-l border-[#cbd5e1]">
            <div className="flex h-[64px] items-center justify-between border-b border-[#e2e8f0] px-5">
              <span className="font-display text-[17px] font-bold text-[#0f172a]">
                Menu
              </span>
              <button
                type="button"
                onClick={() => setIsMenuOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-[6px] border border-[#e2e8f0] bg-white text-[#0f172a] cursor-pointer hover:border-[#0f172a]"
              >
                <CloseIcon size={18} />
              </button>
            </div>

            <form
              onSubmit={handleSearchSubmit}
              className="flex items-center gap-2 border-b border-[#e2e8f0] bg-[#f8fafc] p-4"
            >
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search colleges, cities..."
                aria-label="Mobile search colleges"
                className="flex-1 min-h-[44px] rounded-[6px] border border-[#cbd5e1] bg-white px-3 text-[14px] text-[#0f172a] placeholder:text-[#64748b] focus:border-[#1d4ed8] focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Submit search"
                className="inline-flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-[6px] bg-[#1d4ed8] text-white cursor-pointer"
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
                    className={`flex min-h-[44px] items-center justify-between rounded-[6px] px-3 text-[14.5px] font-semibold ${
                      pathname === item.href
                        ? "bg-[#eff6ff] text-[#1d4ed8]"
                        : "text-[#0f172a] hover:bg-[#f8fafc]"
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
                          className={`flex min-h-[44px] items-center rounded-[6px] px-3 text-[13.5px] ${
                            pathname === sub.href
                              ? "font-semibold text-[#1d4ed8]"
                              : "text-[#475569] hover:bg-[#f8fafc] hover:text-[#0f172a]"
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

            <div className="border-t border-[#e2e8f0] bg-[#f8fafc] p-4 space-y-2.5">
              <Link
                href="/counselling"
                onClick={() => setIsMenuOpen(false)}
                className="flex min-h-[44px] w-full items-center justify-center rounded-[6px] bg-[#1d4ed8] text-[14px] font-semibold text-white hover:bg-[#1e40af]"
              >
                Book Free Call
              </Link>

              {isLoggedIn ? (
                <div className="flex items-center justify-between gap-2">
                  <Link
                    href="/dashboard"
                    onClick={() => setIsMenuOpen(false)}
                    className="min-h-[44px] flex items-center text-[14px] font-semibold text-[#0f172a] truncate"
                  >
                    Hi, {userName}
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="min-h-[44px] rounded-[6px] border border-[#b91c1c] px-4 text-[13px] font-semibold text-[#b91c1c] cursor-pointer"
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
                    className="min-h-[44px] rounded-[6px] border border-[#0f172a] bg-white text-[13.5px] font-semibold text-[#0f172a] cursor-pointer"
                  >
                    Login
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsMenuOpen(false);
                      setShowSignup(true);
                    }}
                    className="min-h-[44px] rounded-[6px] border border-[#cbd5e1] bg-white text-[13.5px] font-semibold text-[#0f172a] cursor-pointer"
                  >
                    Sign Up
                  </button>
                </div>
              )}

              <a
                href={SITE.phoneHref}
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[6px] border border-[#cbd5e1] bg-white text-[13.5px] font-semibold text-[#0f172a]"
              >
                <PhoneIcon size={15} />
                {SITE.phone}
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
