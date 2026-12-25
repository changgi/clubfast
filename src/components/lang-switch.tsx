"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function LangSwitch({ lang, label, ariaLabel }: { lang: "ko" | "en"; label: string; ariaLabel: string }) {
  const pathname = usePathname() || "/";
  const href = lang === "ko" ? `${pathname}?lang=en` : pathname;
  return (
    <Link
      href={href}
      aria-label={ariaLabel}
      className="inline-flex min-h-[44px] items-center rounded-[8px] border border-line-strong px-3 font-mono text-[13px] text-ink-soft transition-colors duration-150 hover:border-ink hover:text-ink"
    >
      {label}
    </Link>
  );
}
