import React from "react";
import { motion } from "framer-motion";
import { Instagram, Phone, Mail, MapPin, ArrowUpRight } from "lucide-react";
import { SITE } from "../lib/site";

export default function Footer() {
  return (
    <footer className="relative bg-black border-t border-[#D4AF37]/20 mt-10" data-testid="site-footer">
      {/* Big background text */}
      <div className="pointer-events-none select-none overflow-hidden">
        <div className="font-display text-[18vw] leading-none uppercase tracking-tight text-white/[0.04] whitespace-nowrap text-center -mb-8">
          JOIN ELITE
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 md:px-10 py-14 grid md:grid-cols-12 gap-10">
        <div className="md:col-span-5">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-white/95 ring-2 ring-[#D4AF37]/60 overflow-hidden">
              <img src={SITE.logo} alt="Elite Fitness Studio" className="w-full h-full object-cover" />
            </div>
            <div>
              <div className="font-display text-2xl tracking-wider">
                <span className="text-white">ELITE</span> <span className="text-gold-gradient">FITNESS</span>
              </div>
              <div className="text-[11px] uppercase tracking-[0.3em] text-[#D4AF37]/80">Studio · Kovilpatti</div>
            </div>
          </div>
          <p className="mt-5 text-white/65 text-sm max-w-md leading-relaxed">
            {SITE.tagline}. Premium imported equipment, certified trainers, and a community
            that keeps you accountable.
          </p>
          <div className="mt-5 flex items-center gap-3">
            <a href={SITE.instagram} target="_blank" rel="noreferrer" data-testid="footer-instagram" className="w-10 h-10 rounded-full border border-[#D4AF37]/40 grid place-items-center text-[#D4AF37] hover:bg-[#D4AF37]/10 transition">
              <Instagram className="w-4 h-4" />
            </a>
            <a href={SITE.phoneHref} data-testid="footer-call" className="w-10 h-10 rounded-full border border-[#D4AF37]/40 grid place-items-center text-[#D4AF37] hover:bg-[#D4AF37]/10 transition">
              <Phone className="w-4 h-4" />
            </a>
            <a href={SITE.emailHref} data-testid="footer-email" className="w-10 h-10 rounded-full border border-[#D4AF37]/40 grid place-items-center text-[#D4AF37] hover:bg-[#D4AF37]/10 transition">
              <Mail className="w-4 h-4" />
            </a>
            <a href={SITE.maps} target="_blank" rel="noreferrer" data-testid="footer-maps" className="w-10 h-10 rounded-full border border-[#D4AF37]/40 grid place-items-center text-[#D4AF37] hover:bg-[#D4AF37]/10 transition">
              <MapPin className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="md:col-span-3">
          <div className="text-xs uppercase tracking-widest text-[#D4AF37] mb-4">Explore</div>
          <ul className="space-y-2 text-sm text-white/70">
            {[
              ["About", "#about"], ["Classes", "#classes"], ["Trainers", "#trainers"],
              ["Pricing", "#pricing"], ["Gallery", "#gallery"], ["FAQ", "#faq"], ["Contact", "#contact"],
            ].map(([label, href]) => (
              <li key={href}>
                <a href={href} className="hover:text-[#D4AF37] inline-flex items-center gap-1 group">
                  {label} <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4">
          <div className="text-xs uppercase tracking-widest text-[#D4AF37] mb-4">Reach Us</div>
          <div className="space-y-3 text-sm text-white/70">
            <div className="flex gap-3"><MapPin className="w-4 h-4 text-[#D4AF37] mt-0.5 shrink-0" /><span>{SITE.address}</span></div>
            <div className="flex gap-3"><Phone className="w-4 h-4 text-[#D4AF37] mt-0.5 shrink-0" /><a href={SITE.phoneHref} className="hover:text-[#D4AF37]">{SITE.phone}</a></div>
            <div className="flex gap-3"><Mail className="w-4 h-4 text-[#D4AF37] mt-0.5 shrink-0" /><a href={SITE.emailHref} className="hover:text-[#D4AF37] break-all">{SITE.email}</a></div>
            <div className="mt-3">
              {SITE.hours.map((h) => (
                <div key={h.day} className="text-sm"><span className="text-white/50">{h.day}: </span>{h.time}</div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-5 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-white/50 uppercase tracking-widest">
          <div>© {new Date().getFullYear()} Elite Fitness Studio. All rights reserved.</div>
          <div>Built with <span className="text-[#D4AF37]">★</span> in Kovilpatti</div>
        </div>
      </div>
    </footer>
  );
}
