"use client";

import { motion } from "framer-motion";
import {
  FileText,
  Phone,
  CheckCircle,
  TrendingUp,
  Users,
  ArrowRight,
} from "lucide-react";

const points = [
  {
    icon: FileText,
    title: "Damage reports & documentation",
    desc: "We prepare detailed professional damage reports required by your insurance provider.",
  },
  {
    icon: CheckCircle,
    title: "Roof inspections for insurance",
    desc: "Certified inspections with photos and written assessments for your claim file.",
  },
  {
    icon: Phone,
    title: "Direct insurer communication",
    desc: "We communicate directly with your insurance company on your behalf — saving you time and stress.",
  },
  {
    icon: TrendingUp,
    title: "Full restoration support",
    desc: "From initial claim to full roof replacement — we guide you through every step of the process.",
  },
  {
    icon: Users,
    title: "Storm, wind & hail claims",
    desc: "Specialized experience with storm damage claims including hail, high winds, and ice damage.",
  },
];

/* 2D Insurance Illustration */
function InsuranceIllustration() {
  return (
    <svg
      viewBox="0 0 320 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      aria-hidden="true"
    >
      {/* Shield body */}
      <path
        d="M160,20 L280,60 L280,150 Q280,220 160,250 Q40,220 40,150 L40,60 Z"
        fill="#1A1A1D"
        stroke="#D4AF37"
        strokeOpacity="0.4"
        strokeWidth="1.5"
      />
      <path
        d="M160,38 L264,72 L264,150 Q264,208 160,232 Q56,208 56,150 L56,72 Z"
        fill="#121214"
        stroke="#D4AF37"
        strokeOpacity="0.2"
        strokeWidth="1"
      />

      {/* Inner shield glow */}
      <path
        d="M160,38 L264,72 L264,150 Q264,208 160,232 Q56,208 56,150 L56,72 Z"
        fill="url(#shieldGlow)"
        fillOpacity="0.08"
      />
      <defs>
        <radialGradient id="shieldGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Checkmark */}
      <motion.path
        d="M120,140 L150,170 L200,115"
        stroke="#D4AF37"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, delay: 0.5, ease: "easeInOut" }}
      />

      {/* House outline inside shield */}
      <polygon
        points="160,75 200,105 120,105"
        fill="none"
        stroke="#D4AF37"
        strokeOpacity="0.3"
        strokeWidth="1"
      />
      <rect
        x="132"
        y="105"
        width="56"
        height="40"
        fill="none"
        stroke="#D4AF37"
        strokeOpacity="0.2"
        strokeWidth="1"
      />
      <rect
        x="151"
        y="120"
        width="18"
        height="25"
        fill="#D4AF37"
        fillOpacity="0.1"
        stroke="#D4AF37"
        strokeOpacity="0.3"
        strokeWidth="0.8"
      />

      {/* Document cards floating */}
      <motion.g
        animate={{ y: [-3, 3, -3] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <rect
          x="20"
          y="100"
          width="60"
          height="75"
          rx="6"
          fill="#1A1A1D"
          stroke="#D4AF37"
          strokeOpacity="0.35"
          strokeWidth="1"
        />
        <rect
          x="27"
          y="112"
          width="46"
          height="4"
          rx="2"
          fill="#D4AF37"
          fillOpacity="0.5"
        />
        <rect
          x="27"
          y="122"
          width="36"
          height="3"
          rx="1.5"
          fill="#D4AF37"
          fillOpacity="0.25"
        />
        <rect
          x="27"
          y="130"
          width="40"
          height="3"
          rx="1.5"
          fill="#D4AF37"
          fillOpacity="0.2"
        />
        <rect
          x="27"
          y="138"
          width="30"
          height="3"
          rx="1.5"
          fill="#D4AF37"
          fillOpacity="0.15"
        />
        <text
          x="50"
          y="162"
          textAnchor="middle"
          fill="#D4AF37"
          fillOpacity="0.6"
          fontSize="8"
          fontWeight="bold"
        >
          CLAIM
        </text>
      </motion.g>

      <motion.g
        animate={{ y: [3, -3, 3] }}
        transition={{
          duration: 3.5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.5,
        }}
      >
        <rect
          x="240"
          y="100"
          width="60"
          height="75"
          rx="6"
          fill="#1A1A1D"
          stroke="#D4AF37"
          strokeOpacity="0.35"
          strokeWidth="1"
        />
        <rect
          x="247"
          y="112"
          width="46"
          height="4"
          rx="2"
          fill="#D4AF37"
          fillOpacity="0.5"
        />
        <rect
          x="247"
          y="122"
          width="30"
          height="3"
          rx="1.5"
          fill="#D4AF37"
          fillOpacity="0.25"
        />
        <rect
          x="247"
          y="130"
          width="40"
          height="3"
          rx="1.5"
          fill="#D4AF37"
          fillOpacity="0.2"
        />
        <rect
          x="247"
          y="138"
          width="36"
          height="3"
          rx="1.5"
          fill="#D4AF37"
          fillOpacity="0.15"
        />
        <text
          x="270"
          y="162"
          textAnchor="middle"
          fill="#D4AF37"
          fillOpacity="0.6"
          fontSize="8"
          fontWeight="bold"
        >
          REPORT
        </text>
      </motion.g>
    </svg>
  );
}

export default function InsuranceSection() {
  const handleContact = () => {
    const el = document.querySelector("#contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="insurance"
      className="py-28 bg-[#121214] relative overflow-hidden"
    >
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(#D4AF37 1px, transparent 1px), linear-gradient(90deg, #D4AF37 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      />
      <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-[#D4AF37]/4 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-[#D4AF37] text-xs font-bold tracking-[0.25em] uppercase block mb-4">
              Insurance Support
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-5 leading-tight">
              We Handle Your{" "}
              <span className="gold-gradient">Insurance Claim</span>
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-10">
              Dealing with roof damage is stressful enough. We work directly
              with your insurance company — managing the entire process so you
              don't have to. From inspection to full restoration, we've got you
              covered.
            </p>

            <div className="flex flex-col gap-5 mb-10">
              {points.map((point, i) => {
                const Icon = point.icon;
                return (
                  <motion.div
                    key={point.title}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: i * 0.08 }}
                    className="flex gap-4 items-start"
                  >
                    <div className="w-10 h-10 bg-[#D4AF37]/10 border border-[#D4AF37]/20 rounded-xl flex items-center justify-center shrink-0 mt-0.5">
                      <Icon size={18} className="text-[#D4AF37]" />
                    </div>
                    <div>
                      <h4 className="text-white font-semibold text-sm mb-0.5">
                        {point.title}
                      </h4>
                      <p className="text-gray-400 text-sm leading-relaxed">
                        {point.desc}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <button
              onClick={handleContact}
              className="group flex items-center gap-2 bg-[#D4AF37] hover:bg-[#F1D36B] text-[#0B0B0C] font-bold px-8 py-4 rounded-xl transition-all hover:shadow-[0_0_30px_rgba(212,175,55,0.4)] hover:scale-[1.02]"
            >
              Start Your Claim
              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition-transform"
              />
            </button>
          </motion.div>

          {/* Illustration */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex items-center justify-center"
          >
            <div className="relative w-full max-w-[380px] aspect-square flex items-center justify-center">
              <div className="absolute inset-0 bg-[#D4AF37]/5 blur-[60px] rounded-full" />
              <InsuranceIllustration />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
