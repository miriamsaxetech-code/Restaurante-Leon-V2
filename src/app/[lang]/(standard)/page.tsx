import type { Locale } from "@/i18n/config";
import type { Metadata } from "next";
import { getDictionary } from "@/i18n/dictionaries";
import { getRestaurantContent } from "@/content";
import Link from "next/link";
import { getLocalizedPath } from "@/i18n/routes";
import { getDayMenu } from "@/content/loaders";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const content = getRestaurantContent(lang as Locale);
  return {
    title: content.seo.titleHome,
    description: content.seo.descriptionHome,
    alternates: {
      canonical: `/${lang}`,
      languages: { es: "/es", en: "/en", fr: "/fr" },
    },
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const content = getRestaurantContent(lang as Locale);
  const dayMenu = await getDayMenu(lang as Locale);

  return (
    <div className="flex flex-col w-full bg-[var(--color-paper)]">
      {/* 1. HERO - Fullscreen Immersive */}
      <section className="relative w-full min-h-[85vh] flex items-center justify-center pt-24 pb-12 px-6">
        <div className="absolute inset-0 z-0">
          <img src="/photos/set_20260219_215012.jpg" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/60" />
        </div>
        <div className="relative z-10 text-center max-w-5xl mx-auto flex flex-col items-center">
          <h1 className="ui-title text-white text-5xl md:text-7xl lg:text-[5.5rem] tracking-tight mb-4 drop-shadow-xl">
            Restaurante Bar León
          </h1>
          <p className="text-white/90 text-2xl md:text-3xl font-display italic mb-10 drop-shadow-md font-medium">
            Desde 1959 · El corazón de Granada
          </p>
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <Link href={getLocalizedPath(lang as Locale, "menu")} className="ui-btn justify-center text-lg px-8 py-4 w-full sm:w-auto">
              Ver Menú
            </Link>
            <Link href={getLocalizedPath(lang as Locale, "reservas")} className="ui-btn-outline border-white text-white hover:bg-white/10 justify-center text-lg px-8 py-4 w-full sm:w-auto">
              Reservar Mesa
            </Link>
          </div>
        </div>
      </section>

      {/* 2. NUESTRA HERENCIA - Split Layout */}
      <section className="ui-section">
        <div className="ui-container ui-split-grid items-center">
          <div className="space-y-6 md:pr-8">
            <p className="ui-eyebrow text-[var(--color-burgundy)] tracking-widest">Nuestra Herencia</p>
            <h2 className="ui-title ui-title--xl leading-tight">Más que un bar, una familia.</h2>
            <p className="ui-copy text-lg leading-relaxed text-[var(--color-ink-muted)]">
              {content.herencia.body}
            </p>
            <div className="flex gap-12 py-6 border-b border-[var(--color-border)]">
              <div>
                <p className="ui-title text-4xl mb-1 flex items-center">65<span className="text-[var(--color-burgundy)] ml-1">+</span></p>
                <p className="ui-copy text-xs uppercase tracking-widest text-[var(--color-ink-subtle)] font-bold">Años de historia</p>
              </div>
              <div>
                <p className="ui-title text-4xl mb-1 flex items-center">3<sup className="text-xl">ª</sup></p>
                <p className="ui-copy text-xs uppercase tracking-widest text-[var(--color-ink-subtle)] font-bold">Generación familiar</p>
              </div>
            </div>
            <Link href="#" className="inline-flex items-center gap-2 text-[var(--color-burgundy)] font-bold hover:underline transition-all group mt-2">
              Leer nuestra historia completa
              <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </Link>
          </div>
          <div className="relative h-[50vh] md:h-[70vh] min-h-[400px] rounded-2xl overflow-hidden shadow-2xl">
            <img src="/photos/set_20260219_205428.jpg" alt="Interior Bar Leon" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-sm p-5 rounded-xl shadow-xl max-w-[220px]">
              <p className="font-bold text-sm text-[var(--color-ink)]">Legado Familiar</p>
              <p className="text-xs text-[var(--color-burgundy)] mt-1 font-medium">Generaciones de hostelería.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. MENÚ DEL DÍA - Highlight */}
      <section className="ui-section bg-[var(--color-paper-warm)]">
        <div className="ui-container">
          <div className="text-center max-w-2xl mx-auto mb-10 md:mb-16">
            <p className="ui-eyebrow text-[var(--color-burgundy)] tracking-widest">Comida Casera</p>
            <h2 className="ui-title ui-title--xl mt-3">{dayMenu.label}</h2>
            <p className="ui-copy text-lg mt-5 text-[var(--color-ink-muted)] leading-relaxed">
              Cocinamos como lo hacía la abuela, pero con un toque moderno. Platos de cuchara, fritos crujientes y postres que te harán volver.
            </p>
          </div>

          <div className="ui-split-grid items-stretch">
            {/* Menu Card */}
            <div className="bg-white p-8 md:p-10 rounded-2xl shadow-lg border border-[var(--color-border)] flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-6">
                  <h3 className="ui-title ui-title--lg leading-tight">Menú<br />Tradicional</h3>
                  <span className="bg-[var(--color-paper-warm)] text-[var(--color-burgundy)] px-3 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase">Popular</span>
                </div>
                <div className="mb-8 pb-8 border-b border-[var(--color-border)]">
                  <p className="text-5xl font-display font-bold text-[var(--color-ink)]">
                    {dayMenu.priceEUR.toFixed(2).replace(".", ",")}€ <span className="text-base font-sans font-medium text-[var(--color-ink-subtle)]">/persona</span>
                  </p>
                  <p className="text-sm text-[var(--color-ink-muted)] mt-2 font-medium">{dayMenu.availabilityNote}</p>
                </div>

                <ul className="space-y-6">
                  {dayMenu.sections.map((section, idx) => (
                    <li key={section.title} className="flex gap-4">
                      <span className="material-symbols-outlined text-[var(--color-burgundy)] text-xl shrink-0 mt-0.5" aria-hidden="true">
                        {idx === 0 ? "restaurant" : idx === 1 ? "room_service" : "icecream"}
                      </span>
                      <div>
                        <p className="font-bold text-sm text-[var(--color-ink)]">{section.title}</p>
                        <p className="text-sm text-[var(--color-ink-muted)] leading-snug mt-1">{section.items.join(" o ")}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
              <Link href={getLocalizedPath(lang as Locale, "menu")} className="ui-btn-outline w-full justify-center mt-10">
                Ver platos de hoy
              </Link>
            </div>

            {/* Large Image */}
            <div className="relative rounded-2xl overflow-hidden shadow-lg min-h-[400px] h-full">
              <img src="/photos/set_20260219_215030.jpg" alt="Rabo de toro estofado" className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1F0A0E] via-[#1F0A0E]/60 to-transparent p-8 md:p-12">
                <span className="bg-[var(--color-gold)] text-[var(--color-burgundy-dark)] px-3 py-1.5 text-[0.65rem] font-extrabold tracking-[0.2em] uppercase mb-4 inline-block rounded-sm">Especial de la casa</span>
                <h3 className="ui-title text-white text-3xl md:text-4xl mb-3">Rabo de Toro Estofado</h3>
                <p className="text-white/80 text-sm md:text-base max-w-md leading-relaxed">Una receta secreta de la casa, cocinada a fuego lento durante 6 horas. Se deshace en la boca.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. VINOS CON CARÁCTER - Asymmetric Layout */}
      <section className="ui-section">
        <div className="ui-container ui-split-grid items-center">
          <div className="space-y-8 md:pr-12 md:order-1 order-2">
            <div>
              <p className="ui-eyebrow text-[var(--color-gold)] tracking-widest">Nuestra Bodega</p>
              <h2 className="ui-title ui-title--xl mt-2 leading-tight">Vinos con Carácter</h2>
              <p className="ui-copy text-lg mt-4 text-[var(--color-ink-muted)] leading-relaxed">
                Seleccionamos los mejores vinos de la tierra y denominaciones de origen nacionales para acompañar cada bocado. Déjate aconsejar por nuestro sumiller.
              </p>
            </div>

            <ul className="space-y-6 m-0 p-0 border-y border-[var(--color-border)] py-6">
              {[
                { name: "Ribera del Duero · Pago de los Capellanes", detail: "Tinto Roble, 2021", price: "24€" },
                { name: "Rioja · Marqués de Murrieta", detail: "Reserva, 2018", price: "32€" },
                { name: "Vino de la Casa · Granada", detail: "Selección especial Bar León", price: "14€" },
              ].map(wine => (
                <li key={wine.name} className="flex justify-between items-start gap-4">
                  <div>
                    <h4 className="font-bold text-[var(--color-ink)] text-base">{wine.name}</h4>
                    <p className="text-sm text-[var(--color-ink-muted)] mt-0.5">{wine.detail}</p>
                  </div>
                  <span className="font-display font-bold text-xl text-[var(--color-burgundy)] shrink-0">{wine.price}</span>
                </li>
              ))}
            </ul>

            <Link href={getLocalizedPath(lang as Locale, "vinos")} className="inline-block border-b border-[var(--color-ink)] text-[var(--color-ink)] font-bold pb-1 hover:text-[var(--color-burgundy)] hover:border-[var(--color-burgundy)] transition-colors">
              Ver carta de vinos completa
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4 md:order-2 order-1 aspect-square md:aspect-auto">
            <div className="grid gap-4">
              <div className="bg-[var(--color-paper-warm)] rounded-2xl overflow-hidden h-full flex flex-col items-center justify-center p-6 text-center shadow-inner border border-[var(--color-border)]">
                <span className="material-symbols-outlined text-[var(--color-burgundy)] text-4xl mb-3">tapas</span>
                <p className="font-bold text-[var(--color-ink)] uppercase tracking-wider text-sm">Tapas Gratis</p>
                <p className="text-xs text-[var(--color-ink-muted)] mt-2">Con cada consumición, una alegría.</p>
              </div>
              <div className="rounded-2xl overflow-hidden relative shadow-md aspect-square">
                <img src="/photos/set_20260219_204144.jpg" className="absolute inset-0 w-full h-full object-cover" alt="Plato de Calamares" />
              </div>
            </div>
            <div className="grid gap-4 pt-8 md:pt-12">
              <div className="bg-[var(--color-primary)] rounded-2xl overflow-hidden h-full flex flex-col items-center justify-center p-6 text-center text-white shadow-lg">
                <span className="material-symbols-outlined text-white text-4xl mb-3 opacity-90">wine_bar</span>
                <p className="font-bold uppercase tracking-wider text-sm drop-shadow-sm">Vinos Locales</p>
                <p className="text-xs text-white/80 mt-2">Apoyamos el producto de Granada.</p>
              </div>
              <div className="rounded-2xl overflow-hidden relative shadow-md aspect-square">
                <img src="/photos/set_20260219_203756.jpg" className="absolute inset-0 w-full h-full object-cover" alt="Jamón ibérico" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. RINCÓN COFRADE - Dark Immersion Section */}
      <section className="ui-section bg-[#18080B] text-white py-20 md:py-32 overflow-hidden">
        <div className="ui-container ui-split-grid items-center">
          <div className="relative z-10 space-y-6">
            <span className="inline-flex items-center gap-2 border border-white/20 rounded-full px-4 py-1.5 text-[0.65rem] font-bold tracking-[0.2em] uppercase text-[var(--color-gold)]">
              <span className="material-symbols-outlined text-base">church</span> Tradición Viva
            </span>
            <h2 className="ui-title ui-title--xl text-white">Rincón Cofrade</h2>
            <p className="text-white/70 text-lg leading-relaxed max-w-md">
              Sumérgete en la pasión de la Semana Santa granadina. Nuestras paredes son un museo vivo de carteles históricos, recuerdos y la devoción de nuestra tierra. Un espacio de encuentro para cofrades todo el año.
            </p>
            <Link href={getLocalizedPath(lang as Locale, "hemeroteca")} className="ui-btn bg-[var(--color-primary)] border-[var(--color-primary)] text-white hover:bg-white hover:text-[var(--color-ink)] hover:border-white mt-4">
              Ver Archivo Histórico
            </Link>
          </div>

          <div className="relative h-[300px] md:h-[500px] w-full mt-10 md:mt-0 flex items-center justify-center">
            <div className="absolute w-[60%] md:w-[50%] h-[80%] right-[5%] bottom-[10%] rounded-xl shadow-2xl overflow-hidden transform rotate-3 z-10 border-4 border-white/10">
              <img src="/photos/set_20260219_203743.jpg" className="w-full h-full object-cover sepia-[0.3]" alt="Paso semana santa" />
            </div>
            <div className="absolute w-[50%] md:w-[45%] h-[70%] left-[5%] top-[5%] rounded-xl shadow-2xl overflow-hidden transform -rotate-6 z-0 border-4 border-white/5 opacity-80">
              <img src="/photos/set_20260219_203734.jpg" className="w-full h-full object-cover grayscale opacity-60 mix-blend-screen" alt="Decoración cofrade" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
