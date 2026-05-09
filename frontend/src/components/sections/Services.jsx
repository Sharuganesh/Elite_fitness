import React from "react";
import { motion } from "framer-motion";
import { Flame, HeartPulse, Activity, Music, Sparkles, Dumbbell, Apple, UserRoundCheck } from "lucide-react";
import { SectionWrap, SectionTitle } from "../SectionTitle";
import { SITE } from "../../lib/site";

const services = [
  { icon: Dumbbell, title: "Strength Training", desc: "Build raw power with imported plate-loaded and free-weight stations.", img: SITE.images.deadlift },
  { icon: HeartPulse, title: "Cardio Zone", desc: "Treadmills, ellipticals & bikes for fat-loss and endurance.", img: SITE.images.cardio },
  { icon: Flame, title: "HIIT Conditioning", desc: "High-intensity intervals on our turf for explosive results.", img: SITE.images.crossfit },
  { icon: Activity, title: "CrossFit Style", desc: "Functional movements, sled, ropes & olympic lifts.", img: SITE.images.barbell },
  { icon: Music, title: "Zumba & Aerobics", desc: "Dance your way to fitness with high-energy choreography.", img: SITE.images.zumba },
  { icon: Sparkles, title: "Yoga & Mobility", desc: "Restore flexibility, posture and breath control.", img: SITE.images.yoga },
  { icon: UserRoundCheck, title: "Personal Training", desc: "1-on-1 coaching with custom programs & weekly check-ins.", img: SITE.images.trainers },
  { icon: Apple, title: "Diet & Nutrition", desc: "Practical Indian-style diet plans aligned to your goals.", img: SITE.images.nutrition },
];

export default function Services() {
  return (
    <SectionWrap id="services" data-testid="services-section" className="bg-[#0c0c0c]">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <SectionTitle
          eyebrow="Services & Programs"
          title="Train smart."
          accent="Train Elite."
          description="From beginner-friendly cardio to advanced strength and conditioning, every program is designed to push you forward — without burning you out."
        />

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: (i % 4) * 0.08 }}
              whileHover={{ y: -6 }}
              data-testid={`service-${s.title.toLowerCase().replace(/\s+/g, "-")}`}
              className="relative rounded-3xl overflow-hidden bg-[#141414] border border-white/5 hover:border-[#D4AF37]/60 transition-all group"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img src={s.img} alt={s.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-5">
                <div className="w-11 h-11 rounded-xl bg-[#D4AF37] grid place-items-center mb-3">
                  <s.icon className="w-5 h-5 text-black" />
                </div>
                <div className="font-display text-2xl text-white tracking-wide">{s.title}</div>
                <div className="text-sm text-white/70 mt-1 leading-relaxed">{s.desc}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrap>
  );
}
