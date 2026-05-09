import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Snowflake, ShieldCheck, Wifi, Sparkles, Award, Clock, Users2, Dumbbell } from "lucide-react";
import { SectionWrap, SectionTitle } from "../SectionTitle";
import { SITE } from "../../lib/site";

export default function About() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-40, 80]);

  const highlights = [
    { icon: Snowflake, title: "Fully Air-Conditioned", desc: "Train comfortably year-round in Kovilpatti's only premium AC studio." },
    { icon: Award, title: "Certified Trainers", desc: "Five elite coaches with proven body transformation results." },
    { icon: Dumbbell, title: "Imported Equipment", desc: "International-grade machines for strength, cardio & functional training." },
    { icon: Users2, title: "Men + Ladies Unisex", desc: "Dedicated zones, flexible timings, and a respectful environment." },
    { icon: ShieldCheck, title: "Hygienic & Safe", desc: "Sanitized equipment, well-maintained showers, lockers and washrooms." },
    { icon: Wifi, title: "Free Wi-Fi & Diet Stall", desc: "Stay connected and refuel with post-workout nutrition on-site." },
    { icon: Clock, title: "Flexible Hours", desc: "Open early-morning to late-evening for every schedule." },
    { icon: Sparkles, title: "Premium Ambience", desc: "Lit interiors, turf zone, mural art and motivating energy." },
  ];

  return (
    <SectionWrap id="about" data-testid="about-section">
      <div className="max-w-7xl mx-auto px-6 md:px-10 grid lg:grid-cols-12 gap-12 items-center">
        {/* Left visual */}
        <div className="lg:col-span-5 relative h-[480px]">
          <motion.div style={{ y: y1 }} className="absolute top-0 left-0 w-[78%] h-[58%] rounded-3xl overflow-hidden ring-1 ring-[#D4AF37]/30">
            <img src={SITE.images.woodFloor} alt="Inside Elite Fitness Studio" className="w-full h-full object-cover" />
          </motion.div>
          <motion.div style={{ y: y2 }} className="absolute bottom-0 right-0 w-[68%] h-[55%] rounded-3xl overflow-hidden ring-1 ring-[#D4AF37]/30">
            <img src={SITE.images.gymHall} alt="Equipment hall" className="w-full h-full object-cover" />
          </motion.div>
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="absolute -bottom-2 left-2 glass rounded-2xl px-5 py-4 gold-glow"
          >
            <div className="font-display text-3xl text-gold-gradient">{SITE.rating.value}★</div>
            <div className="text-[11px] uppercase tracking-widest text-white/70">{SITE.rating.count} Google Reviews</div>
          </motion.div>
        </div>

        {/* Right text + highlights */}
        <div className="lg:col-span-7" ref={ref}>
          <SectionTitle
            align="left"
            eyebrow="About Elite Fitness"
            title="Where strength meets"
            accent="serious style."
            description={`At Elite Fitness Studio, we believe a great body is forged in a great environment. Our Kovilpatti studio combines premium imported equipment, certified trainers, and a motivating community — purpose-built for men and ladies chasing real, measurable results.`}
          />

          <div className="mt-10 grid sm:grid-cols-2 gap-4">
            {highlights.map((h, i) => (
              <motion.div
                key={h.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                whileHover={{ y: -4 }}
                className="rounded-2xl p-5 bg-[#141414] border border-white/5 hover:border-[#D4AF37]/50 transition-all group"
                data-testid={`highlight-${h.title.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <div className="w-11 h-11 rounded-xl bg-[#D4AF37]/15 grid place-items-center mb-4 group-hover:bg-[#D4AF37]/25 transition-colors">
                  <h.icon className="w-5 h-5 text-[#D4AF37]" />
                </div>
                <div className="font-display text-xl tracking-wide text-white">{h.title}</div>
                <div className="text-sm text-white/65 leading-relaxed mt-1">{h.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrap>
  );
}
