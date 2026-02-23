import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Bar León — Desde 1959 en Granada · Calle Pan, Plaza Nueva",
    template: "%s",
  },
  description: "Bar León: tapas, raciones y menú del día en el centro de Granada. Desde 1959 en Calle Pan, junto a Plaza Nueva.",
  metadataBase: new URL("https://barleon.es"),
  openGraph: {
    type: "website",
    siteName: "Bar León",
    locale: "es_ES",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
