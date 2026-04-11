"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin, ArrowRight } from "lucide-react";

export default function Footer() {
  const handleScroll = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-[#121214] border-t border-white/5 relative overflow-hidden">
      {/* Final CTA band */}
      <div className="bg-linear-to-r from-[#0B0B0C] via-[#1A1A1D] to-[#0B0B0C] border-b border-[#D4AF37]/10 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col lg:flex-row items-center justify-between gap-8"
          >
            <div>
              <h3 className="text-2xl sm:text-3xl font-black text-white mb-2">
                Get a Free Estimate <span className="gold-gradient">Today</span>
              </h3>
              <p className="text-gray-400">
                No pressure. No obligation. Just honest roofing advice and
                reliable service.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 shrink-0">
              <button
                onClick={() => handleScroll("#contact")}
                className="group flex items-center gap-2 bg-[#D4AF37] hover:bg-[#F1D36B] text-[#0B0B0C] font-bold px-7 py-3.5 rounded-xl transition-all hover:shadow-[0_0_25px_rgba(212,175,55,0.4)]"
              >
                Get Free Estimate
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </button>
              <a
                href="tel:5196365844"
                className="flex items-center gap-2 border border-[#D4AF37]/30 hover:border-[#D4AF37] text-white font-semibold px-7 py-3.5 rounded-xl transition-all"
              >
                <Phone size={16} className="text-[#D4AF37]" />
                Call Now
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Footer body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10">
                <svg
                  viewBox="0 0 40 40"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-full h-full"
                >
                  <polygon points="20,4 36,18 4,18" fill="#D4AF37" />
                  <rect
                    x="10"
                    y="18"
                    width="20"
                    height="16"
                    fill="#C9A227"
                    rx="1"
                  />
                  <rect
                    x="16"
                    y="24"
                    width="8"
                    height="10"
                    fill="#0B0B0C"
                    rx="1"
                  />
                </svg>
              </div>
              <div>
                <span className="text-white font-bold text-xl tracking-wide leading-none">
                  Compass
                </span>
                <span className="block text-[#D4AF37] text-xs tracking-[0.2em] uppercase">
                  Roofing
                </span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs mb-5">
              Professional roofing services across Ontario. Reliable, fast, and
              built to last.
            </p>
            <div className="flex flex-col gap-2.5">
              <a
                href="tel:5196365844"
                className="flex items-center gap-2 text-gray-300 hover:text-[#D4AF37] transition-colors text-sm"
              >
                <Phone size={14} className="text-[#D4AF37]" /> 519 636 5844
              </a>
              <a
                href="tel:2269847796"
                className="flex items-center gap-2 text-gray-300 hover:text-[#D4AF37] transition-colors text-sm"
              >
                <Phone size={14} className="text-[#D4AF37]" /> 226 984 7796
              </a>
              <a
                href="mailto:Infcompassroofing@gmail.com"
                className="flex items-center gap-2 text-gray-300 hover:text-[#D4AF37] transition-colors text-sm"
              >
                <Mail size={14} className="text-[#D4AF37]" />{" "}
                Infcompassroofing@gmail.com
              </a>
              <a
                href="mailto:compassroofing02@gmail.com"
                className="flex items-center gap-2 text-gray-300 hover:text-[#D4AF37] transition-colors text-sm"
              >
                <Mail size={14} className="text-[#D4AF37]" />{" "}
                compassroofing02@gmail.com
              </a>
              <span className="flex items-center gap-2 text-gray-400 text-sm">
                <MapPin size={14} className="text-[#D4AF37]" /> Ontario, Canada
              </span>
            </div>
          </div>

          {/* Services links */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-5">
              Services
            </h4>
            <ul className="flex flex-col gap-2.5">
              {[
                "Roof Installation",
                "Roof Repair",
                "Flat Roofing",
                "Metal Roofing",
                "Skylight Services",
                "Emergency Repair",
                "Insurance Roofing",
                "Roof Inspection",
              ].map((s) => (
                <li key={s}>
                  <button
                    onClick={() => handleScroll("#services")}
                    className="text-gray-400 hover:text-[#D4AF37] text-sm transition-colors text-left"
                  >
                    {s}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Company links */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-5">
              Company
            </h4>
            <ul className="flex flex-col gap-2.5">
              {[
                { label: "Our Services", href: "#services" },
                { label: "Roofing Types", href: "#roofing-types" },
                { label: "Emergency Service", href: "#emergency" },
                { label: "Insurance Support", href: "#insurance" },
                { label: "Why Choose Us", href: "#why-us" },
                { label: "Free Estimate", href: "#estimate" },
                { label: "Contact Us", href: "#contact" },
              ].map((l) => (
                <li key={l.href}>
                  <button
                    onClick={() => handleScroll(l.href)}
                    className="text-gray-400 hover:text-[#D4AF37] text-sm transition-colors text-left"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-xs">
            © {new Date().getFullYear()} Compass Roofing. All rights reserved.
            Serving Ontario, Canada.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-gray-600 text-xs">
              Residential & Commercial Roofing
            </span>
            <a
              href="https://www.facebook.com/compassroofing.ontario/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="text-gray-500 hover:text-[#D4AF37] transition-colors"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987H7.898V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
