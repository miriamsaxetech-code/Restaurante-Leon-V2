import { notFound } from "next/navigation";
import { locales, isValidLocale } from "@/i18n/config";
import type { Locale } from "@/i18n/config";
import type { Metadata } from "next";
import { Inter, Manrope, Playfair_Display } from "next/font/google";
import { getDictionary } from "@/i18n/dictionaries";
import { getRestaurantContent } from "@/content";
import { getSiteLabels } from "@/content/loaders";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BottomActionBar } from "@/components/BottomActionBar";
import { RestaurantJsonLd } from "@/components/JsonLd";
import { getBuildSha } from "@/lib/build";

const fontBody = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-body-next",
});

const fontDisplay = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display-next",
});

const fontHemerotecaDisplay = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-hemeroteca-display-next",
});

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isValidLocale(lang)) return {};

  const content = getRestaurantContent(lang as Locale);

  // SEO Alternates (hreflang)
  const languages: Record<string, string> = {};
  locales.forEach((loc) => {
    languages[loc] = `https://barleon.es/${loc}`;
  });

  return {
    title: content.seo.titleHome,
    description: content.seo.descriptionHome,
    alternates: {
      canonical: `https://barleon.es/${lang}`,
      languages: languages,
    },
    openGraph: {
      title: content.seo.titleHome,
      description: content.seo.descriptionHome,
      locale: lang === "es" ? "es_ES" : lang === "en" ? "en_US" : "fr_FR",
      images: [
        {
          url: "/og-image.jpg",
          width: 1200,
          height: 630,
          alt: "Bar León - Desde 1959 en Granada",
        },
      ],
    },
  };
}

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
  const content = getRestaurantContent(lang as Locale);
  const siteLabels = getSiteLabels(lang as Locale);
  const buildSha = getBuildSha();

  return (
    <html
      lang={lang}
      dir={dict.meta.dir}
      className={`${fontBody.variable} ${fontDisplay.variable} ${fontHemerotecaDisplay.variable}`}
    >
      <head>
        <RestaurantJsonLd content={content} lang={lang} />
        {/*
          TODO: Cloudflare Web Analytics
          Añade tu token de Cloudflare en data-cf-beacon cambiando "YOUR_TOKEN_HERE"
        */}
        <script
          defer
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon='{"token": "YOUR_TOKEN_HERE"}'
        ></script>
      </head>
      <body className="bg-background-light text-secondary font-sans antialiased selection:bg-primary selection:text-white flex flex-col min-h-screen">
        <a href="#main" className="ui-skip-link">
          {siteLabels.skipToContent ?? "Skip to content"}
        </a>
        <Header lang={lang as Locale} nav={dict.nav} homeDict={dict.home as Record<string, string>} />

        <main id="main" className="flex-1 w-full flex flex-col">
          {children}
        </main>

        <div className="ui-bottom-spacer" />
        <BottomActionBar
          labels={dict.bottomBar}
          lang={lang as Locale}
          contact={{
            phoneHref: content.contact.phoneHref,
            mapUrl: content.contact.mapUrl,
            callLabel: content.contact.callLabel,
          }}
        />
        <Footer contact={content.contact} lang={lang as Locale} buildSha={buildSha} />
      </body>
    </html>
  );
}
