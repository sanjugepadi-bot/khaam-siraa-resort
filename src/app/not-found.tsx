import Link from "next/link";
import { Leaf, Home, PhoneCall } from "lucide-react";
import SmartImage from "@/components/ui/SmartImage";
import { images } from "@/data/images";
import { siteConfig } from "@/data/site";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-[var(--color-secondary)]">
      <SmartImage slot={images.hero} priority sizes="100vw" />
      <div className="absolute inset-0 bg-black/70" />

      <div className="relative z-10 mx-auto flex max-w-lg flex-col items-center px-6 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/10 text-[var(--color-accent-light)] backdrop-blur-sm">
          <Leaf className="h-8 w-8 animate-[float_5s_ease-in-out_infinite]" />
        </div>
        <p className="mt-6 font-display text-7xl font-bold text-white">404</p>
        <h1 className="mt-2 font-display text-2xl font-semibold text-white">
          This Trail Doesn&rsquo;t Lead Anywhere
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-white/75">
          The page you&rsquo;re looking for doesn&rsquo;t exist, or has simply moved on.
          Let&rsquo;s guide you back to somewhere peaceful.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/"
            className="flex items-center justify-center gap-2 rounded-full bg-[var(--color-accent)] px-7 py-3 text-sm font-semibold text-white hover:bg-[var(--color-accent-dark)] hover:shadow-lg"
          >
            <Home className="h-4 w-4" />
            Back to Home
          </Link>
          <a
            href={`tel:${siteConfig.contact.phoneRaw}`}
            className="flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/5 px-7 py-3 text-sm font-semibold text-white backdrop-blur-sm hover:bg-white/15"
          >
            <PhoneCall className="h-4 w-4" />
            Call Our Team
          </a>
        </div>
      </div>
    </section>
  );
}
