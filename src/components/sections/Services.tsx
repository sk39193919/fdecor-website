"use client";

import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import AnimatedHeading from "@/components/ui/AnimatedHeading";

const services = [
  {
    title: "Furnishing Fabric & Upholstery",
    description: "Premium fabrics and expert upholstery for sofas, chairs, headboards, and all soft furnishings.",
    localImage: "/images/fabric.webp",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8" stroke="currentColor" strokeWidth="1.2">
        <rect x="4" y="16" width="32" height="14" rx="3" />
        <path d="M4 22h32" />
        <path d="M10 16V12a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4" />
        <circle cx="9" cy="30" r="2" fill="currentColor" stroke="none" />
        <circle cx="31" cy="30" r="2" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    title: "Curtains & Blinds",
    description: "Motorized, customised, and dry-cleaning services for all window treatments — from sheer drapes to blackout blinds.",
    localImage: "/images/curtains.webp",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8" stroke="currentColor" strokeWidth="1.2">
        <rect x="4" y="6" width="32" height="3" rx="1" />
        <path d="M12 9v22M20 9v22M28 9v22" />
        <path d="M8 9c0 6 4 8 4 14M16 9c0 6 4 8 4 14M24 9c0 6 4 8 4 14" />
        <line x1="4" y1="31" x2="36" y2="31" strokeDasharray="2 2" />
      </svg>
    ),
  },
  {
    title: "Wallpapers",
    description: "Luxury wallpaper installation in hundreds of textures, patterns, and finishes to transform any interior.",
    localImage: "/images/wallpaper.webp",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8" stroke="currentColor" strokeWidth="1.2">
        <rect x="5" y="5" width="30" height="30" rx="2" />
        <path d="M5 14h30M5 23h30M14 5v30M23 5v30" strokeDasharray="3 3" />
        <rect x="15" y="15" width="10" height="10" />
      </svg>
    ),
  },
  {
    title: "Wooden Floorings",
    description: "Engineered and solid hardwood flooring installation with a range of species, stains, and finishes.",
    localImage: "/images/flooring.webp",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8" stroke="currentColor" strokeWidth="1.2">
        <rect x="4" y="8" width="32" height="6" rx="1" />
        <rect x="4" y="17" width="32" height="6" rx="1" />
        <rect x="4" y="26" width="32" height="6" rx="1" />
        <line x1="20" y1="8" x2="20" y2="14" />
        <line x1="13" y1="17" x2="13" y2="23" />
        <line x1="27" y1="26" x2="27" y2="32" />
      </svg>
    ),
  },
  {
    title: "Mattress",
    description: "Luxury mattress solutions tailored for hospitality and residential needs — comfort engineered to perfection.",
    localImage: "/images/mattress.webp",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8" stroke="currentColor" strokeWidth="1.2">
        <rect x="4" y="14" width="32" height="16" rx="2" />
        <path d="M4 22h32" />
        <path d="M10 18h4M26 18h4M10 26h4M26 26h4" />
        <rect x="6" y="10" width="28" height="4" rx="1" />
      </svg>
    ),
  },
  {
    title: "Skylight Blinds",
    description: "Specialised blinds engineered for skylights and roof windows — controlling light and heat with elegance.",
    localImage: "/images/Skylight.webp",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8" stroke="currentColor" strokeWidth="1.2">
        <rect x="6" y="6" width="28" height="28" rx="2" />
        <path d="M6 14h28M6 22h28M6 30h28" />
        <path d="M20 6L34 20M20 6L6 20" strokeDasharray="2 2" />
        <circle cx="20" cy="6" r="2.5" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
];

type Service = typeof services[0];

function ServiceCard({ service, i, inView }: { service: Service; i: number; inView: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: i * 0.1 }}
      className="group relative overflow-hidden section-wrapper min-h-64 bg-charcoal-3"
      style={{ height: "360px" }}
    >
      {/* Background image — Next.js Image with fill */}
      <Image
        src={service.localImage}
        alt={service.title}
        fill
        loading="lazy"
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110 origin-center"
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-charcoal/95 via-charcoal/65 to-charcoal/35 group-hover:from-charcoal/90 group-hover:via-charcoal/55 transition-all duration-500" />

      {/* Gold border on hover */}
      <div className="absolute inset-0 z-10 border border-transparent group-hover:border-gold/40 transition-colors duration-500 pointer-events-none" />

      {/* Content */}
      <div className="relative z-20 p-8 h-full flex flex-col justify-end gap-4">
        <div className="text-gold/70 group-hover:text-gold transition-colors duration-500">
          {service.icon}
        </div>
        <h3 className="font-serif text-xl text-cream group-hover:text-gold transition-colors duration-500 leading-snug">
          {service.title}
        </h3>
        <p className="text-cream/65 font-sans text-sm leading-relaxed">
          {service.description}
        </p>
        <div className="h-px w-0 group-hover:w-full bg-gradient-to-r from-gold/70 to-transparent transition-all duration-700" />
      </div>
    </motion.div>
  );
}

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="services" className="below-fold section-wrapper bg-charcoal py-28 px-6" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-gold text-xs tracking-[0.3em] uppercase font-sans mb-4">What We Offer</p>
          <AnimatedHeading className="font-serif text-4xl sm:text-5xl text-cream">Our Services</AnimatedHeading>
          <div className="gold-divider mx-auto mt-6" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} i={i} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}
