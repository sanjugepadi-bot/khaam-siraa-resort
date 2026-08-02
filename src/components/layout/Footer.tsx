"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Leaf, Instagram, Facebook, Mail, Phone, MapPin } from "lucide-react";
import { siteConfig, buildDirectionsLink } from "@/data/site";
import { navLinks } from "@/data/site";

const BUILD_YEAR = 2026;

export default function Footer() {
  const [year, setYear] = useState(BUILD_YEAR);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="bg-[var(--color-secondary)] text-white/70">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5">
              <Leaf className="h-6 w-6 text-[var(--color-accent-light)]" />
              <span className="font-display text-xl font-semibold text-white">
                Khaam Siraa Resort
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/50">
              A quiet stretch of river in Arunachal Pradesh, given over to adventure,
              rest, and honest hospitality.
            </p>
            <div className="mt-6 flex gap-3">
              {[
                { href: siteConfig.links.instagram, icon: Instagram, label: "Instagram" },
                { href: siteConfig.links.facebook, icon: Facebook, label: "Facebook" },
              ].map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-[var(--color-accent)]"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-display text-base font-semibold text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-white/50 transition-colors hover:text-[var(--color-accent-light)]">
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={buildDirectionsLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/50 transition-colors hover:text-[var(--color-accent-light)]"
                >
                  Get Directions
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-base font-semibold text-white">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent-light)]" />
                <a href={`tel:${siteConfig.contact.phoneRaw}`} className="text-white/50 hover:text-white">
                  {siteConfig.contact.phone}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent-light)]" />
                <a href={`mailto:${siteConfig.contact.email}`} className="text-white/50 hover:text-white">
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent-light)]" />
                <span className="text-white/50">{siteConfig.contact.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-sm text-white/40 sm:flex-row">
          <p>&copy; {year} {siteConfig.name}. All rights reserved.</p>
          <p>Arunachal Pradesh, India</p>
        </div>
      </div>
    </footer>
  );
}
