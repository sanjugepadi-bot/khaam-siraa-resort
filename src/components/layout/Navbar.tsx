"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Leaf } from "lucide-react";
import { cn } from "@/lib/utils";
import { navLinks } from "@/data/site";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [lastPathname, setLastPathname] = useState(pathname);
  const isHome = pathname === "/";
  const transparent = isHome && !scrolled && !open;

  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        transparent
          ? "bg-transparent py-6"
          : "bg-[var(--color-background)]/90 backdrop-blur-md py-3 shadow-[0_1px_0_0_var(--color-border)]"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <Leaf
            className={cn(
              "h-6 w-6 transition-colors",
              transparent ? "text-[var(--color-accent-light)]" : "text-[var(--color-accent)]"
            )}
          />
          <span
            className={cn(
              "font-display text-xl font-semibold tracking-tight transition-colors",
              transparent ? "text-white" : "text-[var(--color-secondary)]"
            )}
          >
            Khaam Siraa <span className="font-normal opacity-80">Resort</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-9 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
              className={cn(
                "relative text-sm font-medium tracking-wide transition-colors",
                transparent
                  ? "text-white/90 hover:text-[var(--color-accent-light)]"
                  : "text-[var(--color-text)] hover:text-[var(--color-accent-dark)]",
                pathname === link.href &&
                  (transparent ? "text-[var(--color-accent-light)]" : "text-[var(--color-accent-dark)]")
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Link
            href="/contact"
            className="rounded-full bg-[var(--color-accent)] px-6 py-2.5 text-sm font-semibold text-white shadow-md transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-[var(--color-accent-dark)] hover:shadow-lg active:scale-95"
          >
            Reserve Your Escape
          </Link>
        </div>

        <button
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="mobile-nav-menu"
          onClick={() => setOpen((o) => !o)}
          className={cn(
            "lg:hidden rounded-full p-2 transition-colors",
            transparent ? "text-white" : "text-[var(--color-secondary)]"
          )}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden bg-[var(--color-background)] lg:hidden"
          >
            <div className="flex flex-col gap-1 px-6 py-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={pathname === link.href ? "page" : undefined}
                  className={cn(
                    "rounded-lg px-3 py-3 text-base font-medium hover:bg-[var(--color-surface-alt)]",
                    pathname === link.href
                      ? "text-[var(--color-accent-dark)]"
                      : "text-[var(--color-text)]"
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/contact"
                className="mt-2 rounded-full bg-[var(--color-accent)] px-6 py-3 text-center text-sm font-semibold text-white"
              >
                Reserve Your Escape
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
