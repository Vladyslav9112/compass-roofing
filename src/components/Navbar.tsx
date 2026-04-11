"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Menu, X, ChevronDown, Mail } from "lucide-react";

const FACEBOOK_URL = "https://www.facebook.com/compassroofing.ontario/";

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
  const [callOpen, setCallOpen] = useState(false);
  const callRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (callRef.current && !callRef.current.contains(e.target as Node)) {
        setCallOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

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
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#D4AF37] group-hover:w-full transition-all duration-300" />
                </button>
              ))}
            </nav>

            {/* CTA */}
            <div className="hidden lg:flex items-center gap-4">
              {/* Facebook */}
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="text-gray-400 hover:text-[#D4AF37] transition-colors"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-5 h-5"
                >
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987H7.898V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                </svg>
              </a>
              {/* Phone dropdown */}
              <div className="relative" ref={callRef}>
                <button
                  onClick={() => setCallOpen((v) => !v)}
                  className="flex items-center gap-2 text-[#D4AF37] text-sm font-semibold hover:text-[#F1D36B] transition-colors"
                >
                  <Phone size={16} />
                  519 636 5844
                  <ChevronDown
                    size={14}
                    className={`transition-transform duration-200 ${callOpen ? "rotate-180" : ""}`}
                  />
                </button>
                <AnimatePresence>
                  {callOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -6, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -6, scale: 0.97 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 top-full mt-3 bg-[#1A1A1D] border border-[#D4AF37]/20 rounded-xl shadow-[0_8px_32px_rgba(0,0,0,0.5)] p-4 flex flex-col gap-3 z-50 min-w-57.5"
                    >
                      <a
                        href="tel:5196365844"
                        className="flex items-center gap-2.5 text-white hover:text-[#D4AF37] transition-colors text-sm font-semibold"
                      >
                        <Phone size={14} className="text-[#D4AF37] shrink-0" />{" "}
                        519 636 5844
                      </a>
                      <a
                        href="tel:2269847796"
                        className="flex items-center gap-2.5 text-white hover:text-[#D4AF37] transition-colors text-sm font-semibold"
                      >
                        <Phone size={14} className="text-[#D4AF37] shrink-0" />{" "}
                        226 984 7796
                      </a>
                      <div className="border-t border-white/8 pt-2.5 mt-0.5">
                        <a
                          href="mailto:Infcompassroofing@gmail.com"
                          className="flex items-center gap-2.5 text-gray-400 hover:text-[#D4AF37] transition-colors text-xs"
                        >
                          <Mail size={12} className="text-[#D4AF37] shrink-0" />{" "}
                          Infcompassroofing@gmail.com
                        </a>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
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
                <a
                  href="tel:2269847796"
                  className="flex items-center gap-2 text-[#D4AF37] font-semibold"
                >
                  <Phone size={18} />
                  226 984 7796
                </a>
                <a
                  href="mailto:Infcompassroofing@gmail.com"
                  className="flex items-center gap-2 text-gray-400 text-sm"
                >
                  <Mail size={15} className="text-[#D4AF37]" />
                  Infcompassroofing@gmail.com
                </a>
                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-gray-400 text-sm hover:text-[#D4AF37] transition-colors"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-4 h-4 text-[#D4AF37]"
                  >
                    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987H7.898V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                  </svg>
                  Facebook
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
