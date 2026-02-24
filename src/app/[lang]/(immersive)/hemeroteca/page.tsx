import type { Metadata } from "next";
import type { Locale } from "@/i18n/config";
import { getRestaurantContent } from "@/content";
import { HemerotecaPageClient } from "@/components/HemerotecaPageClient";

export function generateStaticParams() {
    return [{ lang: "es" }, { lang: "en" }, { lang: "fr" }];
}

export const metadata: Metadata = {
    title: "Hemeroteca Cofrade - Restaurante Bar León",
    description: "Una mirada histórica a la Semana Santa granadina a través de las paredes del Bar León.",
};

export default async function HemerotecaPage({
    params,
}: {
    params: Promise<{ lang: string }>;
}) {
    const { lang } = await params;
    const content = getRestaurantContent(lang as Locale);

    return (
        <HemerotecaPageClient
            lang={lang}
            pressMentions={content.pressMentions ?? []}
            brandName={content.site.brandName}
            cofradeBody={content.cofrade.body}
        />
    );
}
