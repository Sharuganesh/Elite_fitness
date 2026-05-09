import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { SectionWrap, SectionTitle } from "../SectionTitle";
import { SITE } from "../../lib/site";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function Reviews() {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    axios.get(`${API}/testimonials`).then((r) => setReviews(r.data)).catch(() => setReviews([]));
  }, []);

  return (
    <SectionWrap id="reviews" data-testid="reviews-section">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <SectionTitle
          eyebrow={`${SITE.rating.value}★ on Google · ${SITE.rating.count} Reviews`}
          title="What members"
          accent="say about us."
          description="Real, unfiltered Google reviews from members across Kovilpatti and beyond."
        />

        <div className="mt-12 columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {reviews.map((r, i) => (
            <motion.div
              key={`${r.name}-${i}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: (i % 6) * 0.06 }}
              data-testid={`review-card-${i}`}
              className="break-inside-avoid rounded-3xl p-6 bg-[#141414] border border-white/5 hover:border-[#D4AF37]/40 transition-all"
            >
              <Quote className="w-5 h-5 text-[#D4AF37]/70 mb-3" />
              <div className="flex items-center gap-1 mb-3">
                {Array.from({ length: r.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-[#D4AF37] text-[#D4AF37]" />
                ))}
              </div>
              <p className="text-white/80 leading-relaxed text-sm">{r.text}</p>
              <div className="mt-5 flex items-center gap-3 pt-4 border-t border-white/5">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#8a6d20] grid place-items-center font-display text-black">
                  {r.name?.[0] || "M"}
                </div>
                <div>
                  <div className="text-white font-semibold text-sm">{r.name}</div>
                  <div className="text-[10px] uppercase tracking-widest text-white/50">{r.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href={SITE.maps}
            target="_blank"
            rel="noreferrer"
            data-testid="reviews-google-link"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#D4AF37]/50 text-[#D4AF37] hover:bg-[#D4AF37]/10 transition-all uppercase tracking-widest text-xs"
          >
            Read all reviews on Google
          </a>
        </div>
      </div>
    </SectionWrap>
  );
}
