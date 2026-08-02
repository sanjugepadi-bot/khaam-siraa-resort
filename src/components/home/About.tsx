"use client";

import { motion } from "framer-motion";
import { Leaf } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import SmartImage from "@/components/ui/SmartImage";
import { images } from "@/data/images";

const points = [
  "An aerial rope course strung across open water",
  "Home-style Northeast Indian meals, served fresh each day",
  "Riverside huts for evenings that stretch past sundown",
  "A welcome for day visitors, families and gatherings of every size",
];

export default function About() {
  return (
    <section className="bg-[var(--color-background)] py-24 sm:py-32">
      <Container>
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl">
              <SmartImage slot={images.aboutMain} sizes="(min-width: 1024px) 40vw, 90vw" />
            </div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="absolute -bottom-10 -right-6 hidden w-56 overflow-hidden rounded-2xl border border-white/40 bg-white/70 p-3 shadow-2xl backdrop-blur-md sm:block"
            >
              <div className="relative aspect-square w-full overflow-hidden rounded-xl">
                <SmartImage slot={images.aboutFloating} sizes="220px" position="50% 68%" />
              </div>
            </motion.div>
          </motion.div>

          <div>
            <SectionHeading
              eyebrow="About Khaam Siraa"
              title="A Different Rhythm, Found By The River"
              align="left"
            />
            <p className="mt-6 text-base leading-relaxed text-[var(--color-muted)]">
              Khaam Siraa unfolds along the riverbank in Arunachal Pradesh, where mornings begin with
              birdsong instead of an alarm. Cross the rope course suspended over the water,
              share a meal cooked exactly as it&rsquo;s always been here, or linger long enough
              to watch the light change over the hills.
            </p>
            <ul className="mt-8 space-y-4">
              {points.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary)]/10">
                    <Leaf className="h-3.5 w-3.5 text-[var(--color-primary)]" />
                  </span>
                  <span className="text-sm font-medium text-[var(--color-text)]">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
