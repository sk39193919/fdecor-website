"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const locations = [
  {
    city: "New Delhi",
    area: "Okhla",
    address: "F-89/14, 2nd Floor, Okhla Industrial Area Phase 1,\nNear ESIC Hospital,\nNew Delhi — 110020",
    badge: "Manufacturing Unit",
    badgeColor: "border-gold/50 text-gold bg-gold/5",
  },
  {
    city: "Gurugram",
    area: "Sector 59",
    address: "UG-09, Ground Floor,\nIreo City Centre, Sector-59,\nGurugram — 122011",
    badge: "Showroom",
    badgeColor: "border-gold/30 text-gold/80",
  },
  {
    city: "New Delhi",
    area: "Saket",
    address: "2nd Floor, MGF Metropolitan Mall,\nSaket,\nNew Delhi — 110017",
    badge: "Showroom",
    badgeColor: "border-gold/30 text-gold/80",
  },
];

const PinIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="1.5">
    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
    <circle cx="12" cy="9" r="2.5" />
  </svg>
);

export default function Locations() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="locations" className="below-fold section-wrapper relative bg-charcoal-2 py-24 px-6 overflow-hidden" ref={ref}>
      {/* Warm ambient */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[radial-gradient(ellipse,_#C9A84C07_0%,_transparent_70%)]" />

      <div className="relative max-w-7xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-gold text-xs tracking-[0.3em] uppercase font-sans mb-4">
            Find Us
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl text-cream">
            Our Locations
          </h2>
          <div className="gold-divider mx-auto mt-6" />
          <p className="mt-6 text-cream-muted/60 font-sans text-sm max-w-md mx-auto">
            One manufacturing unit and two prime showrooms across Delhi NCR — visit us to experience our collections in person.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {locations.map((loc, i) => (
            <motion.div
              key={loc.area}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="group relative border border-gold/15 hover:border-gold/50 hover:shadow-[0_0_30px_rgba(201,168,76,0.08)] transition-all duration-500 bg-charcoal-2 hover:bg-charcoal-3 p-10 flex flex-col gap-6 overflow-hidden"
            >
              {/* Background accent corner */}
              <div className="absolute top-0 right-0 w-28 h-28 bg-gold/[0.03] group-hover:bg-gold/[0.07] transition-colors duration-500 rounded-bl-full" />

              {/* Badge */}
              <span className={`inline-block self-start text-[10px] tracking-widest uppercase font-sans border px-3 py-1 ${loc.badgeColor}`}>
                {loc.badge}
              </span>

              {/* City */}
              <div>
                <h3 className="font-serif text-2xl text-cream group-hover:text-gold transition-colors duration-500">
                  {loc.area}
                </h3>
                <p className="text-cream-muted/50 text-xs tracking-widest uppercase font-sans mt-1">
                  {loc.city}
                </p>
              </div>

              {/* Divider */}
              <div className="h-px bg-gold/15 group-hover:bg-gold/35 transition-colors duration-500" />

              {/* Address */}
              <div className="flex items-start gap-3">
                <span className="text-gold/40 group-hover:text-gold/70 mt-0.5 shrink-0 transition-colors duration-500">
                  <PinIcon />
                </span>
                <p className="text-cream-muted/70 font-sans text-sm leading-relaxed whitespace-pre-line">
                  {loc.address}
                </p>
              </div>

              {/* Get directions link */}
              <a
                href="#contact"
                className="mt-auto text-gold/50 hover:text-gold text-xs tracking-widest uppercase font-sans transition-colors duration-300 flex items-center gap-2 group/link"
              >
                Get Directions
                <span className="transform translate-x-0 group-hover/link:translate-x-1 transition-transform duration-300">
                  →
                </span>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
