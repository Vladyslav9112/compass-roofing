"use client";

import { motion } from "framer-motion";
import { CheckCircle, ArrowRight, Phone } from "lucide-react";

const points = [
  "Free on-site estimate — no pressure, no obligation",
  "Professional roof inspection included",
  "Honest assessment of your roof's condition",
  "Clear, detailed pricing with no hidden fees",
  "Phone consultation available before we arrive",
  "We usually respond within 15–30 minutes",
];

/* 2D Worker / Clipboard Illustration */
function EstimateIllustration() {
  return (
    <svg
      viewBox="0 0 300 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      aria-hidden="true"
    >
      {/* Clipboard */}
      <rect
        x="80"
        y="40"
        width="140"
        height="180"
        rx="10"
        fill="#1A1A1D"
        stroke="#D4AF37"
        strokeOpacity="0.4"
        strokeWidth="1.5"
      />
      <rect
        x="115"
        y="30"
        width="70"
        height="24"
        rx="6"
        fill="#121214"
        stroke="#D4AF37"
        strokeOpacity="0.5"
        strokeWidth="1.5"
      />
      <circle cx="150" cy="42" r="5" fill="#D4AF37" fillOpacity="0.5" />

      {/* Lines on clipboard */}
      {[80, 100, 120, 140, 160, 180].map((y, i) => (
        <rect
          key={i}
          x="100"
          y={y}
          width={i % 2 === 0 ? 100 : 75}
          height="6"
          rx="3"
          fill="#D4AF37"
          fillOpacity={0.15 + (5 - i) * 0.04}
        />
      ))}

      {/* Checkmarks */}
      {[80, 100, 120].map((y, i) => (
        <motion.circle
          key={i}
          cx="95"
          cy={y + 3}
          r="5"
          fill="#D4AF37"
          fillOpacity="0.4"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3, delay: 0.8 + i * 0.2 }}
        />
      ))}

      {/* Pencil */}
      <motion.g
        animate={{ rotate: [-3, 3, -3] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "215px 160px" }}
      >
        <rect
          x="205"
          y="140"
          width="12"
          height="50"
          rx="3"
          fill="#D4AF37"
          fillOpacity="0.7"
        />
        <polygon
          points="205,190 217,190 211,205"
          fill="#F5F5F5"
          fillOpacity="0.6"
        />
        <rect
          x="205"
          y="140"
          width="12"
          height="10"
          rx="3"
          fill="#D4AF37"
          fillOpacity="0.4"
        />
        <rect
          x="206"
          y="188"
          width="10"
          height="4"
          fill="#C9A227"
          fillOpacity="0.6"
        />
      </motion.g>

      {/* Small house sketch */}
      <motion.g
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.4 }}
        style={{ transformOrigin: "35px 170px" }}
      >
        <rect
          x="15"
          y="170"
          width="40"
          height="30"
          rx="2"
          fill="#1A1A1D"
          stroke="#D4AF37"
          strokeOpacity="0.4"
          strokeWidth="1"
        />
        <polygon
          points="10,172 35,152 60,172"
          fill="#1A1A1D"
          stroke="#D4AF37"
          strokeOpacity="0.5"
          strokeWidth="1"
        />
        <rect
          x="28"
          y="182"
          width="14"
          height="18"
          fill="#D4AF37"
          fillOpacity="0.15"
          stroke="#D4AF37"
          strokeOpacity="0.3"
          strokeWidth="0.8"
        />
      </motion.g>

      {/* Dollar sign badge */}
      <motion.g
        animate={{ y: [-4, 4, -4] }}
        transition={{
          duration: 3.5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      >
        <circle
          cx="255"
          cy="80"
          r="28"
          fill="#1A1A1D"
          stroke="#D4AF37"
          strokeOpacity="0.4"
          strokeWidth="1.5"
        />
        <text
          x="255"
          y="87"
          textAnchor="middle"
          fill="#D4AF37"
          fontSize="22"
          fontWeight="bold"
          fontFamily="Arial"
        >
          $
        </text>
      </motion.g>
      <text
        x="255"
        y="118"
        textAnchor="middle"
        fill="#D4AF37"
        fillOpacity="0.7"
        fontSize="8"
        fontWeight="600"
      >
        FREE
      </text>
    </svg>
  );
}

export default function FreeEstimateSection() {
  const handleScroll = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="estimate"
      className="py-28 bg-[#121214] relative overflow-hidden"
    >
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-[#D4AF37]/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Main card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="bg-gradient-to-br from-[#1A1A1D] to-[#0B0B0C] border border-[#D4AF37]/20 rounded-3xl p-10 lg:p-16 overflow-hidden relative"
        >
          {/* Corner accent */}
          <div className="absolute top-0 left-0 w-40 h-40 bg-[#D4AF37]/6 rounded-br-full pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-60 h-60 bg-[#D4AF37]/4 rounded-tl-full pointer-events-none" />

          <div className="grid lg:grid-cols-2 gap-12 items-center relative">
            {/* Left */}
            <div>
              <span className="text-[#D4AF37] text-xs font-bold tracking-[0.25em] uppercase block mb-4">
                No Obligation
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-5 leading-tight">
                Free Estimate &{" "}
                <span className="gold-gradient">Expert Advice</span>
              </h2>
              <p className="text-gray-400 text-lg leading-relaxed mb-8">
                We believe in honest service and transparent pricing from the
                very first call. No pressure — just professional guidance from
                experienced roofers.
              </p>

              <div className="flex flex-col gap-3 mb-10">
                {points.map((point, i) => (
                  <motion.div
                    key={point}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.07 }}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle
                      size={18}
                      className="text-[#D4AF37] mt-0.5 shrink-0"
                    />
                    <span className="text-gray-300 text-sm">{point}</span>
                  </motion.div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => handleScroll("#contact")}
                  className="group flex items-center justify-center gap-2 bg-[#D4AF37] hover:bg-[#F1D36B] text-[#0B0B0C] font-bold px-8 py-4 rounded-xl transition-all hover:shadow-[0_0_30px_rgba(212,175,55,0.4)] hover:scale-[1.02]"
                >
                  Get Free Estimate
                  <ArrowRight
                    size={18}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </button>
                <a
                  href="tel:5196365844"
                  className="flex items-center justify-center gap-2 border border-[#D4AF37]/30 hover:border-[#D4AF37] text-white font-semibold px-8 py-4 rounded-xl transition-all"
                >
                  <Phone size={18} className="text-[#D4AF37]" />
                  Call Now
                </a>
              </div>
            </div>

            {/* Right: illustration */}
            <div className="flex items-center justify-center">
              <div className="w-full max-w-[300px] aspect-[3/2.6]">
                <EstimateIllustration />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
