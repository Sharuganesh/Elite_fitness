import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Tag } from "lucide-react";
import { SectionWrap } from "../SectionTitle";

export default function Offers({ onBookTrial }) {
  return (
    <SectionWrap id="offers" data-testid="offers-section" className="!py-12">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-[2rem] p-6 sm:p-10 md:p-14 bg-gradient-to-br from-[#1a1407] via-[#0f0f0f] to-black border border-[#D4AF37]/40 gold-glow"
        >
          <div className="absolute -top-20 -right-20 w-80 h-80 bg-[#D4AF37]/15 rounded-full blur-3xl" />
          <div className="absolute -bottom-24 -left-20 w-96 h-96 bg-[#8a6d20]/20 rounded-full blur-3xl" />

          <div className="relative grid md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#D4AF37]/40 text-[#D4AF37] text-[11px] uppercase tracking-[0.3em]">
                <Tag className="w-3 h-3" /> Limited Time Offer
              </div>
              <h3 className="mt-4 font-display text-4xl sm:text-5xl md:text-6xl uppercase tracking-tight leading-none">
                <span className="text-white">Save up to</span>{" "}
                <span className="text-gold-gradient">25% on Annual</span>
              </h3>
              <p className="mt-3 text-white/75 text-base md:text-lg max-w-xl">
                New members get a free InBody-style fitness assessment + custom diet starter
                pack on the annual plan. Walk in this week.
              </p>
            </div>
            <div className="md:col-span-4 flex md:justify-end">
              <button
                onClick={onBookTrial}
                data-testid="offers-cta"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-[#D4AF37] text-black font-bold uppercase tracking-widest text-sm hover:bg-[#F3CB47] transition-all"
              >
                Claim Offer <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </SectionWrap>
  );
}
