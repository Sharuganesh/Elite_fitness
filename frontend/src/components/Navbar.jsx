import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { SITE } from "../lib/site";

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Classes", href: "#classes" },
  { label: "Trainers", href: "#trainers" },
  { label: "Pricing", href: "#pricing" },
  { label: "Gallery", href: "#gallery" },
  { label: "BMI", href: "#bmi" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar({ onBookTrial }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      data-testid="site-navbar"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "glass border-b border-[#D4AF37]/20" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8 flex items-center justify-between h-16 md:h-20">
        <a href="#home" data-testid="nav-logo" className="flex items-center gap-3">
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/95 ring-2 ring-[#D4AF37]/60 overflow-hidden">
            <img src={SITE.logo} alt="Elite Fitness Studio" className="w-full h-full object-cover" />
          </div>
          <div className="leading-tight">
            <div className="font-display text-lg md:text-xl tracking-wider">
              <span className="text-white">ELITE</span>{" "}
              <span className="text-gold-gradient">FITNESS</span>
            </div>
            <div className="text-[10px] md:text-xs uppercase tracking-[0.25em] text-[#D4AF37]/80">
              Studio · Kovilpatti
            </div>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-7">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              data-testid={`nav-${l.label.toLowerCase()}`}
              className="text-sm uppercase tracking-widest text-white/80 hover:text-[#D4AF37] transition-colors relative group"
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#D4AF37] group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 md:gap-3">
          <a
            href={SITE.phoneHref}
            data-testid="nav-call-btn"
            className="hidden sm:inline-flex items-center gap-2 px-3 py-2 rounded-full border border-[#D4AF37]/40 text-[#D4AF37] hover:bg-[#D4AF37]/10 transition-all text-xs uppercase tracking-widest"
          >
            <Phone className="w-3.5 h-3.5" /> Call
          </a>
          <button
            data-testid="nav-book-trial-btn"
            onClick={onBookTrial}
            className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#D4AF37] text-black font-semibold text-xs uppercase tracking-widest hover:bg-[#F3CB47] hover:scale-[1.03] transition-all gold-glow"
          >
            Book Free Trial
          </button>
          <button
            aria-label="Toggle menu"
            data-testid="nav-mobile-toggle"
            className="lg:hidden text-white p-2 rounded-md hover:bg-white/5"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden overflow-hidden glass border-t border-[#D4AF37]/20"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  data-testid={`mobile-nav-${l.label.toLowerCase()}`}
                  className="text-sm uppercase tracking-widest text-white/85 hover:text-[#D4AF37]"
                >
                  {l.label}
                </a>
              ))}
              <button
                data-testid="mobile-book-trial-btn"
                onClick={() => {
                  setOpen(false);
                  onBookTrial?.();
                }}
                className="mt-2 px-5 py-3 rounded-full bg-[#D4AF37] text-black font-semibold uppercase tracking-widest text-xs"
              >
                Book Free Trial
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
