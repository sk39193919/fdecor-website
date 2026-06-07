"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import AnimatedHeading from "@/components/ui/AnimatedHeading";

const reasons = [
  {
    title: "Customised Manufacturing",
    description:
      "Every piece is crafted to your exact specifications — no off-the-shelf compromises. Tailored to your space, taste, and lifestyle.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-9 h-9" stroke="currentColor" strokeWidth="1.2">
        <path d="M20 4l4 8h8l-6.5 5 2.5 8L20 21l-8 4 2.5-8L8 12h8z" />
        <circle cx="20" cy="28" r="7" />
        <path d="M17 28l2 2 4-4" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    title: "Pan-India Reach",
    description:
      "From Mumbai multiplexes to Kathmandu hotels — our expertise and network span the entire subcontinent and beyond.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-9 h-9" stroke="currentColor" strokeWidth="1.2">
        <circle cx="20" cy="20" r="14" />
        <path d="M20 6c0 0-7 6-7 14s7 14 7 14" />
        <path d="M20 6c0 0 7 6 7 14s-7 14-7 14" />
        <path d="M6 20h28" />
        <path d="M8 13h24M8 27h24" />
      </svg>
    ),
  },
  {
    title: "Luxury Specialists",
    description:
      "Three decades of expertise in high-end furnishing for hospitality, institutional, and residential projects of the highest calibre.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-9 h-9" stroke="currentColor" strokeWidth="1.2">
        <path d="M20 6l3.5 7 7.5 1-5.5 5.5 1.3 7.5L20 24l-6.8 3-0.2 0 1.3-7.5L9 14l7.5-1z" />
        <path d="M14 30l6 4 6-4" />
        <path d="M20 34v-10" />
      </svg>
    ),
  },
  {
    title: "2 Showrooms + 1 Manufacturing Unit",
    description:
      "Visit our showrooms in Gurugram and Saket, or our manufacturing unit in Okhla — experience our craft firsthand.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-9 h-9" stroke="currentColor" strokeWidth="1.2">
        <path d="M20 4l14 8v16l-14 8-14-8V12z" />
        <path d="M6 12l14 8 14-8" />
        <path d="M20 20v12" />
        <circle cx="20" cy="16" r="3" />
      </svg>
    ),
  },
];

export default function WhyChooseUs() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="below-fold section-wrapper bg-charcoal py-24 px-6" ref={ref}>
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-gold text-xs tracking-[0.3em] uppercase font-sans mb-4">
            The F Decor Difference
          </p>
          <AnimatedHeading className="font-serif text-4xl sm:text-5xl text-cream">
            Why Choose Us
          </AnimatedHeading>
          <div className="gold-divider mx-auto mt-6" />
        </motion.div>

        {/* 3D flip grid — perspective on the parent container */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          style={{ perspective: "900px" }}
        >
          {reasons.map((reason, i) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, rotateY: 90 }}
              animate={inView ? { opacity: 1, rotateY: 0 } : {}}
              transition={{
                duration: 0.75,
                delay: i * 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group flex flex-col gap-5 p-8 border border-gold/10 hover:border-gold/40 transition-all duration-500 bg-charcoal hover:bg-charcoal-2"
              style={{ transformOrigin: "left center" }}
            >
              <div className="text-gold/40 group-hover:text-gold transition-colors duration-500">
                {reason.icon}
              </div>
              <div className="h-px w-8 bg-gold/20 group-hover:bg-gold/60 transition-all duration-500" />
              <h3 className="font-serif text-xl text-cream">{reason.title}</h3>
              <p className="text-cream-muted/60 font-sans text-sm leading-relaxed">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
