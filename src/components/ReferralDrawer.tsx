"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ArrowRight,
  CheckCircle,
  DollarSign,
  Users,
  Sparkles,
} from "lucide-react";

const steps = [
  {
    icon: Users,
    step: "01",
    title: "Refer a Friend or Neighbour",
    desc: "Know someone who needs a roof? You just need their name and number.",
  },
  {
    icon: CheckCircle,
    step: "02",
    title: "They Complete a Project",
    desc: "Once your referral books and completes a job with us — you're in.",
  },
  {
    icon: DollarSign,
    step: "03",
    title: "You Earn a Cash Share",
    desc: "You receive a percentage of the project value — directly into your hands.",
  },
];

export default function ReferralDrawer() {
  const [open, setOpen] = useState(false);

  const handleContact = () => {
    setOpen(false);
    setTimeout(() => {
      const el = document.querySelector("#contact");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 300);
  };

  return (
    <>
      {/* Floating trigger button */}
      <div className="fixed right-0 top-1/2 -translate-y-1/2 z-50">
        <motion.button
          initial={{ x: 60, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.5, ease: "easeOut" }}
          onClick={() => setOpen(true)}
          className="group relative flex flex-col items-center justify-center gap-1.5 bg-[#1A1A1D] border border-[#D4AF37]/40 hover:border-[#D4AF37] rounded-l-2xl px-3 py-5 shadow-[0_0_30px_rgba(212,175,55,0.15)] hover:shadow-[0_0_40px_rgba(212,175,55,0.35)] transition-all duration-300"
          aria-label="Referral Program"
        >
          {/* Glow pulse */}
          <span className="absolute inset-0 rounded-l-2xl bg-[#D4AF37]/5 group-hover:bg-[#D4AF37]/10 transition-colors duration-300" />

          {/* Gift SVG icon */}
          <span className="relative z-10 flex items-center justify-center w-9 h-9">
            <svg
              viewBox="0 0 36 36"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full drop-shadow-[0_0_6px_rgba(212,175,55,0.6)]"
            >
              {/* Ribbon vertical */}
              <rect x="16" y="10" width="4" height="22" fill="#D4AF37" rx="1" />
              {/* Ribbon horizontal */}
              <rect x="6" y="17" width="24" height="4" fill="#C9A227" rx="1" />
              {/* Box body */}
              <rect x="6" y="21" width="24" height="11" fill="#C9A227" rx="2" />
              {/* Box lid */}
              <rect x="4" y="15" width="28" height="6" fill="#D4AF37" rx="2" />
              {/* Left bow loop */}
              <path
                d="M18 15 C14 10 8 10 10 14 C11 16 14 16 18 15Z"
                fill="#F1D36B"
              />
              {/* Right bow loop */}
              <path
                d="M18 15 C22 10 28 10 26 14 C25 16 22 16 18 15Z"
                fill="#F1D36B"
              />
              {/* Sparkle dots */}
              <circle cx="10" cy="9" r="1.2" fill="#F1D36B" opacity="0.8" />
              <circle cx="26" cy="8" r="0.9" fill="#D4AF37" opacity="0.7" />
              <circle cx="29" cy="12" r="0.7" fill="#F1D36B" opacity="0.6" />
            </svg>
            {/* Animated sparkle */}
            <motion.span
              animate={{ scale: [1, 1.3, 1], opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-[#D4AF37] rounded-full"
            />
          </span>

          {/* Vertical label */}
          <span
            className="relative z-10 text-[#D4AF37] text-[9px] font-black tracking-[0.18em] uppercase leading-none"
            style={{
              writingMode: "vertical-rl",
              textOrientation: "mixed",
              transform: "rotate(180deg)",
            }}
          >
            Refer &amp; Earn
          </span>
        </motion.button>
      </div>

      {/* Overlay */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />

            {/* Drawer */}
            <motion.aside
              key="drawer"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
              className="fixed top-0 right-0 h-full z-60 w-full max-w-md bg-[#0F0F11] border-l border-[#D4AF37]/15 shadow-[-20px_0_60px_rgba(0,0,0,0.7)] flex flex-col overflow-y-auto"
            >
              {/* Top glow */}
              <div className="absolute top-0 right-0 w-72 h-72 bg-[#D4AF37]/6 blur-[80px] rounded-full pointer-events-none" />

              {/* Header */}
              <div className="relative flex items-start justify-between px-7 pt-8 pb-6 border-b border-white/5">
                <div className="flex items-center gap-4">
                  {/* Big gift icon */}
                  <div className="relative flex items-center justify-center w-14 h-14 rounded-2xl bg-[#D4AF37]/10 border border-[#D4AF37]/25 shrink-0">
                    <svg
                      viewBox="0 0 36 36"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-8 h-8"
                    >
                      <rect
                        x="16"
                        y="10"
                        width="4"
                        height="22"
                        fill="#D4AF37"
                        rx="1"
                      />
                      <rect
                        x="6"
                        y="17"
                        width="24"
                        height="4"
                        fill="#C9A227"
                        rx="1"
                      />
                      <rect
                        x="6"
                        y="21"
                        width="24"
                        height="11"
                        fill="#C9A227"
                        rx="2"
                      />
                      <rect
                        x="4"
                        y="15"
                        width="28"
                        height="6"
                        fill="#D4AF37"
                        rx="2"
                      />
                      <path
                        d="M18 15 C14 10 8 10 10 14 C11 16 14 16 18 15Z"
                        fill="#F1D36B"
                      />
                      <path
                        d="M18 15 C22 10 28 10 26 14 C25 16 22 16 18 15Z"
                        fill="#F1D36B"
                      />
                      <circle
                        cx="10"
                        cy="9"
                        r="1.2"
                        fill="#F1D36B"
                        opacity="0.8"
                      />
                      <circle
                        cx="26"
                        cy="8"
                        r="0.9"
                        fill="#D4AF37"
                        opacity="0.7"
                      />
                    </svg>
                    <motion.span
                      animate={{ scale: [1, 1.4, 1], opacity: [0.5, 1, 0.5] }}
                      transition={{ duration: 2.5, repeat: Infinity }}
                      className="absolute -top-1 -right-1 w-3 h-3 bg-[#D4AF37] rounded-full border-2 border-[#0F0F11]"
                    />
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5 mb-1">
                      <Sparkles size={11} className="text-[#D4AF37]" />
                      <span className="text-[#D4AF37] text-[10px] font-bold tracking-[0.2em] uppercase">
                        Exclusive Offer
                      </span>
                    </div>
                    <h2 className="text-white font-black text-xl leading-tight">
                      Referral Program
                    </h2>
                  </div>
                </div>
                <button
                  onClick={() => setOpen(false)}
                  className="text-gray-500 hover:text-white transition-colors p-1 mt-0.5 shrink-0"
                  aria-label="Close"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Content */}
              <div className="relative flex-1 px-7 py-7 flex flex-col gap-7">
                {/* Hero block */}
                <div className="bg-linear-to-br from-[#D4AF37]/12 to-[#D4AF37]/4 border border-[#D4AF37]/20 rounded-2xl px-6 py-5 text-center">
                  <p className="text-gray-300 text-sm mb-2">
                    Bring a client — and earn
                  </p>
                  <div className="text-4xl font-black text-white mb-1">
                    <span className="gold-gradient">% of the Deal</span>
                  </div>
                  <p className="text-gray-400 text-xs leading-relaxed mt-2">
                    Every referral that completes a project with us puts{" "}
                    <span className="text-white font-semibold">
                      cash directly in your pocket
                    </span>
                    . No caps, no limits.
                  </p>
                </div>

                {/* Steps */}
                <div className="flex flex-col gap-4">
                  <h3 className="text-white font-bold text-sm uppercase tracking-widest">
                    How it works
                  </h3>
                  {steps.map((s, i) => (
                    <motion.div
                      key={s.step}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.15 + i * 0.08, duration: 0.35 }}
                      className="flex items-start gap-4"
                    >
                      <div className="w-10 h-10 rounded-xl bg-[#1A1A1D] border border-[#D4AF37]/20 flex items-center justify-center shrink-0">
                        <span className="text-[#D4AF37] font-black text-xs">
                          {s.step}
                        </span>
                      </div>
                      <div className="pt-0.5">
                        <h4 className="text-white font-semibold text-sm mb-0.5">
                          {s.title}
                        </h4>
                        <p className="text-gray-400 text-xs leading-relaxed">
                          {s.desc}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Perks */}
                <div className="flex flex-col gap-2">
                  {[
                    "No limit on referrals — refer as many as you want",
                    "Your friend gets a discount on their project",
                    "You earn a share of every completed deal",
                    "Paid out as soon as the job is done",
                  ].map((perk) => (
                    <div key={perk} className="flex items-start gap-2.5">
                      <CheckCircle
                        size={14}
                        className="text-[#D4AF37] shrink-0 mt-0.5"
                      />
                      <span className="text-gray-300 text-sm">{perk}</span>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <div className="flex flex-col gap-3 mt-auto">
                  <button
                    onClick={handleContact}
                    className="group w-full flex items-center justify-center gap-2 bg-[#D4AF37] hover:bg-[#F1D36B] text-[#0B0B0C] font-bold py-4 rounded-xl transition-all hover:shadow-[0_0_30px_rgba(212,175,55,0.5)] text-sm"
                  >
                    I Want to Refer Someone
                    <ArrowRight
                      size={15}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </button>
                  <p className="text-center text-gray-500 text-xs">
                    Questions? Call us at{" "}
                    <a
                      href="tel:5196365844"
                      className="text-[#D4AF37] hover:underline"
                    >
                      519 636 5844
                    </a>
                  </p>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
