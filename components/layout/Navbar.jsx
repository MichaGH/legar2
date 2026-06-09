"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Logo from "./Logo";
import { navCategories } from "@/lib/data";

const mainLinks = [
  { name: "Sedačky", href: "/kategoria/kozene-sedacie-supravy" },
  { name: "Kreslá", href: "/kategoria/kresla" },
  { name: "Postele", href: "/kategoria/postele-a-valendy" },
  { name: "Atypické", href: "/kategoria/atypicke-supravy" },
  { name: "Outlet", href: "/kategoria/kozene-sedacie-supravy" },
  { name: "Materiály", href: "/koza-a-latky" },
  { name: "O nás", href: "/o-nas" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Horný oznam – announcement bar */}
      <div
        className="w-full text-center"
        style={{
          background: "var(--color-bark)",
          color: "var(--color-brass-light)",
          fontSize: "0.7rem",
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          padding: "0.5rem 1rem",
        }}
      >
        Ručná výroba na objednávku · Doprava po celom Slovensku · 200+ odtieňov kože
      </div>

      <header
        className="sticky top-0 z-50 transition-all duration-500"
        style={{
          background: scrolled
            ? "rgba(22, 17, 13, 0.92)"
            : "rgba(22, 17, 13, 0.4)",
          backdropFilter: "blur(12px)",
          borderBottom: scrolled
            ? "1px solid rgba(201,168,106,0.18)"
            : "1px solid transparent",
        }}
      >
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <div
            className="flex items-center justify-between"
            style={{ height: scrolled ? "70px" : "84px", transition: "height 0.4s ease" }}
          >
            {/* Mobile burger */}
            <button
              className="lg:hidden flex flex-col gap-[5px] p-2"
              onClick={() => setOpen(true)}
              aria-label="Menu"
            >
              <span className="block h-[1.5px] w-6" style={{ background: "var(--color-cream)" }} />
              <span className="block h-[1.5px] w-6" style={{ background: "var(--color-cream)" }} />
              <span className="block h-[1.5px] w-4" style={{ background: "var(--color-cream)" }} />
            </button>

            <Logo />

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-8">
              {mainLinks.map((l) => (
                <Link key={l.name} href={l.href} className="nav-link" style={{ color: "var(--color-cream)" }}>
                  {l.name}
                </Link>
              ))}
            </nav>

            {/* Pravé ikony */}
            <div className="flex items-center gap-4">
              <button aria-label="Hľadať" className="hidden sm:block p-1 transition-colors hover:text-[var(--color-brass-light)]" style={{ color: "var(--color-cream)" }}>
                <SearchIcon />
              </button>
              <Link href="/kosik" aria-label="Košík" className="relative p-1 transition-colors hover:text-[var(--color-brass-light)]" style={{ color: "var(--color-cream)" }}>
                <BagIcon />
                <span
                  className="absolute -top-1 -right-1 flex items-center justify-center rounded-full"
                  style={{
                    background: "var(--color-brass)",
                    color: "var(--color-ink)",
                    fontSize: "0.6rem",
                    fontWeight: 600,
                    width: "16px",
                    height: "16px",
                  }}
                >
                  2
                </span>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        className="fixed inset-0 z-[60] lg:hidden transition-opacity duration-300"
        style={{
          background: "rgba(0,0,0,0.6)",
          opacity: open ? 1 : 0,
          pointerEvents: open ? "auto" : "none",
        }}
        onClick={() => setOpen(false)}
      >
        <div
          className="absolute left-0 top-0 h-full w-[82%] max-w-[340px] p-7 transition-transform duration-400"
          style={{
            background: "var(--color-ink-soft)",
            transform: open ? "translateX(0)" : "translateX(-100%)",
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between mb-10">
            <Logo />
            <button onClick={() => setOpen(false)} aria-label="Zavrieť" style={{ color: "var(--color-cream)", fontSize: "1.6rem", lineHeight: 1 }}>
              ×
            </button>
          </div>
          <nav className="flex flex-col gap-1">
            {mainLinks.map((l) => (
              <Link
                key={l.name}
                href={l.href}
                onClick={() => setOpen(false)}
                className="font-display"
                style={{
                  color: "var(--color-cream)",
                  fontSize: "1.6rem",
                  padding: "0.55rem 0",
                  borderBottom: "1px solid rgba(201,168,106,0.12)",
                }}
              >
                {l.name}
              </Link>
            ))}
          </nav>
          <Link href="/kontakt" className="btn btn-primary mt-8 w-full justify-center">
            Kontakt
          </Link>
        </div>
      </div>
    </>
  );
}

function BagIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M6 7h12l1 13H5L6 7z" />
      <path d="M9 7a3 3 0 0 1 6 0" />
    </svg>
  );
}
function SearchIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}
