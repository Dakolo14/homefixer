"use client";

import { useEffect, useRef, useState } from "react";
import { Logo } from "./Logo";

const NAV_LINKS = ["Home", "About", "Services", "Projects", "Testimonials", "Blogs", "Contact"];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const lockedScrollY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const heroHeight = window.innerHeight;
      setScrolled(window.scrollY > heroHeight - 100);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    if (menuOpen) {
      lockedScrollY.current = window.scrollY;
      document.body.style.position = "fixed";
      document.body.style.top = `-${lockedScrollY.current}px`;
      document.body.style.left = "0";
      document.body.style.right = "0";
      document.body.style.width = "100%";
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeyDown);
    }

    return () => {
      const wasOpen = menuOpen;
      const scrollY = lockedScrollY.current;
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.left = "";
      document.body.style.right = "";
      document.body.style.width = "";
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
      if (wasOpen) {
        window.scrollTo(0, scrollY);
      }
    };
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ease-in-out ${
        scrolled ? "bg-[#0f172a]/95 backdrop-blur-sm shadow-sm" : "bg-transparent"
      }`}
    >
      {/* Optional Top Bar for Contact Info (Desktop Only) */}
      <div className={`hidden lg:flex justify-between items-center px-10 py-2 border-b border-white/10 text-xs text-white/80 transition-opacity duration-300 ${scrolled ? 'opacity-0 h-0 overflow-hidden py-0 border-transparent' : 'opacity-100'}`}>
        <span>+234 (0) 705-718-9327 &nbsp;&nbsp;|&nbsp;&nbsp; +234 (0) 817-144-9792</span>
        <span>27a, Dele Adedeji, Lekki Phase 1 Lagos Nigeria.</span>
      </div>

      <nav
        className="flex w-full items-center justify-between gap-4 px-6 py-4 lg:px-10"
        aria-label="Main navigation"
      >
        <a href="/" className="shrink-0 flex items-center gap-2">
          <Logo variant="light" />
        </a>

        <ul className="hidden items-center gap-6 xl:gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link}>
              <a
                href={link === "Home" ? "/" : `#${link.toLowerCase()}`}
                className={`text-sm font-medium transition-colors hover:text-red ${
                  scrolled ? "text-cream" : "text-white/95"
                }`}
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-5">
          <a
            href="tel:+2347057189327"
            className="hidden items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-white/90 hover:text-white transition-colors lg:inline-flex"
          >
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            Call Office
          </a>

          <a
            href="#contact"
            className="hidden rounded-full bg-[#1F2B96] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-md shadow-blue-900/20 transition-all duration-300 hover:bg-[#172173] hover:-translate-y-0.5 lg:inline-flex"
          >
            Request Quote
          </a>

          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((current) => !current)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/95 text-[#0f172a] transition hover:bg-white lg:hidden"
          >
            <span className="sr-only">Toggle menu</span>
            {menuOpen ? (
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      <div
        className={`fixed inset-0 z-[60] lg:hidden ${
          menuOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
        aria-hidden={!menuOpen}
      >
        <button
          type="button"
          aria-label="Close menu overlay"
          onClick={() => setMenuOpen(false)}
          className={`absolute inset-0 bg-[#020617]/55 backdrop-blur-[1px] transition-opacity duration-300 ${
            menuOpen ? "opacity-100" : "opacity-0"
          }`}
        />

        <aside
          className={`absolute left-0 top-0 h-dvh w-[78vw] max-w-xs rounded-r-3xl border-r border-white/10 bg-gradient-to-b from-[#071225] via-[#0a1628] to-[#0f172a] px-5 pb-8 pt-6 shadow-2xl shadow-black/50 overflow-y-auto transition-transform duration-300 ease-out ${
            menuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex items-start justify-between border-b border-white/10 pb-5">
            <div>
              <span className="inline-flex rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.24em] text-white/70">
                Navigation
              </span>
              <p className="mt-3 text-xl font-semibold text-white">OurHomeFixer</p>
              <p className="mt-1 text-xs text-white/60">Luxury Construction & Design.</p>
            </div>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white transition hover:bg-white/10"
              aria-label="Close menu"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          <ul className="mt-6 space-y-2.5">
            {NAV_LINKS.map((link, index) => (
              <li key={link}>
                <a
                  href={link === "Home" ? "/" : `#${link.toLowerCase()}`}
                  onClick={() => setMenuOpen(false)}
                  className="group flex items-center rounded-2xl border border-white/10 bg-white/5 px-4 py-3.5 text-sm font-medium text-cream transition hover:border-white/20 hover:bg-white/10"
                >
                  <span className="flex items-center gap-3">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/10 text-[11px] font-semibold text-white/80">
                      {(index + 1).toString().padStart(2, "0")}
                    </span>
                    {link}
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-8 space-y-3">
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="inline-flex w-full items-center justify-center rounded-full bg-[#1F2B96] px-5 py-3.5 text-sm font-bold uppercase tracking-wider text-white shadow-lg shadow-blue-900/20 transition hover:bg-[#172173]"
            >
              Request Quote
            </a>
            <a
              href="tel:+2347057189327"
              onClick={() => setMenuOpen(false)}
              className="inline-flex w-full items-center justify-center rounded-full border border-white/20 bg-white/5 px-5 py-3.5 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-white/10"
            >
              Call Office
            </a>
          </div>
        </aside>
      </div>
    </header>
  );
}
