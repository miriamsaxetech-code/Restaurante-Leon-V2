"use client";

import type { Locale } from "@/i18n/config";
import { getLocalizedPath } from "@/i18n/routes";

type Labels = {
  carta: string;
  llamar: string;
  llegar: string;
};

type ContactData = {
  phoneHref: string;
  mapUrl: string;
  callLabel?: string;
};

export function BottomActionBar({
  labels,
  lang,
  contact,
}: {
  labels: Labels;
  lang: Locale;
  contact: ContactData;
}) {
  const callLabel = contact.callLabel ?? labels.llamar;

  return (
    <div role="navigation" aria-label={lang === "fr" ? "Actions rapides" : lang === "en" ? "Quick actions" : "Acciones rápidas"} className="ui-appbar">
      <a href={getLocalizedPath(lang, "menu")} aria-label={labels.carta}>
        <MenuIcon />
        <span>{labels.carta}</span>
      </a>
      <a href={`tel:${contact.phoneHref}`} aria-label={callLabel}>
        <PhoneIcon />
        <span>{callLabel}</span>
      </a>
      <a
        href={contact.mapUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={labels.llegar}
      >
        <MapIcon />
        <span>{labels.llegar}</span>
      </a>
    </div>
  );
}

function MenuIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M3 6h18M3 12h18M3 18h18" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
    </svg>
  );
}

function MapIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}
