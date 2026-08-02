"use client";

import { motion } from "framer-motion";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import SmartImage from "@/components/ui/SmartImage";
import { experiences } from "@/data/experiences";

export default function Experience() {
  return (
    <section className="bg-[var(--color-surface-alt)] py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="The Experience"
          title="Five Ways To Slow Down"
          description="Every corner here invites you to slow down, reconnect with the current, and let the world outside wait a little longer."
        />

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
              className={
                "group relative overflow-hidden rounded-3xl bg-[var(--color-secondary)] shadow-sm " +
                (i === 0 ? "sm:col-span-2 lg:col-span-2" : "")
              }
            >
              <div className={"relative w-full " + (i === 0 ? "aspect-[16/10]" : "aspect-[4/5]")}>
                <SmartImage
                  slot={exp.image}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  position={i === 0 ? "50% 32%" : "50% 50%"}
                  className="transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-6">
                <h3 className="font-display text-xl font-semibold text-white sm:text-2xl">
                  {exp.title}
                </h3>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/75">
                  {exp.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
