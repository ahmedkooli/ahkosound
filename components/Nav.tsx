"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookButton } from "./BookButton";
import { useLang } from "./useLang";
import { dict, langs, localPath, switchLangPath } from "@/content/i18n";

export function Nav() {
  const pathname = usePathname();
  const lang = useLang();
  const t = dict[lang].nav;
  const isDj = /^(\/fr)?\/dj/.test(pathname ?? "");

  return (
    <header className="sticky top-0 z-30 border-b border-line/70 bg-bg/80 backdrop-blur">
      <nav className="flex items-center justify-between gap-2 px-4 py-3 md:px-10 md:py-4">
        <Link
          href={localPath(lang, "/")}
          aria-label="Ahko — home"
          className="font-display text-sm font-semibold uppercase tracking-widest2 text-fg transition-colors hover:text-accent"
        >
          Ahko
        </Link>

        <div
          role="tablist"
          aria-label="Section"
          className="relative grid grid-cols-2 rounded-full border border-line p-1"
        >
          <span
            aria-hidden
            className={`absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-accent transition-transform duration-300 ease-out ${
              isDj ? "translate-x-full" : "translate-x-0"
            }`}
          />
          <Link
            href={localPath(lang, "/")}
            role="tab"
            aria-selected={!isDj}
            className={`relative z-10 px-2.5 py-1 text-center font-display text-[11px] font-medium uppercase tracking-[0.14em] transition-colors md:px-4 md:tracking-widest2 ${
              isDj ? "text-muted hover:text-fg" : "text-bg"
            }`}
          >
            {t.music}
          </Link>
          <Link
            href={localPath(lang, "/dj")}
            role="tab"
            aria-selected={isDj}
            className={`relative z-10 px-2.5 py-1 text-center font-display text-[11px] font-medium uppercase tracking-[0.14em] transition-colors md:px-4 md:tracking-widest2 ${
              isDj ? "text-bg" : "text-muted hover:text-fg"
            }`}
          >
            {t.dj}
          </Link>
        </div>

        <div className="flex items-center gap-2 md:gap-3">
          <div
            aria-label="Language"
            className="flex font-display text-[11px] uppercase tracking-[0.14em] md:tracking-widest2"
          >
            {langs.map((l, i) => (
              <span key={l} className="flex items-center">
                {i > 0 ? <span className="px-1 text-muted/50">/</span> : null}
                <Link
                  href={switchLangPath(pathname, l)}
                  hrefLang={l}
                  aria-current={l === lang ? "true" : undefined}
                  className={
                    l === lang
                      ? "text-fg"
                      : "text-muted transition-colors hover:text-fg"
                  }
                >
                  {l}
                </Link>
              </span>
            ))}
          </div>
          <BookButton variant="nav">{t.book}</BookButton>
        </div>
      </nav>
    </header>
  );
}
