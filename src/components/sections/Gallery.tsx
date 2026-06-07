"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import AnimatedHeading from "@/components/ui/AnimatedHeading";

const photos = [
  "/images/work1.webp",
  "/images/work2.webp",
  "/images/work3.webp",
  "/images/work4.webp",
  "/images/work5.webp",
  "/images/work6.webp",
];
const TOTAL = photos.length;
const EXTENDED = [...photos, photos[0], photos[1], photos[2]];

function GallerySlide({ src, width, priority }: { src: string; width: string; priority?: boolean }) {
  return (
    <div className="flex-shrink-0 px-2" style={{ width }}>
      <div
        className="relative group overflow-hidden min-h-48 bg-charcoal-3"
        style={{ height: "300px" }}
      >
        {/* Photo via Next.js Image */}
        <Image
          src={src}
          alt="F Decor Furnishing interior"
          fill
          priority={priority}
          loading={priority ? "eager" : "lazy"}
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover object-center transition-transform duration-300 ease-out group-hover:scale-105 origin-center"
        />

        {/* Overlay */}
        <div className="absolute inset-0 z-10 bg-charcoal/20 group-hover:bg-charcoal/5 transition-colors duration-300" />
        {/* Gold border on hover */}
        <div className="absolute inset-0 z-10 border-2 border-transparent group-hover:border-gold/50 transition-colors duration-300 pointer-events-none" />

        {/* Bottom label on hover */}
        <div className="absolute inset-0 z-20 flex items-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="flex items-center gap-3">
            <div className="h-px w-5 bg-gold/80" />
            <span
              className="text-gold text-[10px] tracking-[0.3em] uppercase font-sans"
              style={{ textShadow: "0 1px 6px rgba(0,0,0,0.9)" }}
            >
              F Decor Furnishing
            </span>
          </div>
        </div>

        {/* Corner accents */}
        <div className="absolute top-2.5 left-2.5 w-4 h-4 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="absolute top-0 left-0 w-full h-px bg-gold/80" />
          <div className="absolute top-0 left-0 h-full w-px bg-gold/80" />
        </div>
        <div className="absolute bottom-2.5 right-2.5 w-4 h-4 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="absolute bottom-0 right-0 w-full h-px bg-gold/80" />
          <div className="absolute bottom-0 right-0 h-full w-px bg-gold/80" />
        </div>
      </div>
    </div>
  );
}

export default function Gallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  // Native IntersectionObserver — no framer-motion overhead
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const [current, setCurrent] = useState(0);
  const [perPage, setPerPage] = useState(3);
  const [transitionEnabled, setTransitionEnabled] = useState(true);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const update = () => setPerPage(window.innerWidth < 640 ? 1 : 3);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    if (current >= TOTAL) {
      const t = setTimeout(() => {
        setTransitionEnabled(false);
        setCurrent(0);
      }, 300);
      return () => clearTimeout(t);
    }
  }, [current]);

  useEffect(() => {
    if (!transitionEnabled) {
      const id = requestAnimationFrame(() =>
        requestAnimationFrame(() => setTransitionEnabled(true))
      );
      return () => cancelAnimationFrame(id);
    }
  }, [transitionEnabled]);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setCurrent((c) => c + 1), 3000);
    return () => clearInterval(id);
  }, [paused]);

  const advance = useCallback((dir: 1 | -1) => {
    setCurrent((c) => {
      const next = c + dir;
      if (next < 0) return TOTAL - 1;
      return next;
    });
    setTransitionEnabled(true);
  }, []);

  const activeDot = current % TOTAL;
  const itemWidth = `${100 / perPage}%`;

  return (
    <section
      className="below-fold section-wrapper bg-charcoal-2 py-28 px-6"
      ref={sectionRef}
      style={{ contain: "layout style paint" }}
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={false}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <p className="text-gold text-xs tracking-[0.3em] uppercase font-sans mb-4">Portfolio</p>
          <AnimatedHeading className="font-serif text-4xl sm:text-5xl text-cream">
            Our Work
          </AnimatedHeading>
          <div className="gold-divider mx-auto mt-6" />
          <p className="mt-5 text-cream-muted/60 font-sans text-sm max-w-lg mx-auto leading-relaxed">
            A selection of luxury interiors we have had the privilege to furnish —
            from five-star hotels to iconic institutional spaces.
          </p>
        </motion.div>

        {/* Carousel */}
        <div
          className="relative overflow-hidden"
          style={{ transform: "translateZ(0)" }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Track */}
          <div
            className="flex"
            style={{
              transform: `translateX(-${(current * 100) / perPage}%)`,
              transition: transitionEnabled
                ? "transform 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)"
                : "none",
              willChange: "transform",
            }}
          >
            {EXTENDED.map((src, i) => (
              <GallerySlide key={`${src}-${i}`} src={src} width={itemWidth} priority={i < 3} />
            ))}
          </div>

          {/* Prev arrow */}
          <button
            onClick={() => advance(-1)}
            className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 flex items-center justify-center border border-gold/40 bg-charcoal/70 backdrop-blur-sm text-gold hover:border-gold hover:bg-charcoal/90 transition-all duration-300"
            aria-label="Previous"
          >
            <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4" stroke="currentColor" strokeWidth="1.5">
              <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          {/* Next arrow */}
          <button
            onClick={() => advance(1)}
            className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 flex items-center justify-center border border-gold/40 bg-charcoal/70 backdrop-blur-sm text-gold hover:border-gold hover:bg-charcoal/90 transition-all duration-300"
            aria-label="Next"
          >
            <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4" stroke="currentColor" strokeWidth="1.5">
              <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        {/* Dot indicators */}
        <div className="flex justify-center items-center gap-2 mt-7">
          {photos.map((_, i) => (
            <button
              key={i}
              onClick={() => { setCurrent(i); setTransitionEnabled(true); }}
              aria-label={`Go to slide ${i + 1}`}
              className="rounded-full transition-all duration-300"
              style={{
                width: activeDot === i ? "20px" : "6px",
                height: "6px",
                background: activeDot === i ? "#C9A84C" : "rgba(201,168,76,0.3)",
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
