"use client";

import { motion } from "framer-motion";
import { MapPin, CheckCircle } from "lucide-react";

const areas = [
  "Toronto",
  "Brampton",
  "Mississauga",
  "Markham",
  "Vaughan",
  "Richmond Hill",
  "Oshawa",
  "Whitby",
  "Ajax",
  "Pickering",
  "Burlington",
  "London",
  "Kitchener",
  "Waterloo",
  "Cambridge",
  "Guelph",
  "Hamilton",
  "Brantford",
  "Woodstock",
  "Stratford",
  "Windsor",
  "Sarnia",
  "Barrie",
  "Oakville",
];

export default function ServiceAreaSection() {
  return (
    <section
      id="service-area"
      className="py-24 bg-[#0B0B0C] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-[#D4AF37] text-xs font-bold tracking-[0.25em] uppercase block mb-4">
            Coverage
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
            Serving <span className="gold-gradient">Ontario</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
            We proudly provide roofing services across Ontario, including
            Toronto, London, Kitchener-Waterloo, and surrounding areas. Whether
            you need a new roof, urgent repairs, or insurance assistance — we
            are ready to help.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3"
        >
          {areas.map((area, i) => (
            <motion.div
              key={area}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.04 }}
              className="flex items-center gap-1.5 bg-[#1A1A1D] border border-white/5 hover:border-[#D4AF37]/30 rounded-full px-4 py-2 transition-all duration-200"
            >
              <MapPin size={12} className="text-[#D4AF37]" />
              <span className="text-gray-300 text-sm font-medium">{area}</span>
            </motion.div>
          ))}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: areas.length * 0.04 }}
            className="flex items-center gap-1.5 bg-[#D4AF37]/10 border border-[#D4AF37]/30 rounded-full px-4 py-2"
          >
            <CheckCircle size={12} className="text-[#D4AF37]" />
            <span className="text-[#D4AF37] text-sm font-semibold">
              & Surrounding Areas
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
