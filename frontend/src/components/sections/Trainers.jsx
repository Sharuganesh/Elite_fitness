import React from "react";
import { motion } from "framer-motion";
import { Instagram } from "lucide-react";
import { SectionWrap, SectionTitle } from "../SectionTitle";
import { SITE } from "../../lib/site";

const trainers = [
  { name: "Coach Shankar", role: "Head Strength Coach", spec: "Body Transformation · Powerlifting", years: 8 },
  { name: "Coach Ajay", role: "Personal Trainer", spec: "Weight Loss · Functional Fitness", years: 6 },
  { name: "Coach Karthik", role: "CrossFit Coach", spec: "CrossFit · HIIT", years: 5 },
  { name: "Coach Vimal", role: "Floor Coach", spec: "Beginners · Strength 101", years: 4 },
  { name: "Coach Priya", role: "Group Class Coach", spec: "Zumba · Aerobics · Yoga", years: 7 },
];

export default function Trainers() {
  return (
    <SectionWrap id="trainers" data-testid="trainers-section" className="bg-[#0c0c0c]">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <SectionTitle
          eyebrow="Certified Coaches"
          title="Train with the"
          accent="best in town."
          description="Five passionate, certified trainers ready to design your transformation — whether it's your first step or your tenth competition."
        />

        <div className="mt-14 grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Big team card */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 relative rounded-3xl overflow-hidden ring-1 ring-[#D4AF37]/30 group"
          >
            <img src={SITE.images.trainers} alt="Elite Fitness certified trainers team" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
            <div className="absolute bottom-0 inset-x-0 p-6 md:p-8">
              <div className="text-[11px] uppercase tracking-[0.3em] text-[#D4AF37] mb-2">The Elite Squad</div>
              <h3 className="font-display text-3xl md:text-5xl text-white tracking-wide leading-none">5 Certified Trainers</h3>
              <p className="mt-3 max-w-lg text-white/75 text-sm md:text-base">
                Combined 30+ years of coaching, internationally certified, and personally invested in every member's journey.
              </p>
            </div>
          </motion.div>

          {/* Trainer list */}
          <div className="lg:col-span-5 grid sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {trainers.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ x: 4 }}
                data-testid={`trainer-${t.name.toLowerCase().replace(/\s+/g, "-")}`}
                className="rounded-2xl p-4 bg-[#141414] border border-white/5 hover:border-[#D4AF37]/60 transition-all flex items-center gap-4"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#D4AF37] to-[#8a6d20] grid place-items-center font-display text-xl text-black">
                  {t.name.split(" ")[1]?.[0] || "E"}
                </div>
                <div className="flex-1">
                  <div className="font-display text-xl tracking-wide text-white">{t.name}</div>
                  <div className="text-xs uppercase tracking-widest text-[#D4AF37]/80">{t.role}</div>
                  <div className="text-sm text-white/65 mt-0.5">{t.spec}</div>
                </div>
                <div className="text-right">
                  <div className="font-display text-2xl text-white">{t.years}+</div>
                  <div className="text-[10px] uppercase tracking-widest text-white/50">Years</div>
                </div>
              </motion.div>
            ))}

            <a
              href={SITE.instagram}
              target="_blank"
              rel="noreferrer"
              data-testid="trainers-insta-link"
              className="rounded-2xl p-4 border border-[#D4AF37]/40 text-[#D4AF37] flex items-center justify-center gap-2 hover:bg-[#D4AF37]/10 transition-all uppercase tracking-widest text-xs"
            >
              <Instagram className="w-4 h-4" /> Meet them on Instagram
            </a>
          </div>
        </div>
      </div>
    </SectionWrap>
  );
}
