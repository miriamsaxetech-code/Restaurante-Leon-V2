import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { MenuSearch } from "@/components/MenuSearch";

const sections = ["tapas", "raciones", "carnes", "pescados", "postres", "vinos"] as const;

export default async function MenuPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict = await getDictionary(lang as Locale);

  return (
    <div className="ui-container ui-section">
      <h1 className="ui-heading-1" style={{ marginBottom: "1rem" }}>
        {dict.menu.title}
      </h1>

      <MenuSearch chips={dict.menu.chips} searchPlaceholder={dict.menu.search} />

      {sections.map((key) => (
        <section
          key={key}
          id={`section-${key}`}
          aria-labelledby={`heading-${key}`}
          style={{ paddingBlock: "2rem" }}
        >
          <h2 id={`heading-${key}`} className="ui-heading-2" style={{ marginBottom: "1rem" }}>
            {dict.menu.chips[key]}
          </h2>
          <hr className="ui-divider" />
          <p className="ui-muted">Contenido de la sección {dict.menu.chips[key]}.</p>
        </section>
      ))}
    </div>
  );
}
