"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Send,
  CheckCircle,
  AlertCircle,
  User,
  Phone,
  Mail,
  MessageSquare,
  ChevronDown,
} from "lucide-react";

const serviceOptions = [
  "Roof Installation",
  "Roof Replacement",
  "Roof Repair",
  "Flat Roof Services",
  "Skylight Services",
  "Metal Roofing",
  "Emergency Roof Repair",
  "Roof Inspection",
  "Insurance Roofing",
  "Other",
];

interface FormData {
  fullName: string;
  phone: string;
  email: string;
  service: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  service?: string;
  message?: string;
}

function validate(data: FormData): FormErrors {
  const errors: FormErrors = {};
  if (!data.fullName.trim()) errors.fullName = "Full name is required";
  if (!data.phone.trim()) errors.phone = "Phone number is required";
  else if (!/^[\d\s\-\+\(\)]{7,20}$/.test(data.phone.trim()))
    errors.phone = "Enter a valid phone number";
  if (!data.email.trim()) errors.email = "Email is required";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
    errors.email = "Enter a valid email address";
  if (!data.service) errors.service = "Please select a service";
  if (!data.message.trim())
    errors.message = "Please briefly describe your project";
  return errors;
}

type FieldName = keyof FormData;

interface InputProps {
  label: string;
  id: FieldName;
  type?: string;
  placeholder: string;
  icon: React.ComponentType<{ size: number; className?: string }>;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  touched: boolean;
}

function FormInput({
  label,
  id,
  type = "text",
  placeholder,
  icon: Icon,
  value,
  onChange,
  error,
  touched,
}: InputProps) {
  const hasError = touched && error;
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold text-gray-300">
        {label}
      </label>
      <div className="relative">
        <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
          <Icon
            size={16}
            className={hasError ? "text-red-400" : "text-gray-500"}
          />
        </div>
        <input
          id={id}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={`w-full bg-[#0B0B0C] border rounded-xl pl-11 pr-4 py-3.5 text-white text-sm placeholder-gray-600 outline-none transition-all duration-200
            ${
              hasError
                ? "border-red-500/60 focus:border-red-500"
                : "border-white/8 focus:border-[#D4AF37]/60 focus:shadow-[0_0_0_3px_rgba(212,175,55,0.08)]"
            }`}
        />
      </div>
      <AnimatePresence>
        {hasError && (
          <motion.p
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="text-red-400 text-xs flex items-center gap-1"
          >
            <AlertCircle size={12} /> {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ContactFormSection() {
  const [form, setForm] = useState<FormData>({
    fullName: "",
    phone: "",
    email: "",
    service: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<FieldName, boolean>>({
    fullName: false,
    phone: false,
    email: false,
    service: false,
    message: false,
  });
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange =
    (field: FieldName) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >,
    ) => {
      const value = e.target.value;
      setForm((prev) => ({ ...prev, [field]: value }));
      setTouched((prev) => ({ ...prev, [field]: true }));
      const newErrors = validate({ ...form, [field]: value });
      setErrors(newErrors);
    };

  const handleBlur = (field: FieldName) => () => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors(validate(form));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const allTouched = Object.keys(form).reduce(
      (a, k) => ({ ...a, [k]: true }),
      {} as Record<FieldName, boolean>,
    );
    setTouched(allTouched);
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) {
        setStatus("success");
        setForm({
          fullName: "",
          phone: "",
          email: "",
          service: "",
          message: "",
        });
        setTouched({
          fullName: false,
          phone: false,
          email: false,
          service: false,
          message: false,
        });
      } else {
        setStatus("error");
        setErrorMsg(data.message || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please check your connection and try again.");
    }
  };

  return (
    <section
      id="contact"
      className="py-28 bg-[#0B0B0C] relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent" />
      <div className="absolute top-1/3 left-0 w-[400px] h-[400px] bg-[#D4AF37]/4 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-5 gap-14 items-start">
          {/* Left column — info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-2"
          >
            <span className="text-[#D4AF37] text-xs font-bold tracking-[0.25em] uppercase block mb-4">
              Get in Touch
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-5 leading-tight">
              Request a <span className="gold-gradient">Free Estimate</span>
            </h2>
            <p className="text-gray-400 leading-relaxed mb-10">
              Tell us about your roofing needs and our team will contact you
              shortly with a free, no-obligation estimate.
            </p>

            <div className="flex flex-col gap-5">
              <a
                href="tel:5196365844"
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 bg-[#D4AF37]/10 border border-[#D4AF37]/20 rounded-xl flex items-center justify-center group-hover:bg-[#D4AF37]/20 transition-colors">
                  <Phone size={20} className="text-[#D4AF37]" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">
                    Call Us
                  </p>
                  <p className="text-white font-semibold">519 636 5844</p>
                  <p className="text-gray-400 text-sm">226 984 7796</p>
                </div>
              </a>

              <a
                href="mailto:Infcompassroofing@gmail.com"
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 bg-[#D4AF37]/10 border border-[#D4AF37]/20 rounded-xl flex items-center justify-center group-hover:bg-[#D4AF37]/20 transition-colors">
                  <Mail size={20} className="text-[#D4AF37]" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">
                    Email Us
                  </p>
                  <p className="text-white font-semibold text-sm">
                    Infcompassroofing@gmail.com
                  </p>
                  <p className="text-gray-400 text-sm">
                    compassroofing02@gmail.com
                  </p>
                </div>
              </a>
            </div>

            <div className="mt-8 bg-[#1A1A1D] border border-[#D4AF37]/15 rounded-xl p-5">
              <p className="text-[#D4AF37] text-xs font-bold tracking-widest uppercase mb-2">
                Response Time
              </p>
              <p className="text-white font-semibold text-lg">15–30 minutes</p>
              <p className="text-gray-400 text-sm mt-1">
                We usually respond within 15–30 minutes during business hours.
                For emergencies, call us directly.
              </p>
            </div>
          </motion.div>

          {/* Right column — form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-3"
          >
            <div className="bg-[#1A1A1D] border border-white/6 rounded-3xl p-8 lg:p-10 shadow-[0_20px_60px_rgba(0,0,0,0.4)]">
              <AnimatePresence mode="wait">
                {status === "success" ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center text-center py-12 gap-5"
                  >
                    <div className="w-20 h-20 bg-[#D4AF37]/15 border border-[#D4AF37]/30 rounded-full flex items-center justify-center">
                      <CheckCircle size={36} className="text-[#D4AF37]" />
                    </div>
                    <h3 className="text-2xl font-black text-white">
                      Request Sent!
                    </h3>
                    <p className="text-gray-400 leading-relaxed max-w-sm">
                      Thank you! Your request has been received. Our team will
                      contact you shortly — usually within 15–30 minutes.
                    </p>
                    <button
                      onClick={() => setStatus("idle")}
                      className="mt-2 text-[#D4AF37] text-sm font-semibold hover:underline"
                    >
                      Send another request
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 1 }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="flex flex-col gap-5"
                  >
                    <div className="grid sm:grid-cols-2 gap-5">
                      <FormInput
                        label="Full Name"
                        id="fullName"
                        placeholder="John Smith"
                        icon={User}
                        value={form.fullName}
                        onChange={handleChange("fullName")}
                        error={errors.fullName}
                        touched={touched.fullName}
                      />
                      <FormInput
                        label="Phone Number"
                        id="phone"
                        type="tel"
                        placeholder="519 636 5844"
                        icon={Phone}
                        value={form.phone}
                        onChange={handleChange("phone")}
                        error={errors.phone}
                        touched={touched.phone}
                      />
                    </div>

                    <FormInput
                      label="Email Address"
                      id="email"
                      type="email"
                      placeholder="you@example.com"
                      icon={Mail}
                      value={form.email}
                      onChange={handleChange("email")}
                      error={errors.email}
                      touched={touched.email}
                    />

                    {/* Service dropdown */}
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="service"
                        className="text-sm font-semibold text-gray-300"
                      >
                        Select Service
                      </label>
                      <div className="relative">
                        <select
                          id="service"
                          value={form.service}
                          onChange={
                            handleChange(
                              "service",
                            ) as unknown as React.ChangeEventHandler<HTMLSelectElement>
                          }
                          onBlur={handleBlur("service")}
                          className={`w-full bg-[#0B0B0C] border rounded-xl pl-4 pr-10 py-3.5 text-sm outline-none transition-all duration-200 appearance-none cursor-pointer
                            ${
                              touched.service && errors.service
                                ? "border-red-500/60 text-gray-500"
                                : form.service
                                  ? "border-white/8 text-white"
                                  : "border-white/8 text-gray-600"
                            }
                            focus:border-[#D4AF37]/60 focus:shadow-[0_0_0_3px_rgba(212,175,55,0.08)]`}
                        >
                          <option value="" disabled>
                            — Select a service —
                          </option>
                          {serviceOptions.map((opt) => (
                            <option
                              key={opt}
                              value={opt}
                              className="bg-[#1A1A1D] text-white"
                            >
                              {opt}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          size={16}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"
                        />
                      </div>
                      <AnimatePresence>
                        {touched.service && errors.service && (
                          <motion.p
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="text-red-400 text-xs flex items-center gap-1"
                          >
                            <AlertCircle size={12} /> {errors.service}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Message */}
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="message"
                        className="text-sm font-semibold text-gray-300"
                      >
                        Message
                      </label>
                      <div className="relative">
                        <div className="absolute left-4 top-4 pointer-events-none">
                          <MessageSquare
                            size={16}
                            className={
                              touched.message && errors.message
                                ? "text-red-400"
                                : "text-gray-500"
                            }
                          />
                        </div>
                        <textarea
                          id="message"
                          rows={4}
                          placeholder="Describe your roofing needs..."
                          value={form.message}
                          onChange={
                            handleChange(
                              "message",
                            ) as unknown as React.ChangeEventHandler<HTMLTextAreaElement>
                          }
                          onBlur={handleBlur("message")}
                          className={`w-full bg-[#0B0B0C] border rounded-xl pl-11 pr-4 py-3.5 text-white text-sm placeholder-gray-600 outline-none transition-all duration-200 resize-none
                            ${
                              touched.message && errors.message
                                ? "border-red-500/60 focus:border-red-500"
                                : "border-white/8 focus:border-[#D4AF37]/60 focus:shadow-[0_0_0_3px_rgba(212,175,55,0.08)]"
                            }`}
                        />
                      </div>
                      <AnimatePresence>
                        {touched.message && errors.message && (
                          <motion.p
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="text-red-400 text-xs flex items-center gap-1"
                          >
                            <AlertCircle size={12} /> {errors.message}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Server error */}
                    <AnimatePresence>
                      {status === "error" && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="flex items-center gap-2 bg-red-500/10 border border-red-500/30 rounded-xl p-4 text-red-400 text-sm"
                        >
                          <AlertCircle size={16} />
                          {errorMsg}
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <button
                      type="submit"
                      disabled={status === "loading"}
                      className="group flex items-center justify-center gap-2 bg-[#D4AF37] hover:bg-[#F1D36B] disabled:opacity-60 disabled:cursor-not-allowed text-[#0B0B0C] font-black text-base px-8 py-4 rounded-xl transition-all hover:shadow-[0_0_30px_rgba(212,175,55,0.4)] hover:scale-[1.01] mt-1"
                    >
                      {status === "loading" ? (
                        <>
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{
                              duration: 1,
                              repeat: Infinity,
                              ease: "linear",
                            }}
                            className="w-5 h-5 border-2 border-[#0B0B0C]/30 border-t-[#0B0B0C] rounded-full"
                          />
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Request
                          <Send
                            size={17}
                            className="group-hover:translate-x-0.5 transition-transform"
                          />
                        </>
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
