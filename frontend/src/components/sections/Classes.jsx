import React from "react";
import { motion } from "framer-motion";
import { Clock, Users, Flame } from "lucide-react";
import { SectionWrap, SectionTitle } from "../SectionTitle";
import { SITE } from "../../lib/site";

const classes = [
  { name: "HIIT Burn", time: "Mon · Wed · Fri · 6:30 AM", coach: "Coach Shankar", desc: "30-min calorie crusher.", img: SITE.images.crossfit, badge: "Hot" },
  { name: "Power Yoga", time: "Tue · Thu · Sat · 7:00 AM", coach: "Coach Ajay", desc: "Strength + flexibility flow.", img: SITE.images.yoga, badge: "Calm" },
  { name: "Zumba Beats", time: "Mon · Wed · Fri · 6:00 PM", coach: "Coach Priya", desc: "Dance cardio in 60 mins.", img: SITE.images.zumba, badge: "Fun" },
  { name: "CrossFit WOD", time: "Daily · 7:30 PM", coach: "Coach Karthik", desc: "Functional, scalable, brutal.", img: SITE.images.barbell, badge: "Pro" },
  { name: "Strength 101", time: "Tue · Thu · 8:00 PM", coach: "Coach Vimal", desc: "Beginner barbell foundations.", img: SITE.images.dumbbells, badge: "New" },
  { name: "Boxing Fit", time: "Sat · 5:00 PM", coach: "Coach Shankar", desc: "Pad work + conditioning.", img: SITE.images.boxing, badge: "🔥" },
];

export default function Classes() {
  return (
    <SectionWrap id="classes" data-testid="classes-section">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <SectionTitle
          eyebrow="Group Classes"
          title="Sweat together."
          accent="Win Together."
          description="Join high-energy group sessions led by our certified coaches. Every class is scaled for beginners to advanced — just show up."
        />

        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {classes.map((c, i) => (
            <motion.div
              key={c.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
              whileHover={{ y: -6 }}
              data-testid={`class-${c.name.toLowerCase().replace(/\s+/g, "-")}`}
              className="rounded-3xl overflow-hidden bg-[#141414] border border-white/5 hover:border-[#D4AF37]/60 transition-all group"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img src={c.img} alt={c.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-[#D4AF37] text-black text-[10px] uppercase tracking-widest font-semibold">{c.badge}</div>
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-2xl text-white tracking-wide">{c.name}</h3>
                  <Flame className="w-5 h-5 text-[#D4AF37]" />
                </div>
                <p className="text-sm text-white/65 mt-2">{c.desc}</p>
                <div className="mt-4 flex items-center justify-between text-xs text-white/60 uppercase tracking-widest border-t border-white/5 pt-3">
                  <span className="inline-flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-[#D4AF37]" /> {c.time}</span>
                  <span className="inline-flex items-center gap-1.5"><Users className="w-3.5 h-3.5 text-[#D4AF37]" /> {c.coach}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrap>
  );
}
