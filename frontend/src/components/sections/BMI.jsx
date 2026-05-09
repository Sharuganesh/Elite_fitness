import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Activity, ArrowRight } from "lucide-react";
import { SectionWrap, SectionTitle } from "../SectionTitle";

function getCategory(bmi) {
  if (!bmi) return { label: "—", color: "text-white/60", advice: "Enter values to calculate." };
  if (bmi < 18.5) return { label: "Underweight", color: "text-blue-400", advice: "Consider muscle-building strength training & calorie surplus diet." };
  if (bmi < 25) return { label: "Healthy", color: "text-green-400", advice: "Stay consistent — focus on strength + cardio for performance." };
  if (bmi < 30) return { label: "Overweight", color: "text-[#F3CB47]", advice: "Combine HIIT, strength training & a structured diet plan." };
  return { label: "Obese", color: "text-red-400", advice: "Start with low-impact cardio + structured PT & nutrition coaching." };
}

export default function BMI({ onBookTrial }) {
  const [height, setHeight] = useState(170);
  const [weight, setWeight] = useState(70);

  const bmi = useMemo(() => {
    const m = height / 100;
    if (!m) return 0;
    return +(weight / (m * m)).toFixed(1);
  }, [height, weight]);

  const cat = getCategory(bmi);
  const pct = Math.max(0, Math.min(100, ((bmi - 12) / (40 - 12)) * 100));

  return (
    <SectionWrap id="bmi" data-testid="bmi-section">
      <div className="max-w-7xl mx-auto px-6 md:px-10 grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-5">
          <SectionTitle
            align="left"
            eyebrow="Free Fitness Assessment"
            title="Know your"
            accent="starting point."
            description="A quick BMI check to anchor your fitness journey. Want a deeper InBody-style assessment? Walk into our studio for a free analysis."
          />
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              onClick={onBookTrial}
              data-testid="bmi-cta-trial"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#D4AF37] text-black font-bold uppercase tracking-widest text-xs hover:bg-[#F3CB47] gold-glow transition-all"
            >
              Book free assessment <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7 rounded-3xl p-6 md:p-8 bg-[#141414] border border-[#D4AF37]/30"
        >
          <div className="flex items-center gap-2 text-[#D4AF37] uppercase tracking-widest text-xs">
            <Activity className="w-4 h-4" /> BMI Calculator
          </div>
          <div className="mt-6 grid sm:grid-cols-2 gap-6">
            <div>
              <label className="text-xs uppercase tracking-widest text-white/60">Height (cm)</label>
              <div className="mt-2 flex items-center gap-3">
                <input
                  type="range"
                  min="120"
                  max="220"
                  value={height}
                  onChange={(e) => setHeight(+e.target.value)}
                  data-testid="bmi-height-range"
                  className="w-full accent-[#D4AF37]"
                />
                <input
                  type="number"
                  value={height}
                  onChange={(e) => setHeight(+e.target.value)}
                  data-testid="bmi-height-input"
                  className="w-20 bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-white text-center"
                />
              </div>
            </div>
            <div>
              <label className="text-xs uppercase tracking-widest text-white/60">Weight (kg)</label>
              <div className="mt-2 flex items-center gap-3">
                <input
                  type="range"
                  min="30"
                  max="180"
                  value={weight}
                  onChange={(e) => setWeight(+e.target.value)}
                  data-testid="bmi-weight-range"
                  className="w-full accent-[#D4AF37]"
                />
                <input
                  type="number"
                  value={weight}
                  onChange={(e) => setWeight(+e.target.value)}
                  data-testid="bmi-weight-input"
                  className="w-20 bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-white text-center"
                />
              </div>
            </div>
          </div>

          <div className="mt-8 grid sm:grid-cols-3 gap-6 items-center">
            <div className="sm:col-span-1">
              <div className="text-xs uppercase tracking-widest text-white/60">Your BMI</div>
              <div className="font-display text-6xl text-gold-gradient mt-1" data-testid="bmi-value">{bmi || "—"}</div>
              <div className={`text-sm uppercase tracking-widest mt-1 ${cat.color}`} data-testid="bmi-category">{cat.label}</div>
            </div>
            <div className="sm:col-span-2">
              <div className="relative h-3 rounded-full overflow-hidden bg-white/5">
                <div className="absolute inset-0" style={{ background: "linear-gradient(90deg,#3b82f6 0%,#22c55e 25%,#F3CB47 55%,#ef4444 90%)" }} />
                <motion.div
                  className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-white ring-2 ring-black"
                  animate={{ left: `${pct}%` }}
                  transition={{ type: "spring", stiffness: 120, damping: 15 }}
                />
              </div>
              <div className="mt-3 grid grid-cols-4 text-[10px] uppercase tracking-widest text-white/50">
                <span>Under</span><span>Healthy</span><span>Over</span><span className="text-right">Obese</span>
              </div>
              <p className="mt-4 text-sm text-white/70">{cat.advice}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </SectionWrap>
  );
}
