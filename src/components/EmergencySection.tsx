"use client";

import { motion } from "framer-motion";
import {
  Zap,
  CloudLightning,
  Wind,
  Droplets,
  Search,
  Phone,
  ArrowRight,
} from "lucide-react";

const points = [
  { icon: Search, text: "Free roof inspection after storm" },
  { icon: Zap, text: "Emergency repair available 24/7" },
  { icon: CloudLightning, text: "Storm, hail & wind damage restoration" },
  { icon: Droplets, text: "Leak detection and immediate sealing" },
  { icon: Wind, text: "Ice dam removal and flashing repair" },
  { icon: Phone, text: "Fast response — we arrive the same day" },
];

/* 2D Storm Illustration */
function StormIllustration() {
  return (
    <svg
      viewBox="0 0 400 300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      aria-hidden="true"
    >
      {/* Dark storm clouds */}
      <ellipse cx="200" cy="90" rx="130" ry="55" fill="#1A1A1D" />
      <ellipse cx="130" cy="100" rx="80" ry="45" fill="#1A1A1D" />
      <ellipse cx="280" cy="95" rx="90" ry="48" fill="#1A1A1D" />
      <ellipse
        cx="200"
        cy="80"
        rx="120"
        ry="45"
        fill="#121214"
        stroke="#D4AF37"
        strokeOpacity="0.2"
        strokeWidth="1"
      />

      {/* Lightning bolt */}
      <motion.polygon
        points="215,60 195,115 210,115 190,165 225,100 208,100"
        fill="#F1D36B"
        fillOpacity="0.9"
        animate={{ fillOpacity: [0.9, 0.3, 0.9, 0.5, 0.9] }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.5,
        }}
      />
      <motion.polygon
        points="215,60 195,115 210,115 190,165 225,100 208,100"
        fill="none"
        stroke="#F1D36B"
        strokeWidth="1"
        strokeOpacity="0.5"
        animate={{ strokeOpacity: [0.5, 0.1, 0.5] }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.5,
        }}
      />

      {/* Rain drops */}
      {[
        [80, 150],
        [110, 180],
        [145, 165],
        [100, 200],
        [140, 220],
        [280, 155],
        [310, 175],
        [295, 205],
        [330, 190],
        [260, 195],
        [160, 200],
        [180, 230],
        [230, 210],
        [250, 185],
      ].map(([x, y], i) => (
        <motion.line
          key={i}
          x1={x}
          y1={y}
          x2={x - 4}
          y2={y + 16}
          stroke="#D4AF37"
          strokeOpacity="0.3"
          strokeWidth="1.5"
          strokeLinecap="round"
          animate={{ y: [-4, 4, -4], opacity: [0.3, 0.6, 0.3] }}
          transition={{
            duration: 0.8 + (i % 3) * 0.3,
            repeat: Infinity,
            delay: i * 0.1,
          }}
        />
      ))}

      {/* House (damaged roof) */}
      <rect
        x="120"
        y="200"
        width="160"
        height="90"
        fill="#1A1A1D"
        stroke="#D4AF37"
        strokeOpacity="0.15"
        strokeWidth="1"
      />
      <polygon
        points="100,205 200,145 300,205"
        fill="#121214"
        stroke="#D4AF37"
        strokeOpacity="0.2"
        strokeWidth="1"
      />

      {/* Broken shingle piece */}
      <motion.g
        animate={{ y: [0, 5, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "155px 185px" }}
      >
        <rect
          x="142"
          y="178"
          width="26"
          height="14"
          rx="2"
          fill="#D4AF37"
          fillOpacity="0.4"
          stroke="#D4AF37"
          strokeOpacity="0.6"
          strokeWidth="1"
          transform="rotate(-15 155 185)"
        />
      </motion.g>

      {/* Crack in roof */}
      <line
        x1="180"
        y1="155"
        x2="175"
        y2="175"
        stroke="#D4AF37"
        strokeOpacity="0.5"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <line
        x1="175"
        y1="175"
        x2="185"
        y2="190"
        stroke="#D4AF37"
        strokeOpacity="0.4"
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      {/* Water drip */}
      <motion.ellipse
        cx="183"
        cy="205"
        rx="4"
        ry="6"
        fill="#D4AF37"
        fillOpacity="0.3"
        animate={{ scaleY: [1, 1.5, 1], fillOpacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
      />
    </svg>
  );
}

export default function EmergencySection() {
  const handleContact = () => {
    const el = document.querySelector("#contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="emergency"
      className="py-28 bg-[#0B0B0C] relative overflow-hidden"
    >
      {/* Red-tinted accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Illustration */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative bg-gradient-to-br from-[#1A1A1D] to-[#121214] rounded-3xl border border-[#D4AF37]/10 p-8 aspect-[4/3] flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 bg-[#D4AF37]/3 rounded-3xl" />
              <div className="w-full max-w-[360px]">
                <StormIllustration />
              </div>
            </div>

            {/* Floating badge */}
            <motion.div
              animate={{ y: [-4, 4, -4] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-4 -right-4 bg-[#D4AF37] text-[#0B0B0C] rounded-2xl px-5 py-3 shadow-[0_8px_30px_rgba(212,175,55,0.4)] font-black text-sm"
            >
              <span className="block text-xs font-semibold tracking-wider">
                RESPONSE TIME
              </span>
              <span className="text-2xl">Same Day</span>
            </motion.div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-[#D4AF37] text-xs font-bold tracking-[0.25em] uppercase block mb-4">
              24/7 Emergency Service
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-5 leading-tight">
              Storm Damage?{" "}
              <span className="gold-gradient">We've Got You Covered</span>
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              Strong winds, hail, and heavy storms can seriously damage your
              roof within hours. Our team responds quickly — day or night — to
              assess the damage and restore your roof safely and professionally.
            </p>

            <div className="grid gap-4 mb-10">
              {points.map((point, i) => {
                const Icon = point.icon;
                return (
                  <motion.div
                    key={point.text}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.07 }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-9 h-9 bg-[#D4AF37]/10 rounded-lg flex items-center justify-center shrink-0">
                      <Icon size={16} className="text-[#D4AF37]" />
                    </div>
                    <span className="text-gray-300 font-medium">
                      {point.text}
                    </span>
                  </motion.div>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={handleContact}
                className="group flex items-center justify-center gap-2 bg-[#D4AF37] hover:bg-[#F1D36B] text-[#0B0B0C] font-bold px-8 py-4 rounded-xl transition-all hover:shadow-[0_0_30px_rgba(212,175,55,0.4)] hover:scale-[1.02]"
              >
                Get Emergency Help
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </button>
              <a
                href="tel:2269847796"
                className="flex items-center justify-center gap-2 border border-[#D4AF37]/30 hover:border-[#D4AF37] text-white font-semibold px-8 py-4 rounded-xl transition-all"
              >
                <Phone size={18} className="text-[#D4AF37]" />
                226 984 7796
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
