import React from "react";
import { motion } from "framer-motion";
import { SectionWrap, SectionTitle } from "../SectionTitle";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../ui/accordion";

const faqs = [
  { q: "What are your timings?", a: "We're open Mon–Sat from 5:00 AM to 9:30 PM, and Sundays from 6:00 AM to 12:00 PM. Choose any window that fits your routine." },
  { q: "Do you have separate timings for ladies?", a: "Yes — we're a unisex studio with comfortable timings for everyone, plus dedicated ladies-only group classes." },
  { q: "Is the gym fully air-conditioned?", a: "Absolutely. Elite Fitness is one of the only fully air-conditioned premium studios in Kovilpatti." },
  { q: "Do you offer personal training and diet plans?", a: "Yes. Our certified trainers offer 1-on-1 PT with custom workouts, diet plans and progress tracking." },
  { q: "Can I book a free trial before joining?", a: "Definitely. Use the 'Book Free Trial' button anywhere on this site — no credit card, no commitment." },
  { q: "What classes do you offer?", a: "HIIT, CrossFit-style, Power Yoga, Zumba & Aerobics, Boxing Fit, plus Strength 101 for beginners." },
  { q: "Do you have showers and lockers?", a: "Yes — clean lockers, well-maintained showers, washrooms, and a post-workout diet stall on-site." },
  { q: "What payment options do you accept?", a: "Cash, UPI, Google Pay and major cards. Annual plans get the best value." },
];

export default function FAQ() {
  return (
    <SectionWrap id="faq" data-testid="faq-section" className="bg-[#0c0c0c]">
      <div className="max-w-4xl mx-auto px-6 md:px-10">
        <SectionTitle
          eyebrow="FAQ"
          title="Got questions?"
          accent="We have answers."
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mt-10"
        >
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((f, i) => (
              <AccordionItem
                key={f.q}
                value={`item-${i}`}
                data-testid={`faq-item-${i}`}
                className="rounded-2xl border border-white/10 bg-[#141414] px-5 hover:border-[#D4AF37]/40 transition-colors"
              >
                <AccordionTrigger className="font-display text-lg md:text-xl tracking-wide text-left text-white hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-white/70 leading-relaxed">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </SectionWrap>
  );
}
