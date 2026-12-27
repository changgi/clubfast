import Link from "next/link";
import { copyFor, withLang } from "@/lib/i18n";
import type { Lang } from "@/lib/types";
import { LangSwitch } from "@/components/lang-switch";

export function SiteHeader({ lang }: { lang: Lang }) {
  const c = copyFor(lang);
  const links = [
    { href: "/#preorder", label: c.nav.clubs },
    { href: "/events", label: c.nav.events },
    { href: "/host", label: c.nav.host },
    { href: "/guide", label: c.nav.guide },
    { href: "/me", label: c.nav.me },
  ];

  return (
    <header className="site-header sticky top-0 z-40 border-b border-line bg-paper">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href={withLang("/", lang)} className="inline-flex min-h-[44px] items-center gap-2.5">
          <svg width="28" height="28" viewBox="0 0 64 64" aria-hidden="true" className="shrink-0">
            <rect width="64" height="64" rx="14" fill="#1E4D3B" />
            <circle cx="24" cy="32" r="9" fill="none" stroke="#F4EFE5" strokeWidth="4" />
            <circle cx="40" cy="32" r="9" fill="none" stroke="#E6D6B8" strokeWidth="4" />
          </svg>
          <span className="font-serif text-[22px] leading-none tracking-[-0.01em] text-ink">{c.brand}</span>
        </Link>

        <nav aria-label={c.nav.menu} className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={withLang(l.href, lang)}
              className="inline-flex min-h-[44px] items-center rounded-[8px] px-3 text-[14px] font-medium text-ink-soft transition-colors duration-150 hover:bg-paper-200 hover:text-ink"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LangSwitch lang={lang} label={c.nav.langSwitch} ariaLabel={c.nav.langSwitchLabel} />
          <Link href={withLang("/login", lang)} className="btn-ghost hidden sm:inline-flex">
            {c.nav.login}
          </Link>
        </div>
      </div>

      <nav aria-label={c.nav.menu} className="wrap flex items-center gap-1 overflow-x-auto pb-1 md:hidden">
        {links.map((l) => (
          <Link
            key={l.href}
            href={withLang(l.href, lang)}
            className="inline-flex min-h-[44px] shrink-0 items-center rounded-[8px] px-3 text-[14px] font-medium text-ink-soft hover:bg-paper-200 hover:text-ink"
          >
            {l.label}
          </Link>
        ))}
        <Link
          href={withLang("/login", lang)}
          className="inline-flex min-h-[44px] shrink-0 items-center rounded-[8px] px-3 text-[14px] font-medium text-ink-soft hover:bg-paper-200 hover:text-ink sm:hidden"
        >
          {c.nav.login}
        </Link>
      </nav>
    </header>
  );
}
