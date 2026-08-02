"use client";

import { motion } from "framer-motion";
import { Navigation } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { siteConfig, buildDirectionsLink } from "@/data/site";

export default function LocationPreview() {
  return (
    <section className="bg-[var(--color-surface-alt)] py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Location"
          title="Find Your Way To Khaam Siraa"
          description={siteConfig.contact.address}
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-16 overflow-hidden rounded-3xl border border-[var(--color-border)] shadow-sm"
        >
          <div className="h-[420px] w-full">
            <iframe
              title="Khaam Siraa Resort location map"
              className="h-full w-full grayscale-[15%]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src={`https://www.google.com/maps?q=${encodeURIComponent(
                siteConfig.contact.mapsQuery
              )}&output=embed`}
            />
          </div>
        </motion.div>

        <div className="mt-8 text-center">
          <a
            href={buildDirectionsLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full bg-[var(--color-primary)] px-7 py-3 text-sm font-semibold text-white shadow-md transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-[var(--color-primary-dark)] hover:shadow-lg"
          >
            <Navigation className="h-4 w-4" />
            Get Directions
          </a>
        </div>
      </Container>
    </section>
  );
}
