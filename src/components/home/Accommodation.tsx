"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import SmartImage from "@/components/ui/SmartImage";
import { rooms } from "@/data/rooms";

export default function Accommodation() {
  return (
    <section className="bg-[var(--color-background)] py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Staying The Night"
          title="Where Rest Meets The Riverbank"
          description="For those who'd rather not leave when the sun goes down — thoughtfully kept rooms and riverside huts, built for rest and an easy morning by the water."
        />

        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {rooms.map((room, i) => (
            <motion.div
              key={room.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: (i % 4) * 0.1 }}
              className="group overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-black/5"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                <SmartImage
                  slot={room.image}
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <h3 className="font-display text-lg font-semibold text-[var(--color-secondary)]">
                  {room.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
                  {room.description}
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {room.highlights.map((h) => (
                    <li
                      key={h}
                      className="rounded-full bg-[var(--color-surface-alt)] px-3 py-1 text-[11px] font-medium text-[var(--color-text)]"
                    >
                      {h}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-[var(--color-accent-dark)] transition-colors hover:text-[var(--color-accent)]"
                >
                  Discover More
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
