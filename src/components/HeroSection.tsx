"use client";

import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, CheckCircle, ArrowRight, ChevronDown, Mail } from "lucide-react";

const trustBadges = [
  "Fully Insured",
  "24/7 Emergency Service",
  "Residential & Commercial",
  "Serving All Ontario",
];

export default function HeroSection() {
  const [callOpen, setCallOpen] = useState(false);
  const callRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (callRef.current && !callRef.current.contains(e.target as Node)) {
        setCallOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleScroll = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#0B0B0C]">
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(#D4AF37 1px, transparent 1px), linear-gradient(90deg, #D4AF37 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-225 h-150 bg-[#D4AF37]/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Text */}
          <div>
            {/* Tag */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-[#D4AF37]/10 border border-[#D4AF37]/30 rounded-full px-4 py-1.5 mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse" />
              <span className="text-[#D4AF37] text-xs font-semibold tracking-widest uppercase">
                Ontario&apos;s Trusted Roofers
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.05] tracking-tight text-white mb-6"
            >
              Professional <span className="gold-gradient">Roofing</span>{" "}
              Services Across Ontario
            </motion.h1>

            {/* Sub */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-gray-400 text-lg leading-relaxed mb-10 max-w-lg"
            >
              Reliable roof installation, replacement, and repair for
              residential and commercial properties.{" "}
              <span className="text-white font-medium">
                Built to last. Done right the first time.
              </span>
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 mb-4"
            >
              <button
                onClick={() => handleScroll("#contact")}
                className="group flex items-center justify-center gap-2 bg-[#D4AF37] hover:bg-[#F1D36B] text-[#0B0B0C] font-bold text-base px-8 py-4 rounded-xl transition-all duration-200 hover:shadow-[0_0_30px_rgba(212,175,55,0.4)] hover:scale-[1.02]"
              >
                Get a Free Estimate
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </button>
              <div className="relative" ref={callRef}>
                <button
                  onClick={() => setCallOpen((v) => !v)}
                  className="flex items-center justify-center gap-2 border border-[#D4AF37]/40 hover:border-[#D4AF37] text-white font-semibold text-base px-8 py-4 rounded-xl transition-all duration-200 hover:bg-[#D4AF37]/8 w-full"
                >
                  <Phone size={18} className="text-[#D4AF37]" />
                  Call Now
                  <ChevronDown size={15} className={`text-[#D4AF37] transition-transform duration-200 ${callOpen ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence>
                  {callOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -6, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -6, scale: 0.97 }}
                      transition={{ duration: 0.15 }}
                      className="absolute left-0 top-full mt-3 bg-[#1A1A1D] border border-[#D4AF37]/20 rounded-xl shadow-[0_8px_32px_rgba(0,0,0,0.5)] p-4 flex flex-col gap-3 z-50 min-w-60"
                    >
                      <a href="tel:5196365844" className="flex items-center gap-2.5 text-white hover:text-[#D4AF37] transition-colors text-sm font-semibold">
                        <Phone size={14} className="text-[#D4AF37] shrink-0" /> 519 636 5844
                      </a>
                      <a href="tel:2269847796" className="flex items-center gap-2.5 text-white hover:text-[#D4AF37] transition-colors text-sm font-semibold">
                        <Phone size={14} className="text-[#D4AF37] shrink-0" /> 226 984 7796
                      </a>
                      <div className="border-t border-white/8 pt-2.5 mt-0.5">
                        <a href="mailto:Infcompassroofing@gmail.com" className="flex items-center gap-2.5 text-gray-400 hover:text-[#D4AF37] transition-colors text-xs">
                          <Mail size={12} className="text-[#D4AF37] shrink-0" /> Infcompassroofing@gmail.com
                        </a>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-gray-500 text-xs mb-10"
            >
              No obligation · Free inspection · Fast response
            </motion.p>

            {/* Trust badges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="grid grid-cols-2 gap-3"
            >
              {trustBadges.map((badge) => (
                <div key={badge} className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-[#D4AF37] shrink-0" />
                  <span className="text-gray-300 text-sm font-medium">
                    {badge}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, x: 40 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="hidden lg:flex items-center justify-center"
          >
            <div className="relative w-full max-w-135 aspect-4/3 rounded-2xl overflow-hidden shadow-2xl">
              {/* Gold border ring */}
              <div className="absolute inset-0 rounded-2xl ring-1 ring-[#D4AF37]/30 z-10 pointer-events-none" />
              {/* Bottom gradient */}
              <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-linear-to-t from-[#0B0B0C]/70 to-transparent z-5 pointer-events-none" />
              <Image
                src="/photo_5_2026-03-23_12-39-50.jpg"
                alt="Completed professional asphalt shingle roofing by Compass Roofing"
                fill
                className="object-cover"
                sizes="(max-width: 1280px) 50vw, 540px"
                priority
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-linear-to-t from-[#0B0B0C] to-transparent pointer-events-none" />
    </section>
  );
}
