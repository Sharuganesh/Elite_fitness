import React, { useState } from "react";
import { motion } from "framer-motion";
import { Check, Crown, Sparkles } from "lucide-react";
import { SectionWrap, SectionTitle } from "../SectionTitle";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "../ui/tabs";
import { PLANS } from "../../lib/site";

const tabs = [
  { key: "monthly", label: "Monthly" },
  { key: "quarterly", label: "Quarterly" },
  { key: "half", label: "Half-Yearly" },
  { key: "annual", label: "Annual", save: "Save 25%" },
];

export default function Pricing({ onJoinClick }) {
  const [tab, setTab] = useState("monthly");

  return (
    <SectionWrap id="pricing" data-testid="pricing-section">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <SectionTitle
          eyebrow="Membership Plans"
          title="Pick your"
          accent="elite plan."
          description="Transparent pricing. No hidden charges. Cancel anytime within the first 7 days."
        />

        <Tabs value={tab} onValueChange={setTab} className="mt-10">
          <div className="overflow-x-auto -mx-4 px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <TabsList className="mx-auto flex w-max sm:w-auto justify-center gap-1 bg-[#141414] border border-white/10 rounded-full p-1.5 h-auto" data-testid="pricing-tabs">
              {tabs.map((t) => (
                <TabsTrigger
                  key={t.key}
                  value={t.key}
                  data-testid={`pricing-tab-${t.key}`}
                  className="rounded-full px-4 md:px-5 py-2 text-xs md:text-sm uppercase tracking-widest text-white/70 data-[state=active]:bg-[#D4AF37] data-[state=active]:text-black data-[state=active]:font-bold transition-colors whitespace-nowrap"
                >
                  {t.label}
                  {t.save && <span className="ml-2 text-[10px] text-[#D4AF37] data-[state=active]:text-black/80">{t.save}</span>}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {tabs.map((t) => (
            <TabsContent key={t.key} value={t.key} className="mt-12">
              <div className="grid md:grid-cols-3 gap-6">
                {PLANS[t.key].map((plan, i) => (
                  <motion.div
                    key={plan.name}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    whileHover={{ y: -8 }}
                    data-testid={`plan-${t.key}-${plan.name.toLowerCase().replace(/\s+/g, "-")}`}
                    className={`relative rounded-3xl p-7 border transition-all ${
                      plan.popular
                        ? "bg-gradient-to-b from-[#1a1407] to-[#141414] border-[#D4AF37] gold-glow-strong"
                        : "bg-[#141414] border-white/10 hover:border-[#D4AF37]/50"
                    }`}
                  >
                    {plan.popular && (
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-[#D4AF37] text-black text-[11px] uppercase tracking-widest font-bold flex items-center gap-1">
                        <Crown className="w-3 h-3" /> Most Popular
                      </div>
                    )}
                    <div className="flex items-center gap-2 mb-4">
                      <Sparkles className={`w-5 h-5 ${plan.popular ? "text-[#D4AF37]" : "text-white/60"}`} />
                      <span className="text-xs uppercase tracking-widest text-white/70">{plan.name}</span>
                    </div>
                    <div className="flex items-baseline gap-1">
                      <span className="font-display text-5xl text-white">₹{plan.price.toLocaleString()}</span>
                      <span className="text-sm text-white/60">{plan.period}</span>
                    </div>
                    <ul className="mt-6 space-y-3">
                      {plan.features.map((f) => (
                        <li key={f} className="flex items-start gap-2 text-sm text-white/80">
                          <Check className="w-4 h-4 text-[#D4AF37] mt-0.5 shrink-0" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                    <button
                      onClick={() => onJoinClick?.(`${plan.name} (${t.label})`)}
                      data-testid={`plan-cta-${t.key}-${plan.name.toLowerCase().replace(/\s+/g, "-")}`}
                      className={`mt-7 w-full py-3 rounded-full text-xs uppercase tracking-widest font-bold transition-all ${
                        plan.popular
                          ? "bg-[#D4AF37] text-black hover:bg-[#F3CB47]"
                          : "border border-[#D4AF37]/50 text-[#D4AF37] hover:bg-[#D4AF37]/10"
                      }`}
                    >
                      Join Now
                    </button>
                  </motion.div>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>

        <div className="mt-10 text-center text-xs uppercase tracking-widest text-white/50">
          * Prices are indicative. Final rates may vary based on offers — contact us for the latest packages.
        </div>
      </div>
    </SectionWrap>
  );
}
