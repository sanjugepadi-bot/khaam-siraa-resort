"use client";

import { motion } from "framer-motion";
import SmartImage from "@/components/ui/SmartImage";
import type { ImageSlot } from "@/data/images";

export default function PageHero({
  image,
  eyebrow,
  title,
  description,
  imagePosition = "50% 50%",
}: {
  image: ImageSlot;
  eyebrow?: string;
  title: string;
  description?: string;
  imagePosition?: string;
}) {
  return (
    <section className="relative flex h-[52vh] min-h-[380px] w-full items-end overflow-hidden bg-[var(--color-secondary)]">
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute inset-0"
          animate={{ scale: [1, 1.06, 1] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        >
          <SmartImage slot={image} priority sizes="100vw" position={imagePosition} />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/35 to-black/75" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-14 lg:px-8">
        {eyebrow && (
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[var(--color-accent-light)]"
          >
            {eyebrow}
          </motion.p>
        )}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="font-display text-4xl font-semibold text-white sm:text-5xl"
        >
          {title}
        </motion.h1>
        {description && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-4 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base"
          >
            {description}
          </motion.p>
        )}
      </div>
    </section>
  );
}
