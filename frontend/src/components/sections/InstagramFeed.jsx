import React from "react";
import { motion } from "framer-motion";
import { Instagram, ArrowUpRight } from "lucide-react";
import { SectionWrap, SectionTitle } from "../SectionTitle";
import { SITE } from "../../lib/site";

const tiles = [
  SITE.images.crossfit,
  SITE.images.zumba,
  SITE.images.yoga,
  SITE.images.barbell,
  SITE.images.dumbbells,
  SITE.images.deadlift,
  SITE.images.cardio,
  SITE.images.boxing,
];

export default function InstagramFeed() {
  return (
    <SectionWrap id="instagram" data-testid="instagram-section">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <SectionTitle
          eyebrow="@elitefitnessstudiokvp"
          title="Follow our"
          accent="daily grind."
          description="Workout reels, class drops, and member spotlights — straight from our Instagram."
        />

        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-3">
          {tiles.map((src, i) => (
            <motion.a
              key={src + i}
              href={SITE.instagram}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.05 }}
              whileHover={{ scale: 1.03 }}
              data-testid={`insta-tile-${i}`}
              className="relative aspect-square rounded-2xl overflow-hidden ring-1 ring-white/10 hover:ring-[#D4AF37]/60 group"
            >
              <img src={src} alt="Instagram post" className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/60 grid place-items-center text-white">
                <Instagram className="w-4 h-4" />
              </div>
            </motion.a>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href={SITE.instagram}
            target="_blank"
            rel="noreferrer"
            data-testid="instagram-follow"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-gradient-to-r from-[#feda77] via-[#f58529] to-[#dd2a7b] text-white font-bold uppercase tracking-widest text-xs hover:scale-[1.03] transition-transform"
          >
            Follow on Instagram <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </SectionWrap>
  );
}
