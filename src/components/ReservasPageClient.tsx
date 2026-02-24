"use client";

import { useState } from "react";
import Link from "next/link";
import { getLocalizedPath } from "@/i18n/routes";
import type { Locale } from "@/i18n/config";

export function ReservasPageClient({ lang }: { lang: string }) {
    const [partySize, setPartySize] = useState("2");
    const [date, setDate] = useState("2026-10-24");
    const [service, setService] = useState("lunch");
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert(`Confirmación simulada en WhatsApp para:\n\n${partySize} personas\n${date}\nTurno: ${service}\nNombre: ${name}\nTeléfono: ${phone}`);
    };

    return (
        <form onSubmit={handleSubmit} className="w-full min-h-screen flex flex-col bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display transition-colors duration-200 antialiased overflow-x-hidden">
            {/* Header is handled globally */}

            <main className="flex-1 px-6 pb-24 max-w-lg mx-auto w-full">
                {/* Tone Message */}
                <div className="mb-8 mt-4 p-4 rounded-xl bg-primary/5 dark:bg-primary/20 border border-primary/10 dark:border-primary/10">
                    <p className="text-primary dark:text-[#E8B4BC] text-lg font-medium italic leading-snug text-center">
                        "No pedimos tarjeta. Pedimos formalidad. Si reservas y no vienes, le quitas el sitio a un vecino."
                    </p>
                </div>

                {/* Party Size */}
                <section className="mb-10">
                    <h3 className="text-2xl font-bold mb-5 text-slate-800 dark:text-slate-100">¿Cuántos seréis?</h3>
                    <div className="flex justify-between items-center gap-2 overflow-x-auto no-scrollbar pb-2">
                        {["1", "2", "3", "4", "5+"].map(size => (
                            <label key={size} className="group relative flex-shrink-0 cursor-pointer text-secondary">
                                <input
                                    className="peer sr-only"
                                    name="party_size"
                                    type="radio"
                                    value={size}
                                    checked={partySize === size}
                                    onChange={(e) => setPartySize(e.target.value)}
                                />
                                <div className="size-14 md:size-16 rounded-full bg-surface-light dark:bg-surface-dark border-2 border-transparent peer-checked:bg-primary peer-checked:text-white dark:peer-checked:bg-primary peer-checked:border-primary flex items-center justify-center transition-all duration-300 shadow-sm">
                                    <span className="text-xl font-semibold">{size}</span>
                                </div>
                            </label>
                        ))}
                    </div>
                </section>

                {/* Date Picker */}
                <section className="mb-10">
                    <h3 className="text-2xl font-bold mb-4 text-slate-800 dark:text-slate-100">¿Cuándo vienes?</h3>
                    <div className="relative">
                        <input
                            className="w-full bg-surface-light dark:bg-surface-dark text-slate-900 dark:text-slate-100 border-0 rounded-lg p-5 text-lg font-sans shadow-sm outline-none appearance-none min-h-[72px] focus:ring-2 focus:ring-primary"
                            type="date"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            required
                        />
                        <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-primary dark:text-primary/70">
                            <span className="material-symbols-outlined text-3xl">calendar_month</span>
                        </div>
                    </div>
                </section>

                {/* Service Selection */}
                <section className="mb-10">
                    <h3 className="text-2xl font-bold mb-4 text-slate-800 dark:text-slate-100">¿Qué turno?</h3>
                    <div className="flex flex-col gap-4">
                        <label className="cursor-pointer relative text-secondary">
                            <input
                                className="peer sr-only"
                                name="service"
                                type="radio"
                                value="lunch"
                                checked={service === "lunch"}
                                onChange={(e) => setService(e.target.value)}
                            />
                            <div className="w-full p-5 rounded-lg bg-surface-light dark:bg-surface-dark border-2 border-transparent peer-checked:border-primary peer-checked:bg-primary/5 dark:peer-checked:bg-primary/20 transition-all duration-200 flex items-center justify-between group">
                                <div className="flex items-center gap-4">
                                    <div className="size-12 rounded-full bg-primary/10 dark:bg-primary/30 flex items-center justify-center text-primary dark:text-white group-peer-checked:bg-primary group-peer-checked:text-white">
                                        <span className="material-symbols-outlined">wb_sunny</span>
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-xl font-bold text-slate-900 dark:text-white">Almuerzo</span>
                                        <span className="text-sm font-sans text-slate-500 dark:text-slate-400">13:00 - 15:30</span>
                                    </div>
                                </div>
                            </div>
                        </label>

                        <label className="cursor-pointer relative text-secondary">
                            <input
                                className="peer sr-only"
                                name="service"
                                type="radio"
                                value="dinner"
                                checked={service === "dinner"}
                                onChange={(e) => setService(e.target.value)}
                            />
                            <div className="w-full p-5 rounded-lg bg-surface-light dark:bg-surface-dark border-2 border-transparent peer-checked:border-primary peer-checked:bg-primary/5 dark:peer-checked:bg-primary/20 transition-all duration-200 flex items-center justify-between group">
                                <div className="flex items-center gap-4">
                                    <div className="size-12 rounded-full bg-primary/10 dark:bg-primary/30 flex items-center justify-center text-primary dark:text-white group-peer-checked:bg-primary group-peer-checked:text-white">
                                        <span className="material-symbols-outlined">nights_stay</span>
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-xl font-bold text-slate-900 dark:text-white">Cena</span>
                                        <span className="text-sm font-sans text-slate-500 dark:text-slate-400">20:00 - 23:00</span>
                                    </div>
                                </div>
                            </div>
                        </label>
                    </div>
                </section>

                {/* Contact Details */}
                <section className="mb-8">
                    <h3 className="text-2xl font-bold mb-4 text-slate-800 dark:text-slate-100">Tus datos</h3>
                    <div className="space-y-4">
                        <div className="relative group">
                            <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors">
                                <span className="material-symbols-outlined">person</span>
                            </div>
                            <input
                                className="w-full bg-surface-light dark:bg-surface-dark text-slate-900 dark:text-slate-100 placeholder-slate-400 rounded-lg py-5 pl-14 pr-5 text-lg font-sans border-0 outline-none transition-shadow focus:ring-2 focus:ring-primary"
                                placeholder="Nombre completo"
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        </div>
                        <div className="relative group">
                            <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors">
                                <span className="material-symbols-outlined">smartphone</span>
                            </div>
                            <input
                                className="w-full bg-surface-light dark:bg-surface-dark text-slate-900 dark:text-slate-100 placeholder-slate-400 rounded-lg py-5 pl-14 pr-5 text-lg font-sans border-0 outline-none transition-shadow focus:ring-2 focus:ring-primary"
                                placeholder="Teléfono móvil"
                                type="tel"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                required
                            />
                        </div>
                    </div>
                </section>
            </main>

            {/* Fixed Bottom CTA */}
            <div className="fixed bottom-[calc(4rem+env(safe-area-inset-bottom,0px))] md:bottom-0 left-0 w-full p-4 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md border-t border-slate-200 dark:border-white/5 z-20">
                <div className="max-w-lg mx-auto flex flex-col gap-3">
                    <button type="submit" className="w-full bg-primary hover:bg-red-900 text-white text-xl font-bold py-4 px-6 rounded-full shadow-lg shadow-primary/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer">
                        <span>Confirmar Reserva</span>
                        <span className="material-symbols-outlined text-2xl">check</span>
                    </button>
                    <p className="text-center text-xs text-slate-500 dark:text-slate-400 font-sans">
                        Te enviaremos un WhatsApp de confirmación.
                    </p>
                </div>
            </div>
        </form>
    );
}
