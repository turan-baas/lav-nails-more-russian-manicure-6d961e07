"use client";

import { useState, useEffect } from "react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/95 shadow-lg backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between h-20">
        {/* Logo */}
        <a
          href="#home"
          className="font-[family-name:var(--font-playfair)] text-xl font-bold tracking-tight"
          style={{ color: scrolled ? "var(--color-primary)" : "#fff" }}
        >
          LAV<span style={{ color: "var(--color-accent)" }}> Nails</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover-underline text-[0.8rem] uppercase tracking-[0.15em] font-medium transition-colors duration-200"
              style={{
                color: scrolled
                  ? "var(--color-text)"
                  : "rgba(255,255,255,0.9)",
              }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="ml-2 text-[0.8rem] uppercase tracking-[0.15em] font-medium px-7 py-2.5 rounded-full transition-all duration-300 hover:scale-[1.03] hover:shadow-lg"
            style={{
              backgroundColor: "var(--color-accent)",
              color: "#fff",
            }}
          >
            Book Now
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden relative w-8 h-8 flex flex-col items-center justify-center gap-1.5 z-[60]"
          aria-label="Toggle menu"
        >
          <span
            className="block w-6 h-[2px] transition-all duration-300 origin-center"
            style={{
              backgroundColor: menuOpen || !scrolled ? "#fff" : "var(--color-primary)",
              transform: menuOpen
                ? "rotate(45deg) translate(2px, 2px)"
                : "none",
            }}
          />
          <span
            className="block w-6 h-[2px] transition-all duration-300"
            style={{
              backgroundColor: menuOpen || !scrolled ? "#fff" : "var(--color-primary)",
              opacity: menuOpen ? 0 : 1,
            }}
          />
          <span
            className="block w-6 h-[2px] transition-all duration-300 origin-center"
            style={{
              backgroundColor: menuOpen || !scrolled ? "#fff" : "var(--color-primary)",
              transform: menuOpen
                ? "rotate(-45deg) translate(2px, -2px)"
                : "none",
            }}
          />
        </button>
      </nav>

      {/* Mobile Overlay */}
      <div
        className={`fixed inset-0 z-50 flex flex-col items-center justify-center transition-all duration-500 md:hidden ${
          menuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        style={{ backgroundColor: "rgba(26, 26, 26, 0.97)" }}
      >
        {navLinks.map((link, i) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setMenuOpen(false)}
            className="text-white text-2xl font-[family-name:var(--font-playfair)] font-semibold py-4 transition-all duration-500"
            style={{
              transform: menuOpen ? "translateY(0)" : "translateY(20px)",
              opacity: menuOpen ? 1 : 0,
              transitionDelay: menuOpen ? `${i * 80}ms` : "0ms",
            }}
          >
            {link.label}
          </a>
        ))}
        <a
          href="#contact"
          onClick={() => setMenuOpen(false)}
          className="mt-8 text-sm uppercase tracking-[0.15em] font-medium px-10 py-3 rounded-full transition-all duration-500"
          style={{
            backgroundColor: "var(--color-accent)",
            color: "#fff",
            transform: menuOpen ? "translateY(0)" : "translateY(20px)",
            opacity: menuOpen ? 1 : 0,
            transitionDelay: menuOpen ? `${navLinks.length * 80}ms` : "0ms",
          }}
        >
          Book Now
        </a>
      </div>
    </header>
  );
}
