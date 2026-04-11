"use client";

import { motion } from "framer-motion";
import { Users, Gift, ArrowRight, CheckCircle } from "lucide-react";

const steps = [
  {
    step: "01",
    title: "Refer a Friend or Neighbour",
    desc: "Know someone who needs a new roof or repairs? Send them our way.",
  },
  {
    step: "02",
    title: "They Book a Job with Us",
    desc: "Once your referral completes a project, you both get rewarded.",
  },
  {
    step: "03",
    title: "You Both Save",
    desc: "Your friend saves on their project, and you receive a cash reward.",
  },
];

export default function ReferralSection() {
  const handleScroll = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="py-24 bg-[#0B0B0C] relative overflow-hidden">
      {/* Gold glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-75 bg-[#D4AF37]/6 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="bg-linear-to-br from-[#1A1A1D] to-[#121214] border border-[#D4AF37]/20 rounded-3xl p-8 sm:p-12 lg:p-16 relative overflow-hidden">
          {/* Corner accent */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#D4AF37]/5 rounded-full -translate-y-32 translate-x-32 pointer-events-none" />

          <div className="grid lg:grid-cols-2 gap-12 items-center relative">
            {/* Left */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 bg-[#D4AF37]/10 border border-[#D4AF37]/30 rounded-full px-4 py-1.5 mb-6">
                <Gift size={14} className="text-[#D4AF37]" />
                <span className="text-[#D4AF37] text-xs font-bold tracking-widest uppercase">
                  Referral Program
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-white leading-tight mb-5">
                Refer a Friend &mdash;{" "}
                <span className="gold-gradient">You Both Save!</span>
              </h2>
              <p className="text-gray-400 text-base leading-relaxed mb-8 max-w-md">
                When you refer someone who completes a roofing job with us,
                <span className="text-white font-semibold"> you receive a cash bonus</span>{" "}
                and your friend gets a discount on their project. No limits — refer as many people as you like!
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => handleScroll("#contact")}
                  className="group flex items-center justify-center gap-2 bg-[#D4AF37] hover:bg-[#F1D36B] text-[#0B0B0C] font-bold px-7 py-3.5 rounded-xl transition-all hover:shadow-[0_0_25px_rgba(212,175,55,0.4)]"
                >
                  Refer Now
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </button>
                <div className="flex items-center gap-2 text-gray-400 text-sm">
                  <CheckCircle size={16} className="text-[#D4AF37] shrink-0" />
                  No limits — unlimited referrals
                </div>
              </div>
            </motion.div>

            {/* Right: steps */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="flex flex-col gap-6"
            >
              {steps.map((s, i) => (
                <motion.div
                  key={s.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.2 + i * 0.1 }}
                  className="flex items-start gap-5"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/20 flex items-center justify-center shrink-0">
                    <span className="text-[#D4AF37] font-black text-sm">{s.step}</span>
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-base mb-1">{s.title}</h4>
                    <p className="text-gray-400 text-sm leading-relaxed">{s.desc}</p>
                  </div>
                </motion.div>
              ))}
              <div className="mt-2 flex items-center gap-3 bg-[#D4AF37]/8 border border-[#D4AF37]/20 rounded-xl px-5 py-4">
                <Users size={20} className="text-[#D4AF37] shrink-0" />
                <p className="text-[#D4AF37] text-sm font-semibold">
                  Every successful referral = cash in your pocket. Call us to learn more!
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
