import Link from "next/link";
import { copyFor, withLang } from "@/lib/i18n";
import type { Lang } from "@/lib/types";

export function SiteFooter({ lang }: { lang: Lang }) {
  const c = copyFor(lang);
  const links = [
    { href: "/#preorder", label: c.nav.clubs },
    { href: "/events", label: c.nav.events },
    { href: "/host", label: c.nav.host },
    { href: "/guide", label: c.nav.guide },
    { href: "/me", label: c.nav.me },
    { href: "/login", label: c.nav.login },
  ];

  return (
    <footer className="site-footer mt-24 border-t border-line bg-paper-200">
      <div className="wrap grid gap-10 py-14 md:grid-cols-[1.4fr_1fr]">
        <div className="max-w-md">
          <p className="font-serif text-[24px] leading-none text-ink">{c.brand}</p>
          <p className="mt-4 text-[15px] leading-[1.7] text-ink-soft">{c.footer.tagline}</p>
          <p className="mt-4 text-[13px] leading-[1.7] text-ink-mute">{c.footer.note}</p>
        </div>
        <nav aria-label={c.footer.links} className="flex flex-col items-start gap-1 md:items-end">
          {links.map((l) => (
            <Link
              key={l.href}
              href={withLang(l.href, lang)}
              className="inline-flex min-h-[44px] items-center text-[14px] text-ink-soft transition-colors duration-150 hover:text-ink"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="wrap border-t border-line py-6">
        <p className="font-mono text-[12px] text-ink-mute">{c.footer.rights}</p>
      </div>
    </footer>
  );
}
