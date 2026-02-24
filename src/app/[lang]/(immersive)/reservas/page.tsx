import type { Metadata } from "next";
import { ReservasPageClient } from "@/components/ReservasPageClient";

export function generateStaticParams() {
    return [{ lang: "es" }, { lang: "en" }, { lang: "fr" }];
}

export const metadata: Metadata = {
    title: "Reservar Mesa - Restaurante Bar León",
    description: "Solicita tu reserva en el Restaurante Bar León de forma rápida y sencilla.",
};

export default async function ReservasPage({
    params,
}: {
    params: Promise<{ lang: string }>;
}) {
    const { lang } = await params;

    return <ReservasPageClient lang={lang as string} />;
}
