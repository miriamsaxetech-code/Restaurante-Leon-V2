import { notFound } from "next/navigation";
import { locales, isValidLocale } from "@/i18n/config";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { Header } from "@/components/Header";
import { BottomActionBar } from "@/components/BottomActionBar";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();

  const dict = await getDictionary(lang as Locale);

  return (
    <html lang={lang} dir={dict.meta.dir}>
      <body>
        <a href="#main" className="ui-skip-link">
          Skip to content
        </a>
        <Header lang={lang as Locale} nav={dict.nav} />
        <main id="main">{children}</main>
        <div className="ui-bottom-spacer" />
        <BottomActionBar labels={dict.bottomBar} lang={lang as Locale} />
      </body>
    </html>
  );
}
