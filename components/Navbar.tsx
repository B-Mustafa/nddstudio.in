"use client";

import { useState, useEffect } from "react";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";

const links = ["Services", "Work", "About", "Contact"];

// Full page routes vs home anchors
const linkHref = (link: string) => {
  if (link === "About")    return "/about";
  if (link === "Services") return "/services";
  if (link === "Contact")  return "/contact";
  if (link === "Work")     return "/work";
  return `#${link.toLowerCase()}`;
};

export default function Navbar({ quoteHref = "/contact#contact-form" }: { quoteHref?: string }) {
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className="studio-header fixed top-0 left-0 right-0 z-50 transition-colors duration-300"
      style={{
        background: scrolled ? "var(--bg-nav)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
      }}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <a href="/" className="flex items-center gap-2 sm:gap-3 group">
          <div className="transition-transform duration-200 group-hover:scale-105">
            <Logo size={34} />
          </div>
          <div>
            <div className="font-syne font-extrabold text-[12px] min-[390px]:text-[15px] tracking-tight leading-none" style={{ color: "var(--fg-primary)" }}>
              NDD<span style={{ color: "var(--orange)" }}>.</span>Studio
            </div>
            <div className="text-[7px] min-[390px]:text-[8px] tracking-[0.14em] uppercase mt-0.5" style={{ color: "var(--fg-faint)" }}>
              Digital. Done different.
            </div>
          </div>
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link}
              href={linkHref(link)}
              className="text-[12px] font-dm relative group/link transition-colors duration-200"
              style={{ color: "var(--fg-secondary)" }}
              onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "var(--fg-primary)")}
              onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "var(--fg-secondary)")}
            >
              {link}
              <span
                className="absolute -bottom-0.5 left-0 h-px w-0 group-hover/link:w-full transition-all duration-300"
                style={{ background: "var(--orange)" }}
              />
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <ThemeToggle />
          <a
            href={quoteHref}
            className="text-white text-[12px] font-medium px-4 py-2 rounded-lg transition-all duration-200 hover:scale-[1.03] active:scale-[0.97]"
            style={{ background: "var(--orange)" }}
            onMouseEnter={(e) => ((e.target as HTMLElement).style.background = "var(--orange-hover)")}
            onMouseLeave={(e) => ((e.target as HTMLElement).style.background = "var(--orange)")}
          >
            Get a quote
          </a>
        </div>

        {/* Mobile */}
        <div className="md:hidden flex items-center gap-1 sm:gap-3">
          <ThemeToggle />
          <button
            className="flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            <span className="block w-5 h-0.5 transition-all duration-300" style={{ background: "var(--fg-primary)", transform: menuOpen ? "rotate(45deg) translateY(8px)" : "none" }} />
            <span className="block w-5 h-0.5 transition-all duration-300" style={{ background: "var(--fg-primary)", opacity: menuOpen ? 0 : 1 }} />
            <span className="block w-5 h-0.5 transition-all duration-300" style={{ background: "var(--fg-primary)", transform: menuOpen ? "rotate(-45deg) translateY(-8px)" : "none" }} />
          </button>
        </div>
      </nav>

      <div
        id="mobile-navigation"
        className="md:hidden overflow-hidden transition-all duration-300"
        inert={!menuOpen}
        style={{
          maxHeight: menuOpen ? "320px" : "0",
          background: "var(--bg-nav)",
          borderBottom: menuOpen ? "1px solid var(--border)" : "none",
        }}
      >
        <div className="px-6 py-4 flex flex-col gap-4">
          {links.map((link) => (
            <a
              key={link}
              href={linkHref(link)}
              className="text-[14px] transition-colors py-1"
              style={{ color: "var(--fg-secondary)" }}
              onClick={() => setMenuOpen(false)}
            >
              {link}
            </a>
          ))}
          <a
            href={quoteHref}
            className="text-white text-[13px] font-medium px-4 py-2.5 rounded-lg text-center mt-2"
            style={{ background: "var(--orange)" }}
            onClick={() => setMenuOpen(false)}
          >
            Get a quote
          </a>
        </div>
      </div>
    </header>
  );
}
