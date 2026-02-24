import { notFound } from "next/navigation";
import type { Metadata } from "next";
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

    return <HemerotecaPageClient lang={lang as string} />;
}
