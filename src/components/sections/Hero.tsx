"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import FloatingParticles from "@/components/ui/FloatingParticles";

export default function Hero() {
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 800], ["0%", "25%"]);

  return (
    <section className="section-wrapper relative min-h-screen flex items-center justify-center overflow-hidden bg-charcoal">
      {/* Parallax background */}
      <motion.div className="absolute inset-0 scale-[1.3] origin-center" style={{ y: bgY }}>
        <Image
          src="/images/DSC08518.jpg.jpeg"
          alt="Luxury furnished interior"
          fill
          priority
          quality={90}
          className="object-cover object-center"
          sizes="100vw"
          placeholder="blur"
          blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFAABAAAAAAAAAAAAAAAAAAAACf/EABQQAQAAAAAAAAAAAAAAAAAAAAD/xAAUAQEAAAAAAAAAAAAAAAAAAAAA/8QAFBEBAAAAAAAAAAAAAAAAAAAAAP/aAAwDAQACEQMRAD8AJQAB/9k="
        />
      </motion.div>

      {/* Overlays */}
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(to top, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.55) 45%, rgba(0,0,0,0.35) 100%)" }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_65%_55%_at_50%_42%,_#C9A84C18_0%,_transparent_70%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_35%,_rgba(0,0,0,0.6)_100%)]" />

      {/* Floating gold particles */}
      <FloatingParticles />

      {/* Decorative vertical lines */}
      <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gold/30 to-transparent hidden lg:block" style={{ zIndex: 2 }} />
      <div className="absolute right-8 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gold/30 to-transparent hidden lg:block" style={{ zIndex: 2 }} />

      <div className="relative max-w-5xl mx-auto px-6 text-center" style={{ zIndex: 2 }}>
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex items-center justify-center gap-4 mb-8"
        >
          <span className="h-px w-16 bg-gold/70" />
          <span
            className="text-gold text-xs tracking-[0.35em] uppercase font-sans"
            style={{ textShadow: "0 1px 8px rgba(0,0,0,0.9)" }}
          >
            Premium Luxury Furnishing
          </span>
          <span className="h-px w-16 bg-gold/70" />
        </motion.div>

        {/* Headline — per-word animation */}
        <h1 className="font-serif text-6xl sm:text-7xl md:text-8xl lg:text-[106px] leading-[1.05] tracking-tight">
          {/* "Crafting" — fades in from top */}
          <span className="block">
            <motion.span
              className="inline-block text-white"
              initial={{ opacity: 0, y: -50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
              style={{ textShadow: "0 2px 20px rgba(0,0,0,0.8)" }}
            >
              Crafting
            </motion.span>
          </span>

          {/* "Luxury" slides from left · "Spaces" slides from right */}
          <span className="block">
            <motion.span
              className="inline-block"
              initial={{ opacity: 0, x: -70 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.75, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
              style={{
                background: "linear-gradient(135deg, #E8D08A 0%, #C9A84C 45%, #A8882F 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                filter: "drop-shadow(0 2px 12px rgba(0,0,0,0.8))",
              }}
            >
              Luxury
            </motion.span>
            {" "}
            <motion.span
              className="inline-block text-white"
              initial={{ opacity: 0, x: 70 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.75, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
              style={{ textShadow: "0 2px 20px rgba(0,0,0,0.8)" }}
            >
              Spaces
            </motion.span>
          </span>
        </h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.4 }}
          className="mt-7 text-white/90 text-base sm:text-lg font-sans tracking-[0.35em] uppercase"
          style={{ textShadow: "0 2px 12px rgba(0,0,0,0.85)" }}
        >
          Live Beautiful
        </motion.p>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.6 }}
          className="mt-5 text-white/75 text-sm sm:text-base font-sans max-w-xl mx-auto leading-relaxed"
          style={{ textShadow: "0 1px 10px rgba(0,0,0,0.9)" }}
        >
          Bespoke furnishing solutions trusted by India&apos;s finest hospitality brands,
          institutions, and discerning homeowners.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.9 }}
          className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#services"
            className="bg-gold text-charcoal px-10 py-4 text-xs tracking-widest uppercase font-sans font-bold hover:bg-gold-light shadow-[0_4px_24px_rgba(201,168,76,0.35)] hover:shadow-[0_6px_32px_rgba(201,168,76,0.55)] transition-all duration-300"
          >
            Explore Services
          </a>
          <a
            href="#contact"
            className="border border-gold/70 text-white px-10 py-4 text-xs tracking-widest uppercase font-sans hover:border-gold hover:text-gold backdrop-blur-sm transition-all duration-300"
            style={{ textShadow: "0 1px 8px rgba(0,0,0,0.6)" }}
          >
            Get in Touch
          </a>
        </motion.div>

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2.3 }}
          className="mt-20 flex flex-col items-center gap-2"
        >
          <span className="text-gold/50 text-[10px] tracking-[0.4em] uppercase font-sans">Scroll</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="w-px h-10 bg-gradient-to-b from-gold/60 to-transparent"
          />
        </motion.div>
      </div>
    </section>
  );
}
