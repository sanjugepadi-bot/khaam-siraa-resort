"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import SmartImage from "@/components/ui/SmartImage";
import { galleryImages } from "@/data/images";
import { siteConfig } from "@/data/site";

const spans = [
  "row-span-2",
  "",
  "",
  "row-span-2",
  "",
  "",
  "row-span-2",
  "",
];

export default function GalleryPreview() {
  return (
    <section className="bg-[var(--color-secondary)] py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Gallery"
          title="Moments, As They Actually Look"
          light
        />

        <div className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:[grid-auto-rows:180px]">
          {galleryImages.map((image, i) => (
            <motion.div
              key={image.src}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: (i % 4) * 0.08 }}
              className={`group relative aspect-square overflow-hidden rounded-2xl sm:aspect-auto ${spans[i] ?? ""}`}
            >
              <SmartImage
                slot={image}
                sizes="(min-width: 640px) 25vw, 50vw"
                className="transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/20" />
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href={siteConfig.links.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full border border-white/30 px-7 py-3 text-sm font-semibold text-white transition-all hover:bg-white/10"
          >
            View The Gallery
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </Container>
    </section>
  );
}
