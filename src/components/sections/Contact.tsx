"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const SERVICES = [
  "Furnishing Fabric & Upholstery",
  "Curtains & Blinds",
  "Wallpapers",
  "Wooden Floorings",
  "Mattress",
  "Skylight Blinds",
  "Other",
];

const inputClass =
  "w-full bg-[#1A1A1A] border border-gold/20 focus:border-gold text-cream font-sans text-sm px-4 py-3.5 outline-none transition-colors duration-300 placeholder:text-cream-muted/30";

const labelClass = "block text-gold/70 text-[10px] tracking-widest uppercase font-sans mb-2";

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "", phone: "", email: "", city: "", service: "", message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="below-fold section-wrapper relative bg-charcoal py-28 px-6 overflow-hidden" ref={ref}>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#C9A84C0A_0%,_transparent_70%)]" />

      <div className="relative max-w-6xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-gold text-xs tracking-[0.3em] uppercase font-sans mb-4">Reach Out</p>
          <h2 className="font-serif text-4xl sm:text-5xl text-cream">Send an Enquiry</h2>
          <div className="gold-divider mx-auto mt-6" />
          <p className="mt-6 text-cream-muted/60 font-sans text-sm max-w-md mx-auto leading-relaxed">
            Ready to transform your space? Share your requirements and our luxury
            furnishing consultants will get back to you within 24 hours.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* ── Form (3/5 width) ── */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-3"
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="border border-gold/30 bg-[#1A1A1A] p-12 flex flex-col items-center text-center gap-6 h-full justify-center"
              >
                {/* Checkmark */}
                <div className="w-16 h-16 rounded-full border border-gold/50 flex items-center justify-center">
                  <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7" stroke="#C9A84C" strokeWidth="1.5">
                    <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3 className="font-serif text-2xl text-gold">Thank You!</h3>
                <p className="text-cream/70 font-sans text-sm leading-relaxed max-w-xs">
                  We&apos;ll get back to you within 24 hours. For urgent queries, call us directly.
                </p>
                <button
                  onClick={() => { setSubmitted(false); setForm({ name: "", phone: "", email: "", city: "", service: "", message: "" }); }}
                  className="text-gold/60 hover:text-gold text-xs tracking-widest uppercase font-sans transition-colors duration-300 mt-2"
                >
                  Submit Another Enquiry →
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                {/* Row 1: Name + Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className={labelClass}>Full Name *</label>
                    <input
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="Your full name"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Phone Number *</label>
                    <input
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      required
                      type="tel"
                      placeholder="+91 98XXX XXXXX"
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* Row 2: Email + City */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className={labelClass}>Email Address *</label>
                    <input
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      type="email"
                      placeholder="you@example.com"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>City</label>
                    <input
                      name="city"
                      value={form.city}
                      onChange={handleChange}
                      placeholder="New Delhi, Mumbai..."
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* Service dropdown */}
                <div>
                  <label className={labelClass}>Service Interested In</label>
                  <select
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    className={`${inputClass} appearance-none cursor-pointer`}
                    style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%23C9A84C'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M19 9l-7 7-7-7'/%3E%3C/svg%3E\")", backgroundRepeat: "no-repeat", backgroundPosition: "right 12px center", backgroundSize: "16px" }}
                  >
                    <option value="" className="bg-charcoal">Select a service...</option>
                    {SERVICES.map((s) => (
                      <option key={s} value={s} className="bg-charcoal">{s}</option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label className={labelClass}>Message</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={5}
                    placeholder="Describe your project, space size, timeline, or any specific requirements..."
                    className={`${inputClass} resize-none`}
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="self-start bg-gold text-charcoal px-10 py-4 text-xs tracking-widest uppercase font-sans font-bold hover:bg-gold-light shadow-[0_4px_20px_rgba(201,168,76,0.3)] hover:shadow-[0_6px_30px_rgba(201,168,76,0.5)] transition-all duration-300 mt-2"
                >
                  Send Enquiry
                </button>
              </form>
            )}
          </motion.div>

          {/* ── Contact details (2/5 width) ── */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="lg:col-span-2 flex flex-col gap-8"
          >
            <div className="border border-gold/15 bg-[#1A1A1A] p-8 flex flex-col gap-7">
              <div>
                <p className="text-gold text-xs tracking-[0.3em] uppercase font-sans mb-3">
                  Direct Contact
                </p>
                <div className="h-px w-8 bg-gold/40" />
              </div>

              {[
                { label: "Contact Person", value: "Swapnil Saraf", href: null },
                { label: "Mobile", value: "+91-9810483123", href: "tel:+919810483123" },
                { label: "Landline", value: "011-47028215", href: "tel:01147028215" },
                { label: "Email", value: "sarahomefashion@gmail.com", href: "mailto:sarahomefashion@gmail.com" },
                { label: "Website", value: "www.fdecor.co.in", href: "http://www.fdecor.co.in" },
              ].map((item) => (
                <div key={item.label} className="flex flex-col gap-1">
                  <span className="text-gold/55 text-[10px] tracking-widest uppercase font-sans">
                    {item.label}
                  </span>
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="text-cream font-serif text-base hover:text-gold transition-colors duration-300 break-all"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <span className="text-cream font-serif text-base">{item.value}</span>
                  )}
                </div>
              ))}
            </div>

            <div className="border border-gold/10 p-6 text-center bg-[#1A1A1A]">
              <p className="text-cream-muted/50 font-sans text-xs leading-relaxed tracking-wide">
                Available Monday – Saturday
                <br />
                <span className="text-gold/60">10:00 AM – 7:00 PM</span>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
