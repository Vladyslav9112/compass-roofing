"use client";

import { motion } from "framer-motion";
import {
  ShieldCheck,
  BadgeCheck,
  Gem,
  DollarSign,
  Zap,
  Star,
  Heart,
} from "lucide-react";

const reasons = [
  {
    icon: ShieldCheck,
    title: "Fully Insured & Licensed",
    desc: "Our team operates with full insurance coverage and proper licensing across Ontario — protecting you and your property.",
  },
  {
    icon: BadgeCheck,
    title: "Experienced Team",
    desc: "Years of hands-on experience across residential and commercial roofing projects of all types and complexities.",
  },
  {
    icon: Gem,
    title: "Premium Materials Only",
    desc: "We use top-grade roofing materials from trusted manufacturers — built for Ontario's harsh weather conditions.",
  },
  {
    icon: DollarSign,
    title: "Transparent Pricing",
    desc: "No surprises. No hidden fees. We provide clear, written estimates before any work begins.",
  },
  {
    icon: Zap,
    title: "24/7 Fast Response",
    desc: "Emergency? We're available around the clock. Our team responds the same day and arrives fast.",
  },
  {
    icon: Star,
    title: "Quality Workmanship",
    desc: "Attention to detail and precision in every job — from flashing to ridge caps, done with care and expertise.",
  },
  {
    icon: Heart,
    title: "Customer-First Approach",
    desc: "We treat every home like our own. Clear communication, respect for your property, and follow-up support.",
  },
];

export default function WhyChooseUsSection() {
  return (
    <section
      id="why-us"
      className="py-28 bg-[#0B0B0C] relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#D4AF37]/4 blur-[120px] rounded-full pointer-events-none -translate-y-1/2 translate-x-1/3" />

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
            Our Commitment
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-5">
            Why Choose <span className="gold-gradient">Compass Roofing</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            We focus on delivering reliable, high-quality roofing solutions with
            a customer-first approach that Ontario homeowners trust.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.slice(0, 6).map((reason, i) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className="group bg-gradient-to-br from-[#1A1A1D] to-[#121214] border border-white/5 rounded-2xl p-7 hover:border-[#D4AF37]/25 transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#D4AF37]/10 border border-[#D4AF37]/15 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-[#D4AF37]/20 transition-colors">
                    <Icon size={22} className="text-[#D4AF37]" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-base mb-2">
                      {reason.title}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {reason.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* 7th item — wide card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.42 }}
          className="mt-6 group bg-gradient-to-r from-[#1A1A1D] via-[#D4AF37]/8 to-[#1A1A1D] border border-[#D4AF37]/20 rounded-2xl p-7 hover:border-[#D4AF37]/40 transition-all duration-300"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[#D4AF37]/15 border border-[#D4AF37]/25 rounded-xl flex items-center justify-center shrink-0">
              <Heart size={22} className="text-[#D4AF37]" />
            </div>
            <div>
              <h3 className="text-white font-bold text-lg mb-1">
                {reasons[6].title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed max-w-2xl">
                {reasons[6].desc}
              </p>
            </div>
            <div className="hidden lg:block ml-auto">
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    size={18}
                    className="text-[#D4AF37] fill-[#D4AF37]"
                  />
                ))}
              </div>
              <p className="text-gray-500 text-xs mt-1 text-right">
                5-star service
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
