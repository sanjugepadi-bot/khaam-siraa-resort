"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Phone, MessageCircle } from "lucide-react";
import Container from "@/components/ui/Container";
import { siteConfig, buildWhatsAppLink } from "@/data/site";

export default function FinalCta() {
  const whatsappLink = buildWhatsAppLink(
    "Hi Khaam Siraa Resort! I'd like to book my escape."
  );

  return (
    <section className="relative overflow-hidden bg-[var(--color-secondary)] py-24 sm:py-32">
      <div className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-[var(--color-primary)]/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-[var(--color-accent)]/15 blur-3xl" />

      <Container className="relative text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-accent-light)]"
        >
          Before You Go
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05 }}
          className="mx-auto mt-4 max-w-2xl font-display text-4xl font-semibold text-white text-balance sm:text-5xl"
        >
          Where Memories Flow As Freely As The River
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mx-auto mt-4 max-w-lg text-base text-white/70"
        >
          The rope course, the current, and a home-style meal are ready to be shared.
          Reach out, and let&rsquo;s plan your time at Khaam Siraa.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Link
            href="/contact"
            className="rounded-full bg-[var(--color-accent)] px-8 py-3.5 text-sm font-semibold text-white shadow-xl transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-[var(--color-accent-dark)] hover:shadow-2xl active:scale-95"
          >
            Reserve Your Escape
          </Link>
          <a
            href={`tel:${siteConfig.contact.phoneRaw}`}
            className="flex items-center gap-2 rounded-full border border-white/40 bg-white/5 px-8 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-white/15 active:scale-95"
          >
            <Phone className="h-4 w-4" />
            Call Now
          </a>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-full border border-white/40 bg-white/5 px-8 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-white/15 active:scale-95"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp
          </a>
        </motion.div>
      </Container>
    </section>
  );
}
