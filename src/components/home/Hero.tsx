"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Phone, ChevronDown } from "lucide-react";
import SmartImage from "@/components/ui/SmartImage";
import { images } from "@/data/images";
import { siteConfig } from "@/data/site";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);

  return (
    <section
      ref={sectionRef}
      className="relative flex h-[100svh] min-h-[640px] w-full items-center justify-center overflow-hidden bg-[var(--color-secondary)]"
    >
      <div className="absolute inset-0 overflow-hidden">
        <motion.div style={{ y }} className="absolute -top-[12%] inset-x-0 h-[130%]">
          <motion.div
            className="absolute inset-0"
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
          >
            <SmartImage slot={images.hero} priority sizes="100vw" position="50% 38%" />
          </motion.div>
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/35 to-black/80" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 text-center">
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="mb-6 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.3em] text-white backdrop-blur-sm"
        >
          A Riverside Sanctuary &middot; {siteConfig.location}
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.7 }}
          className="font-display text-4xl font-semibold leading-[1.1] text-white text-balance sm:text-6xl lg:text-7xl"
        >
          Where the River
          <br />
          Meets <span className="text-[var(--color-accent-light)]">Adventure</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.7 }}
          className="mt-6 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg"
        >
          Sunlit waters, spirited adventure and unhurried hospitality converge in the hills
          of Arunachal Pradesh — an escape shaped for the moments you carry home with you.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.7 }}
          className="mt-9 flex flex-col items-center gap-4 sm:flex-row"
        >
          <Link
            href="/contact"
            className="group flex items-center gap-2 rounded-full bg-[var(--color-accent)] px-8 py-3.5 text-sm font-semibold text-white shadow-xl transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-[var(--color-accent-dark)] hover:shadow-2xl active:scale-95"
          >
            Reserve Your Escape
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
          <a
            href={`tel:${siteConfig.contact.phoneRaw}`}
            className="group flex items-center gap-2 rounded-full border border-white/40 bg-white/5 px-8 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-white/15 active:scale-95"
          >
            <Phone className="h-4 w-4" />
            Call Our Team
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-white/70 animate-[float_3s_ease-in-out_infinite]"
      >
        <ChevronDown className="h-6 w-6" />
      </motion.div>
    </section>
  );
}
