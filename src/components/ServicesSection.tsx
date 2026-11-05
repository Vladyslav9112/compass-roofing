"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Hammer,
  Wrench,
  Layers,
  Zap,
  Sun,
  ClipboardCheck,
  Shield,
  Wind,
} from "lucide-react";

const services = [
  {
    icon: Hammer,
    title: "Roof Installation & Replacement",
    text: "Complete roof installations and full replacements for homes and commercial buildings using premium, long-lasting materials.",
    image: "/photo_4_2026-03-23_12-39-50.jpg",
  },
  {
    icon: Wrench,
    title: "Roof Repair",
    text: "Fast and reliable repairs for leaks, storm damage, missing shingles, and structural issues — available 24/7 for emergencies.",
    image: "/photo_6_2026-03-23_12-39-50.jpg",
  },
  {
    icon: Layers,
    title: "Flat Roof Services",
    text: "Professional flat roofing installation, repair, and waterproofing using TPO, EPDM, and Torch Down systems.",
    image: "/flet-roof.jpg",
  },
  {
    icon: Zap,
    title: "Metal Roofing",
    text: "Modern, energy-efficient metal roofing systems including standing seam and fully custom metal work for any property.",
    image: "/photo_10_2026-03-23_12-39-50.jpg",
  },
  {
    icon: Sun,
    title: "Skylight Services",
    text: "Expert installation, repair, and replacement of skylights with precision sealing to eliminate leaks and maximize light.",
    image: "/photo_15_2026-03-23_12-39-50.jpg",
  },
  {
    icon: ClipboardCheck,
    title: "Inspection & Maintenance",
    text: "Preventative maintenance programs and detailed roof inspections to extend the life of your roofing system.",
    image: "/photo_2_2026-03-23_12-39-50.jpg",
  },
  {
    icon: Shield,
    title: "Standing Seam Metal",
    text: "We use 16-inch-wide standing seam metal roofing panels, available in both mechanical lock and snap lock systems. Our panels are manufactured in the USA and come with a 40-year manufacturer’s warranty, along with a 10- to 20-year workmanship warranty. We offer a wide variety of styles and colours, so you can choose the perfect option for your home!",
    image: "/photo_29_2026-03-23_12-39-50.jpg",
  },
  {
    icon: Wind,
    title: "Soffit, Fascia & Gutters",
    text: "Complete gutter installation and repair, plus soffit and fascia services to protect your home's exterior and drainage.",
    image: "/photo_9_2026-03-23_12-39-50.jpg",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number],
    },
  },
};

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="py-28 bg-[#0B0B0C] relative overflow-hidden"
    >
      {/* Subtle top glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-150 h-1 bg-linear-to-r from-transparent via-[#D4AF37]/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#D4AF37] text-xs font-bold tracking-[0.25em] uppercase block mb-4">
            What We Do
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-5">
            Our Roofing <span className="gold-gradient">Services</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
            From full roof replacements to emergency repairs, we provide
            complete roofing solutions tailored to your property and budget.
          </p>
        </motion.div>

        {/* Cards grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                variants={cardVariants}
                className="group relative bg-[#1A1A1D] border border-white/5 rounded-2xl overflow-hidden hover:border-[#D4AF37]/30 transition-all duration-300 hover:shadow-[0_0_30px_rgba(212,175,55,0.08)] cursor-default flex flex-col"
              >
                {/* Photo thumbnail */}
                <div className="relative w-full h-32">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-[#0B0B0C]/50 group-hover:bg-[#0B0B0C]/40 transition-colors" />
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-1">
                  {/* Top accent line on hover */}
                  <div className="absolute top-0 left-6 right-6 h-px bg-linear-to-r from-transparent via-[#D4AF37] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div className="w-12 h-12 bg-[#D4AF37]/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-[#D4AF37]/20 transition-colors shrink-0">
                    <Icon size={22} className="text-[#D4AF37]" />
                  </div>
                  <h3 className="text-white font-bold text-base mb-2 leading-snug">
                    {service.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {service.text}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
