"use client";

import { motion } from "framer-motion";
import { Quote, ArrowUpRight } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import StarRating from "@/components/ui/StarRating";
import GoogleLogo from "@/components/ui/GoogleLogo";
import { testimonials } from "@/data/testimonials";
import { siteConfig, buildGoogleReviewsLink } from "@/data/site";

const featured = testimonials.filter((t) => t.rating === 5).slice(0, 4);

export default function GoogleReviews() {
  return (
    <section className="relative overflow-hidden bg-[var(--color-background)] py-24 sm:py-32">
      <div className="pointer-events-none absolute -top-32 left-1/4 h-80 w-80 rounded-full bg-[var(--color-accent)]/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 right-1/4 h-80 w-80 rounded-full bg-[var(--color-primary)]/10 blur-3xl" />
      <Container className="relative">
        <SectionHeading
          eyebrow="Google Reviews"
          title="Told In Their Own Words"
          description="Unscripted words from the families, couples and friends who've spent time here."
        />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto mt-10 flex w-fit flex-col items-center gap-3 rounded-2xl border border-white/40 bg-white/50 px-8 py-5 shadow-sm ring-1 ring-black/5 backdrop-blur-md sm:flex-row sm:gap-5"
        >
          <GoogleLogo className="h-9 w-9 shrink-0" />
          <div className="h-px w-10 bg-[var(--color-border)] sm:h-10 sm:w-px" />
          <div className="text-center sm:text-left">
            <div className="flex items-center justify-center gap-2 sm:justify-start">
              <span className="font-display text-3xl font-semibold text-[var(--color-secondary)]">
                {siteConfig.googleReviews.rating}
              </span>
              <StarRating rating={Math.round(siteConfig.googleReviews.rating)} />
            </div>
            <p className="mt-1 text-xs font-medium uppercase tracking-wide text-[var(--color-muted)]">
              Google Rating &middot; {siteConfig.googleReviews.count} Reviews
            </p>
          </div>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.1 }}
              className="flex flex-col rounded-2xl border border-white/40 bg-white/60 p-6 shadow-sm ring-1 ring-black/5 backdrop-blur-md transition-shadow hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <StarRating rating={t.rating} />
                <Quote className="h-5 w-5 text-[var(--color-accent)]/40" />
              </div>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-[var(--color-text)]">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="mt-6">
                <p className="text-sm font-semibold text-[var(--color-secondary)]">{t.name}</p>
                <p className="text-xs text-[var(--color-muted)]">{t.location}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href={buildGoogleReviewsLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-white px-7 py-3 text-sm font-semibold text-[var(--color-secondary)] shadow-sm transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-md"
          >
            <GoogleLogo className="h-4 w-4" />
            Read More Reviews on Google
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </Container>
    </section>
  );
}
