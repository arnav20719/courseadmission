"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import SignupPopup from "./SignupPopup";
import LoginPopup from "./LoginPopup";
import s from "./SiteHeader.module.css";
import { SITE, NAV } from "@/lib/site";

export default function SiteHeader() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [userName, setUserName] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);

  useEffect(() => {
    let on = true;
    fetch("/api/me").then((r) => r.json()).then((d) => {
      if (!on) return;
      if (d.user) { 
        setUserName(d.user.name || ""); 
        setLoggedIn(true); 
        localStorage.setItem("userName", d.user.name || ""); 
        localStorage.setItem("isLoggedIn", "true"); 
      } else { 
        setLoggedIn(false); 
        localStorage.removeItem("isLoggedIn"); 
        localStorage.removeItem("userName"); 
      }
    }).catch(() => {});
    return () => { on = false; };
  }, []);

  const logout = async () => {
    try { await fetch("/api/logout", { method: "POST" }); } catch {}
    localStorage.clear(); window.location.href = "/";
  };
  const search = (e) => { 
    e.preventDefault(); 
    const t = q.trim(); 
    router.push(t ? `/colleges?q=${encodeURIComponent(t)}` : "/colleges"); 
    setOpen(false); 
  };
  const onAuth = (name) => { 
    setUserName(name); 
    setLoggedIn(true); 
    setShowLogin(false); 
    setShowSignup(false); 
  };

  const searchBox = (cls) => (
    <form onSubmit={search} className={cls} role="search">
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search colleges, courses, exams..." aria-label="Search" />
      <button type="submit">Search</button>
    </form>
  );

  return (
    <>
      <header className={s.header}>
        <div className={s.top}>
          <Link href="/" className={s.logo}>
            <span className={s.logoMark}>{SITE.name[0]}</span>
            <span><b>{SITE.name}</b><small>{SITE.tagline}</small></span>
          </Link>
          {searchBox(s.searchDesk)}
          <div className={s.auth}>
            {loggedIn ? (<><span className={s.hi}>Hi, {userName}</span><button className={s.ghost} onClick={logout}>Logout</button></>) : (
              <><button className={s.ghost} onClick={() => setShowLogin(true)}>Login</button><button className={s.cta} onClick={() => setShowSignup(true)}>Sign up</button></>)}
          </div>
          <button className={s.burger} onClick={() => setOpen(true)} aria-label="Open menu"><i /><i /><i /></button>
        </div>
        {searchBox(s.searchMob)}
        <nav className={s.nav} aria-label="Main">
          <div className={s.navIn}>
            {NAV.map((n) => (
              <div key={n.label} className={s.item}>
                <Link href={n.href}>{n.label}{n.items ? " \u25BE" : ""}</Link>
                {n.items && (<div className={s.drop}>{n.items.map((i) => <Link key={i.href} href={i.href}>{i.label}</Link>)}</div>)}
              </div>
            ))}
          </div>
        </nav>
      </header>

      {open && (<>
        <div className={s.scrim} onClick={() => setOpen(false)} />
        <aside className={s.drawer} aria-label="Menu">
          <div className={s.drawerHead}><b>{SITE.name}</b><button onClick={() => setOpen(false)} aria-label="Close menu">&times;</button></div>
          {loggedIn && <p className={s.welcome}>Welcome, {userName}</p>}
          {NAV.map((n) => (
            <div key={n.label} className={s.group}>
              <Link href={n.href} onClick={() => setOpen(false)} className={s.groupTitle}>{n.label}</Link>
              {n.items?.map((i) => <Link key={i.href} href={i.href} onClick={() => setOpen(false)} className={s.sub}>{i.label}</Link>)}
            </div>
          ))}
          <div className={s.drawerAuth}>
            {loggedIn ? <button className={s.cta} onClick={logout}>Logout</button> : (<>
              <button className={s.ghostDark} onClick={() => { setShowLogin(true); setOpen(false); }}>Login</button>
              <button className={s.cta} onClick={() => { setShowSignup(true); setOpen(false); }}>Sign up</button></>)}
            <a href={SITE.phoneHref} className={s.call}>Call {SITE.phone}</a>
          </div>
        </aside>
      </>)}

      <SignupPopup isOpen={showSignup} onClose={() => setShowSignup(false)} onSuccess={onAuth} />
      <LoginPopup isOpen={showLogin} onClose={() => setShowLogin(false)} onSuccess={onAuth} />
    </>
  );
}