"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const roofingTypes = [
  {
    title: "Asphalt Shingles",
    desc: "The most popular roofing material in Ontario. Cost-effective, durable, and available in a wide range of styles and colours.",
    badge: "Most Popular",
    color: "#D4AF37",
    image: "/shingles.jpg",
  },
  {
    title: "Standing Seam Metal",
    desc: "Premium metal roofing with concealed fasteners. Exceptional longevity, energy efficiency, and a sleek modern appearance.",
    badge: "Premium",
    color: "#C9A227",
    image: "/photo_14_2026-03-23_12-39-50.jpg",
  },
  {
    title: "Flat Roof Systems",
    desc: "TPO, EPDM, and Torch Down membranes for flat or low-slope roofs on commercial and residential buildings.",
    badge: "Commercial",
    color: "#D4AF37",
    image: "/photo_7_2026-03-23_12-39-50.jpg",
  },
  {
    title: "Skylights",
    desc: "Custom skylight installations and replacements with precision flashing and weatherproof sealing for any roof type.",
    badge: "Add-On",
    color: "#F1D36B",
    image: "/photo_8_2026-03-23_12-39-50.jpg",
  },
  {
    title: "Metal Tile Roofing (Galvalume)",
    desc: "Galvalume — galvanized steel panels with aluminium-zinc coating. Classic and long-lasting metal tile systems with outstanding aesthetic appeal and weather resistance.",
    badge: "Classic",
    color: "#C9A227",
    image: "/photo_25_2026-03-23_12-39-50.jpg",
  },
  {
    title: "Custom Metal Work",
    desc: "Fully custom architectural metalwork, valleys, flashings, and decorative elements crafted for your specific property.",
    badge: "Custom",
    color: "#D4AF37",
    image: "/photo_18_2026-03-23_12-39-50.jpg",
  },
];

export default function RoofingTypesSection() {
  return (
    <section
      id="roofing-types"
      className="py-28 bg-[#121214] relative overflow-hidden"
    >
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
          className="text-center mb-16"
        >
          <span className="text-[#D4AF37] text-xs font-bold tracking-[0.25em] uppercase block mb-4">
            Materials & Systems
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-5">
            Roofing Systems <span className="gold-gradient">We Work With</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            We work with a wide range of roofing materials to match your
            property, budget, and long-term performance goals.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {roofingTypes.map((type, i) => (
            <motion.div
              key={type.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="group bg-[#1A1A1D] border border-white/5 rounded-2xl overflow-hidden hover:border-[#D4AF37]/25 transition-all duration-300 flex flex-col"
            >
              {/* Photo */}
              <div className="relative w-full h-44">
                <Image
                  src={type.image}
                  alt={type.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-linear-to-t from-[#1A1A1D]/70 to-transparent" />
                <span
                  className="absolute top-3 right-3 text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full border"
                  style={{
                    color: type.color,
                    borderColor: `${type.color}50`,
                    backgroundColor: `#121214cc`,
                  }}
                >
                  {type.badge}
                </span>
              </div>
              {/* Content */}
              <div className="p-6 flex flex-col gap-4 flex-1">
                <div>
                  <h3 className="text-white font-bold text-lg mb-2">
                    {type.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {type.desc}
                  </p>
                </div>
                <div className="mt-auto pt-2">
                  <div className="h-px bg-linear-to-r from-[#D4AF37]/30 via-[#D4AF37]/10 to-transparent" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
