import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict = await getDictionary(lang as Locale);

  return (
    <section className="ui-container ui-section">
      <h1 className="ui-heading-1" style={{ marginBottom: "0.5rem" }}>
        {dict.home.title}
      </h1>
      <p className="ui-muted">{dict.home.subtitle}</p>
    </section>
  );
}
