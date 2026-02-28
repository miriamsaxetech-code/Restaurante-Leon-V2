import type { Locale } from "@/i18n/config";
import type { Metadata } from "next";
import { getDictionary } from "@/i18n/dictionaries";
import { getRestaurantContent } from "@/content";
import { EditorialPage } from "@/components/editorial/EditorialPage";
import { FramedSection } from "@/components/editorial/FramedSection";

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
    <EditorialPage className="w-full" containerClassName="ed-rhythm">
      <div className="space-y-6">
        <h1 className="ui-heading-1">{dict.contacto.title}</h1>
        <FramedSection>
          <dl className="grid gap-6">
            <div>
              <dt className="font-medium">{dict.contacto.address}</dt>
              <dd className="ui-muted m-0">
                {content.contact.addressLines.join(", ")}, {content.contact.postalCode} {content.contact.city}
              </dd>
            </div>
            <div>
              <dt className="font-medium">{dict.contacto.phone}</dt>
              <dd className="ui-muted m-0">
                <a href={`tel:${content.contact.phoneHref}`} className="text-[var(--color-burgundy)]">
                  {content.contact.phoneDisplay}
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-medium">{dict.contacto.hours}</dt>
              <dd className="ui-muted m-0 grid gap-1">
                {content.contact.hours.map((row) => (
                  <span key={row.days}>{row.days}: {row.hours}</span>
                ))}
              </dd>
            </div>
            <div>
              <dt className="font-medium">{dict.contacto.email}</dt>
              <dd className="ui-muted m-0">
                <a href={`mailto:${content.contact.email}`} className="text-[var(--color-burgundy)]">
                  {content.contact.email}
                </a>
              </dd>
            </div>
          </dl>
        </FramedSection>
      </div>
    </EditorialPage>
  );
}
