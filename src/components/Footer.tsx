import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { ContactPlaceholder } from "@/content/schema";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { getLocalizedPath } from "@/i18n/routes";

export function Footer({ contact, lang }: { contact: ContactPlaceholder; lang: Locale }) {
  const footerLinks = getFooterLinks(lang);
  return (
    <footer className="ui-footer-shell mt-auto w-full py-8 md:py-10">
      <Container>
        <Card tone="surface" className="ui-footer-card">
          <div className="flex items-center gap-2 opacity-90">
            <img src="/brand/Logo-Gemini.svg" alt="" aria-hidden="true" className="ui-brand__logo" />
            <span className="ui-brand__name">Bar León</span>
            <span className="ui-brand__sub mt-0">Granada · 1959</span>
          </div>

          <div className="flex items-center gap-3">
            <a className="ui-icon-link" href={`tel:${contact.phoneHref}`} aria-label="Call Bar León">
              <PhoneIcon />
            </a>
            <a className="ui-icon-link" href={`mailto:${contact.email}`} aria-label="Email Bar León">
              <MailIcon />
            </a>
            <a
              className="ui-icon-link"
              href={contact.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open map"
            >
              <MapIcon />
            </a>
          </div>

          <div className="space-y-1 text-center">
            <p className="ui-copy text-sm">
              {contact.addressLines[0]}, {contact.postalCode} {contact.city}
            </p>
            <p className="ui-copy text-sm">{contact.phoneDisplay}</p>
            <p className="ui-copy text-xs opacity-70">© 2026 Bar León</p>
          </div>

          <nav aria-label={footerLinks.label} className="w-full">
            <ul className="m-0 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 p-0 list-none">
              {footerLinks.items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm font-medium text-[var(--color-ink-muted)] hover:text-[var(--color-burgundy)] no-underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </Card>
      </Container>
    </footer>
  );
}

function getFooterLinks(lang: Locale) {
  if (lang === "en") {
    return {
      label: "Secondary navigation",
      items: [
        { href: "/en/historia", label: "History" },
        { href: getLocalizedPath(lang, "gallery"), label: "Gallery" },
        { href: getLocalizedPath(lang, "hemeroteca"), label: "Archive" },
        { href: getLocalizedPath(lang, "legal"), label: "Legal" },
      ],
    };
  }

  if (lang === "fr") {
    return {
      label: "Navigation secondaire",
      items: [
        { href: "/fr/historia", label: "Histoire" },
        { href: getLocalizedPath(lang, "gallery"), label: "Galerie" },
        { href: getLocalizedPath(lang, "hemeroteca"), label: "Archives" },
        { href: getLocalizedPath(lang, "legal"), label: "Mentions légales" },
      ],
    };
  }

  return {
    label: "Navegación secundaria",
    items: [
      { href: "/es/historia", label: "Historia" },
      { href: getLocalizedPath(lang, "gallery"), label: "Galería" },
      { href: getLocalizedPath(lang, "hemeroteca"), label: "Hemeroteca" },
      { href: getLocalizedPath(lang, "legal"), label: "Legal" },
    ],
  };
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
