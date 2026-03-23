"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Menu, X, ChevronDown } from "lucide-react";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Roofing Types", href: "#roofing-types" },
  { label: "Emergency", href: "#emergency" },
  { label: "Insurance", href: "#insurance" },
  { label: "Why Us", href: "#why-us" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#0B0B0C]/95 backdrop-blur-md border-b border-[#D4AF37]/10 shadow-[0_4px_30px_rgba(0,0,0,0.5)]"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <a
              href="#"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="flex items-center gap-3 group"
            >
              <div className="relative w-10 h-10">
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
            </a>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className="text-gray-300 hover:text-[#D4AF37] text-sm font-medium tracking-wide transition-colors duration-200 relative group"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#D4AF37] group-hover:w-full transition-all duration-300" />
                </button>
              ))}
            </nav>

            {/* CTA */}
            <div className="hidden lg:flex items-center gap-4">
              <a
                href="tel:5196365844"
                className="flex items-center gap-2 text-[#D4AF37] text-sm font-semibold hover:text-[#F1D36B] transition-colors"
              >
                <Phone size={16} />
                519 636 5844
              </a>
              <button
                onClick={() => handleNavClick("#contact")}
                className="bg-[#D4AF37] hover:bg-[#F1D36B] text-[#0B0B0C] font-bold text-sm px-5 py-2.5 rounded-lg transition-all duration-200 hover:shadow-[0_0_20px_rgba(212,175,55,0.4)]"
              >
                Free Estimate
              </button>
            </div>

            {/* Mobile menu button */}
            <button
              className="lg:hidden text-white p-2"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed top-20 left-0 right-0 z-40 bg-[#121214]/98 backdrop-blur-md border-b border-[#D4AF37]/10 lg:hidden"
          >
            <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className="text-gray-300 hover:text-[#D4AF37] text-base font-medium py-2 text-left border-b border-white/5 transition-colors"
                >
                  {link.label}
                </button>
              ))}
              <div className="flex flex-col gap-3 pt-2">
                <a
                  href="tel:5196365844"
                  className="flex items-center gap-2 text-[#D4AF37] font-semibold"
                >
                  <Phone size={18} />
                  519 636 5844
                </a>
                <button
                  onClick={() => handleNavClick("#contact")}
                  className="bg-[#D4AF37] hover:bg-[#F1D36B] text-[#0B0B0C] font-bold py-3 px-6 rounded-lg transition-all text-center"
                >
                  Get Free Estimate
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
