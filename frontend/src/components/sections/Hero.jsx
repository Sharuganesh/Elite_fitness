import React, { useRef } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { ArrowRight, Star, Dumbbell, Crown, Flame } from "lucide-react";
import { SITE } from "../../lib/site";

export default function Hero({ onBookTrial }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yBg = useTransform(scrollYProgress, [0, 1], [0, 220]);
  const yMid = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const yFront = useTransform(scrollYProgress, [0, 1], [0, 40]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  // 3D mouse-tilt
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 100, damping: 12 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 100, damping: 12 });

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => { mx.set(0); my.set(0); };

  return (
    <section
      id="home"
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="relative min-h-[100svh] overflow-hidden hero-radial"
      data-testid="hero-section"
    >
      {/* Layered background images for parallax */}
      <motion.div style={{ y: yBg }} className="absolute inset-0 -z-10">
        <img
          src={SITE.images.gymHall}
          alt="Elite Fitness gym hall"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black" />
      </motion.div>

      {/* Decorative floating orbs */}
      <motion.div
        style={{ y: yMid }}
        className="absolute -top-20 -right-20 w-[480px] h-[480px] rounded-full blur-3xl"
        aria-hidden
      >
        <div className="w-full h-full bg-[#D4AF37]/20 rounded-full" />
      </motion.div>
      <motion.div
        style={{ y: yMid }}
        className="absolute bottom-0 -left-32 w-[520px] h-[520px] rounded-full blur-3xl"
        aria-hidden
      >
        <div className="w-full h-full bg-[#8a6d20]/30 rounded-full" />
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ opacity, y: yFront }}
        className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 pt-28 md:pt-40 pb-20 grid lg:grid-cols-12 gap-10 items-center"
      >
        {/* Text */}
        <div className="lg:col-span-7 tilt-card">
          <motion.div
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-6">
              <Crown className="w-4 h-4 text-[#D4AF37]" />
              <span className="text-xs uppercase tracking-[0.3em] text-white/80">
                Premium Unisex Gym · Kovilpatti
              </span>
            </div>

            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl uppercase leading-[0.9] tracking-tight">
              <span className="block text-white drop-shadow-[0_4px_30px_rgba(0,0,0,0.6)]">
                Forge
              </span>
              <span className="block text-gold-gradient">Your Elite</span>
              <span className="block text-white">Body.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base md:text-lg text-white/75 leading-relaxed">
              Kovilpatti's #1 rated fitness studio — fully air-conditioned, imported equipment,
              certified trainers, and group classes for both men & ladies. Step into Elite,
              step out unstoppable.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                onClick={onBookTrial}
                data-testid="hero-book-trial-btn"
                className="group inline-flex items-center gap-2 px-7 py-4 rounded-full bg-[#D4AF37] text-black font-bold uppercase tracking-widest text-sm hover:bg-[#F3CB47] transition-all gold-glow"
              >
                Book Free Trial
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <a
                href="#pricing"
                data-testid="hero-view-plans-btn"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-full border border-[#D4AF37]/50 text-[#D4AF37] font-semibold uppercase tracking-widest text-sm hover:bg-[#D4AF37]/10 transition-all"
              >
                View Plans
              </a>
            </div>

            {/* Mini stats */}
            <div className="mt-10 grid grid-cols-3 gap-3 sm:gap-6 max-w-lg">
              {[
                { icon: Star, label: "Google Rating", value: `${SITE.rating.value}★` },
                { icon: Flame, label: "Reviews", value: `${SITE.rating.count}+` },
                { icon: Dumbbell, label: "Members", value: "500+" },
              ].map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.1, duration: 0.6 }}
                  className="glass rounded-2xl p-3 sm:p-4"
                >
                  <s.icon className="w-4 h-4 text-[#D4AF37] mb-1" />
                  <div className="font-display text-2xl sm:text-3xl text-white">{s.value}</div>
                  <div className="text-[10px] sm:text-xs uppercase tracking-widest text-white/60">{s.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Visual right panel - 3D card stack */}
        <div className="lg:col-span-5 relative h-[420px] sm:h-[520px] tilt-card">
          <motion.div
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            className="absolute inset-0"
          >
            <motion.div
              initial={{ opacity: 0, y: 40, rotate: -8 }}
              animate={{ opacity: 1, y: 0, rotate: -6 }}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="absolute top-2 left-0 w-[78%] h-[68%] rounded-3xl overflow-hidden ring-1 ring-[#D4AF37]/40 shadow-2xl"
              style={{ transform: "translateZ(40px)" }}
            >
              <img src={SITE.images.woodFloor} alt="Equipment" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute bottom-3 left-4 font-display text-xl text-[#D4AF37] tracking-wider">Imported Equipment</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 60, rotate: 10 }}
              animate={{ opacity: 1, y: 0, rotate: 6 }}
              transition={{ duration: 0.9, delay: 0.35 }}
              className="absolute bottom-0 right-0 w-[70%] h-[60%] rounded-3xl overflow-hidden ring-1 ring-[#D4AF37]/40 shadow-2xl"
              style={{ transform: "translateZ(80px)" }}
            >
              <img src={SITE.images.turf} alt="Functional turf" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute bottom-3 left-4 font-display text-xl text-white tracking-wider">Functional Turf Zone</div>
            </motion.div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.7 }}
              className="absolute -top-4 right-4 glass rounded-2xl px-4 py-3 gold-glow"
              style={{ transform: "translateZ(120px)" }}
            >
              <div className="text-[10px] uppercase tracking-widest text-white/70">Open Now</div>
              <div className="font-display text-lg text-[#D4AF37]">5 AM – 9:30 PM</div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Marquee strip */}
      <div className="absolute bottom-0 inset-x-0 border-y border-[#D4AF37]/20 bg-black/60 backdrop-blur overflow-hidden">
        <div className="marquee-track py-3 whitespace-nowrap text-white/40 text-sm uppercase tracking-[0.3em]">
          {Array.from({ length: 2 }).map((_, k) => (
            <div key={k} className="flex items-center gap-10 px-6 shrink-0">
              {["Strength", "Cardio", "HIIT", "CrossFit", "Yoga", "Zumba", "Personal Training", "Diet Plan", "Body Transformation", "Air-Conditioned", "Imported Equipment", "Certified Trainers"].map((t) => (
                <span key={t} className="flex items-center gap-10">
                  {t} <span className="text-[#D4AF37]">★</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
