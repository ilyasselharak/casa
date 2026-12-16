"use client";

import { Link, useI18n } from "@/i18n/client";
import { cn } from "@/lib/utils";

/** The mark: an arched Casablanca window with the light on. */
export function LogoMark({ className, tone = "default" }: { className?: string; tone?: "default" | "inverse" }) {
  const wall = tone === "inverse" ? "var(--facade)" : "var(--aubergine)";
  return (
    <svg viewBox="0 0 64 64" aria-hidden className={cn("size-10", className)}>
      <rect width="64" height="64" rx="12" fill={wall} />
      <path d="M16 50V30a16 16 0 0 1 32 0v20Z" fill="var(--lamp)" />
      <path d="M32 14v36M16 33h32" stroke={wall} strokeWidth="4" />
    </svg>
  );
}

export function Logo({ className, href = "/", tone = "default" }: { className?: string; href?: string; tone?: "default" | "inverse" }) {
  const { t } = useI18n();
  return (
    <Link href={href} className={cn("flex items-center gap-2.5", className)} aria-label={t.brand.homeLabel}>
      <LogoMark tone={tone} />
      <span dir="ltr" className={cn("whitespace-nowrap font-heading text-lg font-bold leading-none tracking-[-0.03em] sm:text-xl", tone === "inverse" ? "text-white" : "text-aubergine dark:text-foreground")}>
        Electro Casa
      </span>
    </Link>
  );
}
