import React, { useState } from "react";
import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";
import { SectionWrap, SectionTitle } from "../SectionTitle";
import { SITE } from "../../lib/site";

const stories = [
  {
    name: "Hari Haran",
    goal: "Weight Loss",
    duration: "5 months",
    before: "92 kg",
    after: "74 kg",
    quote: "Trainer Shankar sir trained me well. Best gym I've ever been to.",
    img: SITE.images.transformation,
  },
  {
    name: "Karthick R",
    goal: "Muscle Gain",
    duration: "6 months",
    before: "62 kg",
    after: "73 kg",
    quote: "Customized workout plans + diet — Kovilpatti's best gym, no doubt.",
    img: SITE.images.barbell,
  },
  {
    name: "Selva Ganesh",
    goal: "Body Recomp",
    duration: "4 months",
    before: "85 kg / 28% BF",
    after: "78 kg / 18% BF",
    quote: "Knowledgeable trainers and quality equipment make every workout count.",
    img: SITE.images.deadlift,
  },
];

export default function Transformations() {
  const [active, setActive] = useState(0);
  const [pct, setPct] = useState(50);
  const story = stories[active];

  return (
    <SectionWrap id="transformations" data-testid="transformations-section" className="bg-[#0c0c0c]">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <SectionTitle
          eyebrow="Member Results"
          title="Real members."
          accent="Real transformations."
          description="Months of consistency, smart programming and elite coaching. Here are a few of our recent success stories."
        />

        <div className="mt-12 grid lg:grid-cols-12 gap-8 items-start">
          {/* Slider */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 relative rounded-3xl overflow-hidden ring-1 ring-[#D4AF37]/30 select-none"
          >
            <div className="relative aspect-[16/10] bg-black">
              <img src={story.img} alt="Before" className="absolute inset-0 w-full h-full object-cover" />
              <div
                className="absolute inset-y-0 left-0 overflow-hidden"
                style={{ width: `${pct}%` }}
              >
                <img src={story.img} alt="After" className="absolute inset-0 w-full h-full object-cover scale-110 saturate-150" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent" />
              </div>
              <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/70 text-[#D4AF37] text-[10px] uppercase tracking-widest border border-[#D4AF37]/40">After</div>
              <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-black/70 text-white/80 text-[10px] uppercase tracking-widest border border-white/20">Before</div>

              {/* divider */}
              <div className="absolute inset-y-0" style={{ left: `${pct}%` }}>
                <div className="absolute inset-y-0 -translate-x-1/2 w-0.5 bg-[#D4AF37]" />
                <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#D4AF37] grid place-items-center text-black font-bold text-xs gold-glow-strong">↔</div>
              </div>
            </div>
            <input
              aria-label="Transformation slider"
              type="range"
              min="0"
              max="100"
              value={pct}
              onChange={(e) => setPct(Number(e.target.value))}
              data-testid="transformation-slider"
              className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
            />
          </motion.div>

          {/* Right info */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-3xl p-6 bg-[#141414] border border-white/5">
              <div className="flex items-center gap-2 text-[#D4AF37]">
                <TrendingUp className="w-4 h-4" />
                <span className="text-xs uppercase tracking-widest">{story.goal} · {story.duration}</span>
              </div>
              <h3 className="font-display text-3xl text-white mt-2">{story.name}</h3>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-black/40 border border-white/5 p-4">
                  <div className="text-[10px] uppercase tracking-widest text-white/50">Before</div>
                  <div className="font-display text-2xl text-white/85">{story.before}</div>
                </div>
                <div className="rounded-2xl bg-[#D4AF37]/10 border border-[#D4AF37]/40 p-4">
                  <div className="text-[10px] uppercase tracking-widest text-[#D4AF37]">After</div>
                  <div className="font-display text-2xl text-[#D4AF37]">{story.after}</div>
                </div>
              </div>
              <p className="mt-4 text-sm text-white/70 italic">"{story.quote}"</p>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {stories.map((s, i) => (
                <button
                  key={s.name}
                  onClick={() => setActive(i)}
                  data-testid={`transformation-tab-${i}`}
                  className={`rounded-2xl p-3 text-left border transition-all ${
                    i === active
                      ? "bg-[#D4AF37]/10 border-[#D4AF37]"
                      : "bg-[#141414] border-white/5 hover:border-[#D4AF37]/40"
                  }`}
                >
                  <div className="text-[10px] uppercase tracking-widest text-white/60">{s.goal}</div>
                  <div className="font-display text-base text-white truncate">{s.name}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SectionWrap>
  );
}
