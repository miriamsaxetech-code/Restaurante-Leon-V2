import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export default async function ContactoPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict = await getDictionary(lang as Locale);

  return (
    <section className="ui-container ui-section">
      <h1 className="ui-heading-1" style={{ marginBottom: "2rem" }}>
        {dict.contacto.title}
      </h1>
      <dl style={{ display: "grid", gap: "1.5rem" }}>
        <div>
          <dt style={{ fontWeight: 500 }}>{dict.contacto.address}</dt>
          <dd className="ui-muted" style={{ margin: 0 }}>Calle Ejemplo 1, 24001 León</dd>
        </div>
        <div>
          <dt style={{ fontWeight: 500 }}>{dict.contacto.phone}</dt>
          <dd className="ui-muted" style={{ margin: 0 }}>
            <a href="tel:+34987000000" style={{ color: "var(--color-burgundy)" }}>
              +34 987 000 000
            </a>
          </dd>
        </div>
        <div>
          <dt style={{ fontWeight: 500 }}>{dict.contacto.hours}</dt>
          <dd className="ui-muted" style={{ margin: 0 }}>12:00 – 16:00 / 20:00 – 23:30</dd>
        </div>
      </dl>
    </section>
  );
}
