"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Images } from "lucide-react";

const works = [
  { src: "/photo_1_2026-03-23_12-39-50.jpg", alt: "Completed roofing project 1" },
  { src: "/photo_12_2026-03-23_12-39-50.jpg", alt: "Completed roofing project 2" },
  { src: "/photo_16_2026-03-23_12-39-50.jpg", alt: "Completed roofing project 3" },
  { src: "/photo_17_2026-03-23_12-39-50.jpg", alt: "Completed roofing project 4" },
  { src: "/photo_19_2026-03-23_12-39-50.jpg", alt: "Completed roofing project 5" },
  { src: "/photo_20_2026-03-23_12-39-50.jpg", alt: "Completed roofing project 6" },
];

export default function OurWorksSection() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  const prev = () =>
    setLightbox((i) => (i === null ? null : (i - 1 + works.length) % works.length));
  const next = () =>
    setLightbox((i) => (i === null ? null : (i + 1) % works.length));

  return (
    <section id="our-works" className="py-28 bg-[#121214] relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #D4AF37 1px, transparent 0)`,
          backgroundSize: "32px 32px",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-[#D4AF37] text-xs font-bold tracking-[0.25em] uppercase block mb-4">
            Portfolio
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-5">
            Our <span className="gold-gradient">Works</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Real projects completed by our team across Ontario. Quality you can see.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-10">
          {works.map((photo, i) => (
            <motion.button
              key={photo.src}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              onClick={() => setLightbox(i)}
              className="group relative aspect-4/3 rounded-2xl overflow-hidden border border-white/5 hover:border-[#D4AF37]/30 transition-all duration-300 focus:outline-none"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              />
              <div className="absolute inset-0 bg-[#0B0B0C]/30 group-hover:bg-[#0B0B0C]/10 transition-colors duration-300" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="bg-[#D4AF37]/90 rounded-full p-3">
                  <Images size={20} className="text-[#0B0B0C]" />
                </div>
              </div>
            </motion.button>
          ))}
        </div>

        {/* CTA button */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex justify-center"
        >
          <button
            onClick={() => setLightbox(0)}
            className="group flex items-center gap-2.5 border border-[#D4AF37]/40 hover:border-[#D4AF37] text-white hover:text-[#D4AF37] font-semibold px-8 py-3.5 rounded-xl transition-all duration-200 hover:bg-[#D4AF37]/8"
          >
            <Images size={18} className="text-[#D4AF37]" />
            View Our Works
          </button>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-100 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="relative max-w-5xl w-full aspect-4/3"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={works[lightbox].src}
                alt={works[lightbox].alt}
                fill
                className="object-contain rounded-xl"
                sizes="100vw"
              />
              {/* Close */}
              <button
                onClick={() => setLightbox(null)}
                className="absolute -top-4 -right-4 bg-[#1A1A1D] border border-white/10 text-white rounded-full p-2 hover:bg-[#D4AF37]/20 transition-colors"
              >
                <X size={20} />
              </button>
              {/* Prev */}
              <button
                onClick={prev}
                className="absolute left-3 top-1/2 -translate-y-1/2 bg-[#1A1A1D]/80 border border-white/10 text-white rounded-full p-2.5 hover:bg-[#D4AF37]/20 transition-colors"
              >
                <ChevronLeft size={22} />
              </button>
              {/* Next */}
              <button
                onClick={next}
                className="absolute right-3 top-1/2 -translate-y-1/2 bg-[#1A1A1D]/80 border border-white/10 text-white rounded-full p-2.5 hover:bg-[#D4AF37]/20 transition-colors"
              >
                <ChevronRight size={22} />
              </button>
              {/* Counter */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-[#0B0B0C]/70 text-gray-300 text-xs px-3 py-1 rounded-full">
                {lightbox + 1} / {works.length}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
