"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "How much does a new roof cost in Ontario?",
    a: "The cost of a new roof in Ontario typically ranges from $5,000 to $20,000+ depending on size, materials, and complexity. Asphalt shingles are the most affordable option, while metal roofing costs more upfront but lasts 2–3× longer. Contact us for a free, no-obligation estimate.",
  },
  {
    q: "Do you offer emergency roof repair in Ontario?",
    a: "Yes. Compass Roofing provides 24/7 emergency roof repair across Ontario. Call us at 519 636 5844 any time — we respond fast to storm damage, active leaks, and structural issues.",
  },
  {
    q: "Do you work with insurance companies for roof damage claims?",
    a: "Absolutely. We work directly with your insurance provider from initial damage assessment to full restoration. Our team prepares detailed reports and communicates with adjusters on your behalf so you get maximum coverage.",
  },
  {
    q: "What areas in Ontario do you serve?",
    a: "We serve the entire Ontario province including Toronto, Brampton, Mississauga, Markham, Vaughan, Richmond Hill, Hamilton, London, Kitchener-Waterloo, Guelph, Barrie, Oshawa, Whitby, Ajax, Pickering, Burlington, Windsor, Sarnia, Brantford и surrounding areas.",
  },
  {
    q: "How long does a roof replacement take?",
    a: "Most residential roof replacements are completed in 1–2 days. Larger or more complex projects may take 3–5 days. We work efficiently to minimize disruption to your daily life.",
  },
  {
    q: "What roofing materials do you install?",
    a: "We install asphalt shingles, standing seam metal roofing, Galvalume metal tile, flat roof systems (TPO, EPDM, Torch Down), skylights, and provide custom metalwork and flashing solutions for any property type.",
  },
];

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 bg-[#0B0B0C] relative overflow-hidden">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-[#D4AF37] text-xs font-bold tracking-[0.25em] uppercase block mb-4">
            FAQ
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
            Frequently Asked <span className="gold-gradient">Questions</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            Everything you need to know about our roofing services in Ontario.
          </p>
        </motion.div>

        <div className="flex flex-col gap-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="bg-[#1A1A1D] border border-white/5 hover:border-[#D4AF37]/20 rounded-2xl overflow-hidden transition-colors duration-200"
            >
              <button
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
              >
                <span className="text-white font-semibold text-sm sm:text-base leading-snug">
                  {faq.q}
                </span>
                <ChevronDown
                  size={18}
                  className={`text-[#D4AF37] shrink-0 transition-transform duration-300 ${open === i ? "rotate-180" : ""}`}
                />
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    key="content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <p className="px-6 pb-5 text-gray-400 text-sm leading-relaxed">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
