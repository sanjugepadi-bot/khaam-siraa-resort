"use client";

import Image from "next/image";
import { useState } from "react";
import { ImageOff } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ImageSlot } from "@/data/images";

export default function SmartImage({
  slot,
  sizes = "100vw",
  priority,
  className,
  position = "50% 50%",
}: {
  slot: ImageSlot;
  sizes?: string;
  priority?: boolean;
  className?: string;
  position?: string;
}) {
  const [errored, setErrored] = useState(false);

  if (errored) {
    return (
      <div
        className={cn(
          "absolute inset-0 flex items-center justify-center overflow-hidden bg-gradient-to-br from-[var(--color-primary)]/15 via-[var(--color-surface-alt)] to-[var(--color-accent)]/10",
          className
        )}
      >
        <div className="absolute inset-0 opacity-[0.08] [background-image:radial-gradient(circle_at_1px_1px,var(--color-primary)_1px,transparent_0)] [background-size:18px_18px]" />
        <div className="relative flex flex-col items-center gap-3 px-6 text-center">
          <ImageOff className="h-6 w-6 text-[var(--color-primary)]/50" />
          <p className="max-w-[220px] text-[11px] font-medium uppercase leading-relaxed tracking-wide text-[var(--color-muted)]">
            {slot.label}
          </p>
        </div>
      </div>
    );
  }

  return (
    <Image
      src={slot.src}
      alt={slot.alt}
      fill
      sizes={sizes}
      priority={priority}
      style={{ objectPosition: position }}
      className={cn("absolute inset-0 object-cover", className)}
      onError={() => setErrored(true)}
    />
  );
}
