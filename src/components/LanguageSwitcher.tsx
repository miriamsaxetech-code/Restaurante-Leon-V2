"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, type Locale } from "@/i18n/config";
import { localizePathname } from "@/i18n/routes";

const labels: Record<Locale, string> = {
  es: "ES",
  en: "EN",
  fr: "FR",
};

export function LanguageSwitcher({ currentLang }: { currentLang: Locale }) {
  const pathname = usePathname() || `/${currentLang}`;

  return (
    <div aria-label="Language switcher" className="flex items-center gap-1">
      {locales.map((locale) => {
        const active = locale === currentLang;
        return (
          <Link
            key={locale}
            href={localizePathname(pathname, locale)}
            hrefLang={locale}
            aria-current={active ? "page" : undefined}
            className="ui-pill ui-tap min-w-10 px-3 text-[11px] tracking-[0.12em]"
            data-active={active ? "true" : "false"}
          >
            {labels[locale]}
          </Link>
        );
      })}
    </div>
  );
}
