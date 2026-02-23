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
  return (
    <div
      role="navigation"
      aria-label="Quick actions"
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        display: "flex",
        justifyContent: "space-around",
        alignItems: "center",
        minHeight: "var(--tap-target)",
        padding: "0.5rem var(--gutter) calc(0.5rem + env(safe-area-inset-bottom, 0px))",
        background: "var(--color-paper)",
        borderTop: "1px solid var(--color-border)",
        boxShadow: "0 -1px 3px rgba(0,0,0,0.05)",
      }}
      className="bottom-bar"
    >
      <a href={getLocalizedPath(lang, "menu")} className="ui-tap" style={actionStyle}>
        <MenuIcon />
        <span>{labels.carta}</span>
      </a>
      <a href={`tel:${contact.phoneHref}`} className="ui-tap" style={actionStyle}>
        <PhoneIcon />
        <span>{labels.llamar}</span>
      </a>
      <a
        href={contact.mapUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="ui-tap"
        style={actionStyle}
      >
        <MapIcon />
        <span>{labels.llegar}</span>
      </a>

      <style>{`
        @media (min-width: 768px) {
          .bottom-bar { display: none !important; }
        }
      `}</style>
    </div>
  );
}

const actionStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: "0.125rem",
  fontSize: "var(--text-sm)",
  fontWeight: 500,
  color: "var(--color-burgundy)",
  textDecoration: "none",
};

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
