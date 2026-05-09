import React, { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { ArrowRight, Star, Dumbbell, Crown, Flame } from "lucide-react";
import { SITE } from "../../lib/site";

export default function Hero({ onBookTrial }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener?.("change", update);
    return () => mq.removeEventListener?.("change", update);
  }, []);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yBg = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const yMid = useTransform(scrollYProgress, [0, 1], [0, 60]);

  // 3D tilt only on desktop with fine pointer
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 80, damping: 14 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 80, damping: 14 });

  const onMove = (e) => {
    if (!isDesktop || reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => { mx.set(0); my.set(0); };

  const tiltStyle = isDesktop && !reduce ? { rotateX, rotateY, transformStyle: "preserve-3d" } : {};

  return (
    <section
      id="home"
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="relative min-h-[100svh] overflow-hidden hero-radial"
      data-testid="hero-section"
    >
      {/* Background image with very subtle parallax */}
      <motion.div style={{ y: reduce ? 0 : yBg, willChange: "transform" }} className="absolute inset-0 -z-10">
        <img
          src={SITE.images.gymHall}
          alt="Elite Fitness gym hall"
          className="w-full h-full object-cover opacity-30 sm:opacity-40"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/55 to-black" />
      </motion.div>

      {/* Decorative orbs (lighter, no scroll-driven on mobile) */}
      <motion.div
        style={{ y: reduce ? 0 : yMid }}
        className="hidden md:block absolute -top-20 -right-20 w-[420px] h-[420px] rounded-full bg-[#D4AF37]/15 blur-3xl"
        aria-hidden
      />
      <motion.div
        style={{ y: reduce ? 0 : yMid }}
        className="hidden md:block absolute bottom-0 -left-32 w-[460px] h-[460px] rounded-full bg-[#8a6d20]/20 blur-3xl"
        aria-hidden
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 md:px-10 pt-24 sm:pt-28 md:pt-36 pb-24 grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Text */}
        <div className="lg:col-span-7">
          <motion.div
            style={tiltStyle}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/40 border border-[#D4AF37]/30 mb-5">
              <Crown className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span className="text-[10px] sm:text-xs uppercase tracking-[0.25em] text-white/85">
                Premium Unisex Gym · Kovilpatti
              </span>
            </div>

            <h1 className="font-display text-[44px] xs:text-5xl sm:text-6xl md:text-7xl lg:text-8xl uppercase leading-[0.92] tracking-tight">
              <span className="block text-white drop-shadow-[0_4px_25px_rgba(0,0,0,0.7)]">Forge</span>
              <span className="block text-gold-gradient">Your Elite</span>
              <span className="block text-white">Body.</span>
            </h1>

            <p className="mt-5 sm:mt-6 max-w-xl text-sm sm:text-base md:text-lg text-white/80 leading-relaxed">
              Kovilpatti's #1 rated fitness studio — fully air-conditioned, imported equipment,
              certified trainers, and group classes for both men &amp; ladies.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <button
                onClick={onBookTrial}
                data-testid="hero-book-trial-btn"
                className="group inline-flex items-center gap-2 px-5 sm:px-7 py-3 sm:py-4 rounded-full bg-[#D4AF37] text-black font-bold uppercase tracking-widest text-xs sm:text-sm hover:bg-[#F3CB47] transition-colors gold-glow"
              >
                Book Free Trial
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <a
                href="#pricing"
                data-testid="hero-view-plans-btn"
                className="inline-flex items-center gap-2 px-5 sm:px-7 py-3 sm:py-4 rounded-full border border-[#D4AF37]/50 text-[#D4AF37] font-semibold uppercase tracking-widest text-xs sm:text-sm hover:bg-[#D4AF37]/10 transition-colors"
              >
                View Plans
              </a>
            </div>

            {/* Mini stats */}
            <div className="mt-8 sm:mt-10 grid grid-cols-3 gap-2 sm:gap-4 max-w-lg">
              {[
                { icon: Star, label: "Google", value: `${SITE.rating.value}★` },
                { icon: Flame, label: "Reviews", value: `${SITE.rating.count}+` },
                { icon: Dumbbell, label: "Members", value: "500+" },
              ].map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.08, duration: 0.5 }}
                  className="rounded-2xl p-3 sm:p-4 bg-black/50 border border-[#D4AF37]/20"
                >
                  <s.icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#D4AF37] mb-1" />
                  <div className="font-display text-xl sm:text-2xl md:text-3xl text-white leading-none">{s.value}</div>
                  <div className="text-[9px] sm:text-[10px] uppercase tracking-widest text-white/60 mt-1">{s.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Visual right panel */}
        <div className="lg:col-span-5 relative h-[300px] sm:h-[420px] lg:h-[520px] mt-4 lg:mt-0">
          <motion.div style={tiltStyle} className="absolute inset-0">
            <motion.div
              initial={{ opacity: 0, y: 30, rotate: -8 }}
              animate={{ opacity: 1, y: 0, rotate: -5 }}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="absolute top-2 left-0 w-[78%] h-[68%] rounded-2xl sm:rounded-3xl overflow-hidden ring-1 ring-[#D4AF37]/40 shadow-2xl"
            >
              <img src={SITE.images.woodFloor} alt="Equipment" className="w-full h-full object-cover" loading="eager" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute bottom-2 left-3 sm:bottom-3 sm:left-4 font-display text-base sm:text-xl text-[#D4AF37] tracking-wider">Imported Equipment</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40, rotate: 10 }}
              animate={{ opacity: 1, y: 0, rotate: 5 }}
              transition={{ duration: 0.9, delay: 0.35 }}
              className="absolute bottom-0 right-0 w-[70%] h-[60%] rounded-2xl sm:rounded-3xl overflow-hidden ring-1 ring-[#D4AF37]/40 shadow-2xl"
            >
              <img src={SITE.images.turf} alt="Functional turf" className="w-full h-full object-cover" loading="eager" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute bottom-2 left-3 sm:bottom-3 sm:left-4 font-display text-base sm:text-xl text-white tracking-wider">Turf Zone</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="absolute -top-2 right-2 sm:right-4 px-3 py-2 sm:px-4 sm:py-3 rounded-2xl bg-black/70 border border-[#D4AF37]/40 gold-glow"
            >
              <div className="text-[9px] sm:text-[10px] uppercase tracking-widest text-white/70">Open Now</div>
              <div className="font-display text-sm sm:text-lg text-[#D4AF37]">5 AM – 9:30 PM</div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Marquee strip */}
      <div className="absolute bottom-0 inset-x-0 border-y border-[#D4AF37]/20 bg-black/80 overflow-hidden">
        <div className="marquee-track py-2.5 sm:py-3 whitespace-nowrap text-white/45 text-xs sm:text-sm uppercase tracking-[0.25em] sm:tracking-[0.3em]">
          {Array.from({ length: 2 }).map((_, k) => (
            <div key={k} className="flex items-center gap-8 sm:gap-10 px-6 shrink-0">
              {["Strength", "Cardio", "HIIT", "CrossFit", "Yoga", "Zumba", "Personal Training", "Diet Plan", "Air-Conditioned", "Imported Equipment", "Certified Trainers"].map((t) => (
                <span key={t} className="flex items-center gap-8 sm:gap-10">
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
