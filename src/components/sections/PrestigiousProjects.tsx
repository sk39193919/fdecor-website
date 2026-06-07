"use client";

import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { useRef, useState } from "react";
import AnimatedHeading from "@/components/ui/AnimatedHeading";

const clients = [
  { name: "Taj Hotels",        detail: "Pan-India properties",  logo: "/images/Taj.png",         initials: "TAJ" },
  { name: "Jaypee Hotels",     detail: "Luxury hotel group",    logo: "/images/Jaypee.png",      initials: "JP"  },
  { name: "JW Marriott",       detail: "Nepal",                 logo: "/images/marriot.png",     initials: "JW"  },
  { name: "Indian Parliament", detail: "New Delhi",             logo: "/images/Parliament.png",  initials: "IP"  },
  { name: "PVR Cinemas",       detail: "Pan-India multiplexes", logo: "/images/pvr.jpg",         initials: "PVR" },
];

function ClientLogo({ logo, initials, name }: { logo: string; initials: string; name: string }) {
  const [errored, setErrored] = useState(false);

  if (errored) {
    return (
      <div
        className="w-14 h-14 rounded-full flex items-center justify-center"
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
      width={240}
      height={70}
      loading="lazy"
      style={{ height: "70px", width: "auto", objectFit: "contain" }}
      onError={() => setErrored(true)}
    />
  );
}

export default function PrestigiousProjects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="projects" className="section-wrapper relative py-24 px-6 overflow-hidden" style={{ background: "#0D0D0D" }} ref={ref}>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[220px] bg-[radial-gradient(ellipse,_#C9A84C0A_0%,_transparent_70%)]" />

      <div className="relative max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-gold text-xs tracking-[0.3em] uppercase font-sans mb-4">Our Legacy</p>
          <AnimatedHeading className="font-serif text-4xl sm:text-5xl text-cream">
            Prestigious Projects
          </AnimatedHeading>
          <div className="gold-divider mx-auto mt-6" />
          <p className="mt-6 text-cream-muted/70 font-sans text-sm max-w-lg mx-auto leading-relaxed">
            Trusted by India&apos;s most iconic institutions and hospitality brands for
            bespoke furnishing excellence.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {clients.map((client, i) => (
            <motion.div
              key={client.name}
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.65, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="group flex flex-col items-center text-center gap-5 cursor-default"
            >
              {/* White logo card */}
              <div
                className="w-full flex items-center justify-center transition-all duration-400 group-hover:shadow-[0_4px_24px_rgba(201,168,76,0.2)]"
                style={{
                  background: "#FFFFFF",
                  borderRadius: "8px",
                  padding: "20px",
                  border: "1px solid rgba(201,168,76,0.4)",
                  minHeight: "120px",
                }}
              >
                <ClientLogo logo={client.logo} initials={client.initials} name={client.name} />
              </div>

              {/* Text below white card */}
              <div className="flex flex-col gap-1.5">
                <h3
                  className="text-gold font-serif text-sm font-semibold tracking-widest uppercase"
                  style={{ fontVariant: "small-caps" }}
                >
                  {client.name}
                </h3>
                <p className="text-cream-muted/45 text-[10px] tracking-[0.2em] uppercase font-sans">
                  {client.detail}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
