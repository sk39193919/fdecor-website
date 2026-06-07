"use client";

import { useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import Logo from "@/components/ui/Logo";

const INSTAGRAM_URL = "https://www.instagram.com/fdecorbyswapnil";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 40));

  const links = ["Services", "Projects", "Partners", "Locations", "Contact"];

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-charcoal/95 backdrop-blur-md border-b border-gold/20 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo with shimmer sweep on hover */}
        <a href="#" aria-label="F Decor Furnishing home" className="group relative block overflow-hidden">
          <Logo height={50} />
          <span
            className="absolute inset-0 pointer-events-none -translate-x-full group-hover:translate-x-full transition-transform duration-[800ms] ease-in-out"
            aria-hidden="true"
            style={{ background: "linear-gradient(90deg, transparent 0%, rgba(201,168,76,0.35) 50%, transparent 100%)" }}
          />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-cream-muted hover:text-gold text-sm tracking-widest uppercase transition-colors duration-300"
            >
              {link}
            </a>
          ))}
        </nav>

        {/* Desktop CTA + Instagram */}
        <div className="hidden md:flex items-center gap-3">
          <div className="relative group/ig">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow F Decor on Instagram"
              className="text-gold/60 hover:text-gold transition-colors duration-300 p-1 block"
            >
              <InstagramIcon className="w-[22px] h-[22px]" />
            </a>
            {/* Tooltip */}
            <div className="absolute top-full right-0 mt-2 pointer-events-none opacity-0 group-hover/ig:opacity-100 transition-opacity duration-200 whitespace-nowrap">
              <div className="bg-charcoal-2 border border-gold/20 text-cream text-xs font-sans px-3 py-1.5 rounded shadow-lg">
                Follow us on Instagram
                <div
                  className="absolute bottom-full right-3 w-0 h-0"
                  style={{
                    borderLeft: "5px solid transparent",
                    borderRight: "5px solid transparent",
                    borderBottom: "5px solid #1C1C1C",
                  }}
                />
              </div>
            </div>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 border border-gold text-gold px-5 py-2 text-xs tracking-widest uppercase hover:bg-gold hover:text-charcoal transition-all duration-300"
          >
            Contact Us
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`block w-6 h-px bg-gold transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-6 h-px bg-gold transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block w-6 h-px bg-gold transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden bg-charcoal-2 border-t border-gold/20 px-6 py-4 flex flex-col gap-4"
        >
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              className="text-cream-muted hover:text-gold text-sm tracking-widest uppercase transition-colors"
            >
              {link}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="border border-gold text-gold px-5 py-2 text-xs tracking-widest uppercase text-center hover:bg-gold hover:text-charcoal transition-all duration-300 mt-2"
          >
            Contact Us
          </a>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-gold/60 hover:text-gold text-sm font-sans transition-colors duration-300"
          >
            <InstagramIcon className="w-5 h-5" />
            <span className="text-xs tracking-widest uppercase">@fdecorbyswapnil</span>
          </a>
        </motion.div>
      )}
    </motion.header>
  );
}
