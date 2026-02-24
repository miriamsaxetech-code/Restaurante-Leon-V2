import type { Locale } from "@/i18n/config";
import type { Metadata } from "next";
import { getDictionary } from "@/i18n/dictionaries";
import { getRestaurantContent } from "@/content";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const content = getRestaurantContent(lang as Locale);
  return {
    title: content.seo.titleContact,
    description: content.seo.descriptionContact,
  };
}

export default async function ContactoPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict = await getDictionary(lang as Locale);
  const content = getRestaurantContent(lang as Locale);

  return (
    <section className="ui-container ui-section">
      <h1 className="ui-heading-1" style={{ marginBottom: "2rem" }}>
        {dict.contacto.title}
      </h1>
      <dl style={{ display: "grid", gap: "1.5rem" }}>
        <div>
          <dt style={{ fontWeight: 500 }}>{dict.contacto.address}</dt>
          <dd className="ui-muted" style={{ margin: 0 }}>
            {content.contact.addressLines.join(", ")}, {content.contact.postalCode} {content.contact.city}
          </dd>
        </div>
        <div>
          <dt style={{ fontWeight: 500 }}>{dict.contacto.phone}</dt>
          <dd className="ui-muted" style={{ margin: 0 }}>
            <a href={`tel:${content.contact.phone.replace(/\s+/g, "")}`} style={{ color: "var(--color-burgundy)" }}>
              {content.contact.phone}
            </a>
          </dd>
        </div>
        <div>
          <dt style={{ fontWeight: 500 }}>{dict.contacto.hours}</dt>
          <dd className="ui-muted" style={{ margin: 0, display: "grid", gap: "0.25rem" }}>
            {content.contact.hours.map((row) => (
              <span key={row.days}>{row.days}: {row.hours}</span>
            ))}
          </dd>
        </div>
        <div>
          <dt style={{ fontWeight: 500 }}>{dict.contacto.email}</dt>
          <dd className="ui-muted" style={{ margin: 0 }}>
            <a href={`mailto:${content.contact.email}`} style={{ color: "var(--color-burgundy)" }}>
              {content.contact.email}
            </a>
          </dd>
        </div>
      </dl>
    </section>
  );
}
