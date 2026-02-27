"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { Locale } from "@/i18n/config";

const OPTIONS: Array<{ value: Locale; label: string }> = [
  { value: "es", label: "ES" },
  { value: "en", label: "EN" },
  { value: "fr", label: "FR" },
];

export function SplashLanguageEntry({ initialLang = "es" }: { initialLang?: Locale }) {
  const router = useRouter();
  const [lang, setLang] = useState<Locale>(initialLang);
  const [ready, setReady] = useState(false);

  const href = useMemo(() => `/${lang}`, [lang]);

  useEffect(() => {
    const saved = readStoredLocale();
    if (saved) {
      router.replace(`/${saved}`);
      return;
    }
    setReady(true);
  }, [router]);

  function persist(nextLang: Locale) {
    window.localStorage.setItem("preferred_lang", nextLang);
    document.cookie = `preferred_lang=${nextLang}; Path=/; Max-Age=31536000; SameSite=Lax`;
  }

  function handleSelect(nextLang: Locale) {
    setLang(nextLang);
    persist(nextLang);
  }

  function handleEnter() {
    persist(lang);
    router.push(href);
  }

  if (!ready) return null;

  return (
    <div className="relative z-10 flex w-full max-w-md flex-col items-center px-6 text-center">
      <button
        type="button"
        onClick={handleEnter}
        className="group inline-flex flex-col items-center gap-4 border-0 bg-transparent p-0 text-white"
        aria-label="Entrar"
      >
        <span className="ui-logo-mark ui-logo-mark--light h-[13.5rem] w-[10.5rem] md:h-[16.5rem] md:w-[12rem] transition-colors" aria-hidden="true" />
        <span className="text-[0.68rem] uppercase tracking-[0.16em] text-white/75">restaurante · bar</span>
        <span className="font-display text-5xl md:text-7xl leading-none tracking-tight">León</span>
        <span className="text-[0.72rem] md:text-sm tracking-[0.12em] text-white/85">Granada · 1959</span>
      </button>

      <div className="mt-10 w-full border-t border-white/15 pt-6">
        <p className="mb-4 text-[0.7rem] uppercase tracking-[0.18em] text-white/60">Idioma</p>
        <div className="flex items-center justify-center gap-2">
          {OPTIONS.map((option) => {
            const active = option.value === lang;
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => handleSelect(option.value)}
                className={`min-w-12 border-0 bg-transparent px-3 py-2 text-sm transition-colors ${
                  active
                    ? "text-[var(--color-gold)] underline underline-offset-6"
                    : "text-white/75 hover:text-white active:text-[var(--color-gold)]"
                }`}
                aria-pressed={active}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleEnter}
          className="mt-7 inline-flex min-h-11 items-center justify-center border border-white/25 bg-transparent px-6 py-2 text-sm tracking-[0.08em] text-white transition-colors hover:border-[var(--color-gold)] hover:text-[var(--color-gold)] active:border-[var(--color-gold)] active:text-[var(--color-gold)]"
        >
          Entrar
        </button>
      </div>
    </div>
  );
}

function readStoredLocale(): Locale | null {
  if (typeof window === "undefined") return null;
  const fromLocal = window.localStorage.getItem("preferred_lang");
  if (isLocale(fromLocal)) return fromLocal;
  const fromCookie = document.cookie
    .split("; ")
    .find((row) => row.startsWith("preferred_lang="))
    ?.split("=")[1];
  if (isLocale(fromCookie)) return fromCookie;
  return null;
}

function isLocale(value: string | null | undefined): value is Locale {
  return value === "es" || value === "en" || value === "fr";
}
