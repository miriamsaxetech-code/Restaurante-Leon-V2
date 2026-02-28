import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { ContactPlaceholder } from "@/content/schema";
import { Container } from "@/components/ui/Container";
import { getLocalizedPath } from "@/i18n/routes";

export function Footer({
  contact,
  lang,
  buildSha,
}: {
  contact: ContactPlaceholder;
  lang: Locale;
  buildSha?: string;
}) {
  const t = footerTranslations(lang);
  const contactCtaLabel = contact.callLabel ?? t.contactCta;

  return (
    <footer className="w-full bg-[#1A1112] text-white pt-12 pb-8 border-t border-white/5">
      <Container wide>
        <div className="flex flex-col md:flex-row flex-wrap justify-between gap-8 md:gap-8 mb-8 md:mb-12">

          {/* Column 1: Brand */}
          <div className="space-y-4 max-w-sm">
            <Link href={getLocalizedPath(lang, "home")} className="inline-flex flex-col items-start gap-0 no-underline group">
              <div className="flex items-center gap-4">
                <span aria-hidden="true" className="ui-logo-mark ui-logo-mark--light h-[7.5rem] w-[6rem] opacity-80" />
                <span className="font-display font-bold text-xl tracking-tight text-white group-hover:text-[var(--color-gold)] transition-colors">Bar León</span>
              </div>
              <span className="text-[9px] tracking-[0.14em] text-white/30 uppercase mt-2">Granada · Desde 1959</span>
            </Link>
            <p className="hidden md:block text-sm text-white/40 leading-relaxed">
              {t.tagline}
            </p>
          </div>

          {/* Column 3: Contact */}
          <div className="min-w-[180px]">
            <h4 className="text-[0.65rem] font-bold uppercase tracking-widest text-[var(--color-gold)] mb-4">{t.contactTitle}</h4>
            <div className="space-y-2">
              <p className="text-sm text-white/60 leading-relaxed">
                {contact.addressLines.join(", ")}<br />
                {contact.postalCode} {contact.city}
              </p>
              <a href={`tel:${contact.phoneHref}`} className="block text-sm text-white/60 hover:text-white no-underline transition-colors">
                {contact.phoneDisplay}
              </a>
              <div className="flex flex-wrap gap-2 mt-3">
                <a
                  href={`tel:${contact.phoneHref}`}
                  className="inline-flex items-center justify-center gap-2 border border-[var(--color-gold)]/40 bg-[var(--color-gold)]/10 px-4 py-2.5 text-xs font-bold tracking-[0.08em] text-[var(--color-gold)] no-underline transition-colors hover:bg-[var(--color-gold)]/20"
                >
                  <PhoneIcon />
                  {contactCtaLabel}
                </a>
                <a
                  href={contact.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 border border-white/15 px-4 py-2.5 text-xs tracking-[0.08em] text-white/70 no-underline transition-colors hover:border-white/40 hover:text-white"
                >
                  <MapIcon />
                  {t.directions}
                </a>
                <Link
                  href={getLocalizedPath(lang, "contact")}
                  className="inline-flex items-center justify-center gap-2 border border-white/15 px-4 py-2.5 text-xs tracking-[0.08em] text-white/70 no-underline transition-colors hover:border-white/40 hover:text-white"
                >
                  <MailIcon />
                  {t.contactButton}
                </Link>
              </div>
            </div>
          </div>

          {/* Opening Times */}
          <div className="min-w-[150px] hidden md:block">
            <h4 className="text-[0.65rem] font-bold uppercase tracking-widest text-[var(--color-gold)] mb-4">{t.hoursTitle}</h4>
            <div className="space-y-1.5">
              {contact.hours.map((h) => (
                <div key={h.days} className="flex justify-between text-xs">
                  <span className="text-white/30">{h.days}</span>
                  <span className="text-white/60">{h.hours}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <details open className="md:hidden border-y border-white/10 py-3 mb-6">
          <summary className="cursor-pointer list-none text-[0.75rem] font-semibold tracking-[0.08em] uppercase text-white/70">
            {t.hoursTitle}
          </summary>
          <div className="mt-3 space-y-1.5">
            {contact.hours.map((h) => (
              <div key={h.days} className="flex justify-between text-xs">
                <span className="text-white/40">{h.days}</span>
                <span className="text-white/70 text-right">{h.hours}</span>
              </div>
            ))}
          </div>
        </details>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 md:gap-6">
          <p className="text-[9px] text-white/20 uppercase tracking-widest">
            © 2026 Bar León Granada. {t.allRightsReserved}
          </p>
          <div className="flex items-center gap-6">
            <Link href={getLocalizedPath(lang, "legal")} className="text-[9px] text-white/20 hover:text-white no-underline uppercase tracking-widest transition-colors">
              {t.legal}
            </Link>
            <span className="text-white/5">|</span>
            <div className="flex gap-4">
              {["es", "en", "fr"].map((l) => (
                <Link
                  key={l}
                  href={`/${l}`}
                  className={`text-[9px] uppercase tracking-widest no-underline transition-colors ${lang === l ? "text-[var(--color-gold)] font-bold border-b border-[var(--color-gold)]/30" : "text-white/20 hover:text-white"}`}
                >
                  {l}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {buildSha ? (
          <p className="text-[10px] text-gray-400 mt-4">
            v: {buildSha.slice(0, 7)}
          </p>
        ) : null}
      </Container>
    </footer>
  );
}

function footerTranslations(lang: Locale) {
  const data = {
    es: {
      tagline: "Tradición, cocina andaluza y corazón granadino desde 1959. Tu casa en la calle Pan.",
      navTitle: "Explorar",
      contactTitle: "Contacto",
      contactCta: "Llamar",
      directions: "Cómo llegar",
      contactButton: "Contactar",
      hoursTitle: "Horario",
      menu: "La Carta",
      wines: "Vinos",
      gallery: "Galería",
      archive: "Hemeroteca",
      legal: "Aviso Legal",
      allRightsReserved: "Todos los derechos reservados.",
      viewAllHours: "Ver horario completo",
    },
    en: {
      tagline: "Tradition, Andalusian cuisine, and Granada heart since 1959. Your home on Calle Pan.",
      navTitle: "Explore",
      contactTitle: "Contact",
      contactCta: "Call",
      directions: "Directions",
      contactButton: "Contact",
      hoursTitle: "Hours",
      menu: "Menu",
      wines: "Wines",
      gallery: "Gallery",
      archive: "Archive",
      legal: "Legal Notice",
      allRightsReserved: "All rights reserved.",
      viewAllHours: "See full opening times",
    },
    fr: {
      tagline: "Tradition, cuisine andalouse et cœur grenadin depuis 1959. Votre maison rue Pan.",
      navTitle: "Explorer",
      contactTitle: "Contact",
      contactCta: "Appeler",
      directions: "Itinéraire",
      contactButton: "Contact",
      hoursTitle: "Horaires",
      menu: "La Carte",
      wines: "Vins",
      gallery: "Galerie",
      archive: "Archives",
      legal: "Mentions légales",
      allRightsReserved: "Tous droits réservés.",
      viewAllHours: "Voir tous les horaires",
    },
  };
  return data[lang] || data.es;
}

function PhoneIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.2 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M4 4h16v16H4z" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

function MapIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M12 22s-7-4.35-7-12a7 7 0 1 1 14 0c0 7.65-7 12-7 12Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}
