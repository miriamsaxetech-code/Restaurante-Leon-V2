import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bar León",
  description: "Cocina de barrio desde 1942",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
