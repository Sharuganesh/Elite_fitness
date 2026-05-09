import React from "react";
import { motion } from "framer-motion";

export const SectionTitle = ({ eyebrow, title, accent, description, align = "center" }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.3 }}
    transition={{ duration: 0.7 }}
    className={`max-w-3xl ${align === "left" ? "" : "mx-auto text-center"}`}
  >
    {eyebrow && (
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#D4AF37]/40 text-[#D4AF37] text-[11px] uppercase tracking-[0.3em] mb-5">
        <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" /> {eyebrow}
      </div>
    )}
    <h2 className="font-display text-4xl sm:text-5xl md:text-6xl uppercase tracking-tight leading-[0.95]">
      <span className="text-white">{title}</span>{" "}
      {accent && <span className="text-gold-gradient">{accent}</span>}
    </h2>
    {description && (
      <p className="mt-5 text-base md:text-lg text-white/70 leading-relaxed">{description}</p>
    )}
  </motion.div>
);

export const SectionWrap = ({ id, className = "", children, "data-testid": testId }) => (
  <section
    id={id}
    data-testid={testId}
    className={`relative py-20 md:py-28 ${className}`}
  >
    {children}
  </section>
);
