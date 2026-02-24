import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getRestaurantContent } from "@/content";

export default async function LegalPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict = await getDictionary(lang as Locale);
  const content = getRestaurantContent(lang as Locale);

  return (
    <section className="ui-container ui-section">
      <h1 className="ui-heading-1" style={{ marginBottom: "1rem" }}>{dict.legal.title}</h1>
      <dl style={{ margin: 0, display: "grid", gap: "0.75rem" }}>
        <div>
          <dt style={{ fontWeight: 600 }}>{dict.legal.fields.owner}</dt>
          <dd className="ui-muted" style={{ margin: 0 }}>
            {content.legal.businessName} · {content.legal.legalForm}
          </dd>
        </div>
        <div>
          <dt style={{ fontWeight: 600 }}>{dict.legal.fields.taxId}</dt>
          <dd className="ui-muted" style={{ margin: 0 }}>{content.legal.taxId}</dd>
        </div>
        <div>
          <dt style={{ fontWeight: 600 }}>{dict.legal.fields.address}</dt>
          <dd className="ui-muted" style={{ margin: 0 }}>{content.legal.registeredAddress}</dd>
        </div>
        <div>
          <dt style={{ fontWeight: 600 }}>{dict.legal.fields.contact}</dt>
          <dd className="ui-muted" style={{ margin: 0 }}>{content.legal.contactEmail}</dd>
        </div>
        <div>
          <dt style={{ fontWeight: 600 }}>{dict.legal.fields.purpose}</dt>
          <dd className="ui-muted" style={{ margin: 0 }}>{content.legal.purpose}</dd>
        </div>
        <div>
          <dt style={{ fontWeight: 600 }}>{dict.legal.fields.hosting}</dt>
          <dd className="ui-muted" style={{ margin: 0 }}>{content.legal.hosting}</dd>
        </div>
      </dl>
    </section>
  );
}
