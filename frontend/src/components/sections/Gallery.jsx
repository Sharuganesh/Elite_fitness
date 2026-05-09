import React, { useState } from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import { SectionWrap, SectionTitle } from "../SectionTitle";
import { SITE } from "../../lib/site";

const items = [
  { src: SITE.images.gymHall, span: "lg:col-span-6 lg:row-span-2", label: "Equipment Hall" },
  { src: SITE.images.turf, span: "lg:col-span-3", label: "Turf Zone" },
  { src: SITE.images.woodFloor, span: "lg:col-span-3", label: "Wooden Floor" },
  { src: SITE.images.barbell, span: "lg:col-span-3", label: "Strength" },
  { src: SITE.images.crossfit, span: "lg:col-span-3", label: "HIIT" },
  { src: SITE.images.zumba, span: "lg:col-span-4", label: "Zumba" },
  { src: SITE.images.yoga, span: "lg:col-span-4", label: "Yoga" },
  { src: SITE.images.cardio, span: "lg:col-span-4", label: "Cardio" },
];

export default function Gallery() {
  const [open, setOpen] = useState(null);

  return (
    <SectionWrap id="gallery" data-testid="gallery-section" className="bg-[#0c0c0c]">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <SectionTitle
          eyebrow="Gallery"
          title="Step inside"
          accent="Elite Fitness."
          description="A peek into our facility — premium equipment, vibrant turf, mural art, and clean wooden-floor strength zone."
        />

        <div className="mt-12 grid grid-cols-2 lg:grid-cols-12 gap-3 md:gap-4 auto-rows-[180px] md:auto-rows-[220px]">
          {items.map((it, i) => (
            <motion.button
              key={it.src + i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
              whileHover={{ scale: 1.02 }}
              onClick={() => setOpen(it)}
              data-testid={`gallery-item-${i}`}
              className={`relative rounded-2xl overflow-hidden ring-1 ring-white/10 hover:ring-[#D4AF37]/60 group ${it.span}`}
            >
              <img src={it.src} alt={it.label} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-3 left-3 font-display text-lg md:text-xl text-white tracking-wide">
                {it.label}
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md grid place-items-center p-4"
          onClick={() => setOpen(null)}
          data-testid="gallery-lightbox"
        >
          <button
            aria-label="Close"
            className="absolute top-5 right-5 text-white p-2 rounded-full bg-white/10 hover:bg-white/20"
            onClick={() => setOpen(null)}
          >
            <X />
          </button>
          <motion.img
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            src={open.src}
            alt={open.label}
            className="max-w-[95vw] max-h-[88vh] rounded-2xl ring-1 ring-[#D4AF37]/40"
          />
        </div>
      )}
    </SectionWrap>
  );
}
