"use client";

import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { useRef, useState } from "react";
import AnimatedHeading from "@/components/ui/AnimatedHeading";

const partners = [
  { name: "D'Decor",       subtitle: "Luxury Fabrics",     logo: "/images/ddecor.png",        initials: "DD" },
  { name: "Asian Paints",  subtitle: "Wall Décor",          logo: "/images/asianpaints.png",   initials: "AP" },
  { name: "HunterDouglas", subtitle: "Window Fashions",     logo: "/images/Hunterdouglas.png", initials: "HD" },
  { name: "Somfy",         subtitle: "Motorized Systems",   logo: "/images/Somfy.png",         initials: "SO" },
];

function PartnerLogo({ logo, initials, name }: { logo: string; initials: string; name: string }) {
  const [errored, setErrored] = useState(false);

  if (errored) {
    return (
      <div
        className="w-12 h-12 rounded-full flex items-center justify-center"
        style={{ border: "1px solid rgba(201,168,76,0.5)" }}
        aria-hidden="true"
      >
        <span className="text-gold font-serif text-sm font-bold tracking-wider">{initials}</span>
      </div>
    );
  }

  return (
    <Image
      src={logo}
      alt={name}
      width={200}
      height={50}
      loading="lazy"
      style={{ height: "50px", width: "auto", objectFit: "contain" }}
      onError={() => setErrored(true)}
    />
  );
}

export default function BrandPartners() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="partners" className="below-fold section-wrapper relative py-24 px-6 overflow-hidden" style={{ background: "#0D0D0D" }} ref={ref}>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#C9A84C08_0%,_transparent_65%)]" />

      <div className="relative max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <p className="text-gold text-xs tracking-[0.3em] uppercase font-sans mb-4">Authorised Partners</p>
          <AnimatedHeading className="font-serif text-3xl sm:text-4xl text-cream">Our Brand Partners</AnimatedHeading>
          <div className="gold-divider mx-auto mt-5" />
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {partners.map((partner, i) => (
            <motion.div
              key={partner.name}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group flex flex-col items-center gap-5 cursor-default"
            >
              {/* White logo card */}
              <div
                className="w-full flex items-center justify-center transition-all duration-400 group-hover:shadow-[0_4px_24px_rgba(201,168,76,0.15)]"
                style={{
                  background: "#FFFFFF",
                  borderRadius: "8px",
                  padding: "20px",
                  border: "1px solid rgba(201,168,76,0.4)",
                  minHeight: "100px",
                }}
              >
                <PartnerLogo logo={partner.logo} initials={partner.initials} name={partner.name} />
              </div>

              {/* Text below white card */}
              <div className="text-center">
                <p className="text-cream font-serif text-base group-hover:text-gold transition-colors duration-400">
                  {partner.name}
                </p>
                <p className="text-cream-muted/40 text-[10px] tracking-widest uppercase font-sans mt-1 group-hover:text-cream-muted/70 transition-colors duration-400">
                  {partner.subtitle}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
