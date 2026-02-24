"use client";

import Link from "next/link";
import { getLocalizedPath } from "@/i18n/routes";
import type { Locale } from "@/i18n/config";

export function HemerotecaPageClient({ lang }: { lang: string }) {
    return (
        <div className="w-full min-h-screen flex flex-col bg-background-light dark:bg-background-dark font-hemeroteca-display text-slate-900 dark:text-slate-100 overflow-x-hidden">
            <div className="relative w-full flex-1 flex flex-col max-w-md mx-auto shadow-2xl overflow-hidden bg-background-dark">
                {/* Content  */}
                <div className="relative w-full h-[60vh] min-h-[480px] flex flex-col justify-end p-6 overflow-hidden">
                    <div className="absolute inset-0 z-0 bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDsCxW_Fmi-i4Xig4KiSBbbrLsll6wph-V3srVK0ZeqvFZgJ6kxq_KfP5Ta22UnqW7B_B-YbDC7LHt6N2VAG871Efp9mCcltKiOCSq_RTmS-mXvBWdK5PFbDf_XQjoF3dct--kk5-IziPDnCRX84vUZqT5xoduHsh3vm3uPoH-wjvLjSBCA0BeP0igg9ANbvYcqhmpdp-wHVT_5Qk8NXAqc80dZ3Sm1JOYCIxfmxWtYCwLBUwTI2w6xeK9BjFstJzYems0Si5YuZN92')" }}>
                        <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/60 to-background-dark/30 mix-blend-multiply"></div>
                        <div className="absolute inset-0 bg-gradient-to-t from-background-dark to-transparent"></div>
                    </div>
                    <div className="relative z-10 text-center space-y-4 pb-4">
                        <div className="w-12 h-1 bg-primary mx-auto rounded-full mb-2"></div>
                        <h1 className="font-hemeroteca-serif text-5xl font-bold text-gold drop-shadow-lg leading-tight">Hemeroteca<br />Cofrade</h1>
                        <p className="text-slate-200 text-lg font-light tracking-wide italic font-hemeroteca-serif opacity-90">"La fe y el arte en las paredes del León"</p>
                    </div>
                </div>

                {/* Intro */}
                <section className="px-8 py-10 text-center relative bg-background-dark">
                    <p className="text-slate-300 leading-relaxed font-light text-base">El <strong className="text-gold font-medium">Restaurante Bar León</strong> no es solo un lugar de encuentro, es un santuario donde la fe y la cultura se unen en cada rincón.</p>
                </section>

                {/* Gallery */}
                <section className="px-4 pb-8 space-y-6 bg-background-dark flex-1">
                    <h3 className="text-center font-hemeroteca-serif text-2xl text-slate-100 mb-6 flex items-center justify-center gap-4"><span className="h-px w-8 bg-gold/30"></span>Archivo Histórico<span className="h-px w-8 bg-gold/30"></span></h3>
                    <div className="columns-2 gap-4 space-y-4">
                        {/* Item */}
                        <div className="break-inside-avoid">
                            <div className="group relative overflow-hidden rounded-md border border-gold/20 hover:border-gold/50 transition-all duration-500 bg-background-dark shadow-lg">
                                <div className="aspect-[2/3] w-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105 opacity-90 hover:opacity-100" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAU_J6S9uqP87zq7BSL6NUJeJmGniSHgc1uRXBAEcoueZCQaHCaVoQ2BNLbPZZCkzNgnUblKBx1HnfXSbhFi_LIMD6YmHfBgYG4m6H3mh7MxHL1JU0dVtK3u27O7EwjDg8vOw2dYZvwNYZQ27EsYejmKlYuT0v_KopkUdlMc0fgM9ci4K3qK35OBvZg-dAmYaL4Ajzm5K4o043UDA3zwwqStKguoeWCn0tblcPzZjib5gEgUpxpbnqXeedHSojZCutg2i8_-hXYwhnU')" }}></div>
                                <div className="p-3 bg-gradient-to-t from-black to-transparent absolute bottom-0 w-full"><p className="text-gold text-xs font-bold uppercase tracking-widest mb-0.5">Semana Santa</p><p className="text-white font-hemeroteca-serif text-lg leading-none">1994</p></div>
                            </div>
                        </div>
                        {/* Item */}
                        <div className="break-inside-avoid">
                            <div className="group relative overflow-hidden rounded-md border border-gold/20 hover:border-gold/50 transition-all duration-500 bg-background-dark shadow-lg">
                                <div className="aspect-[3/4] w-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105 opacity-90 hover:opacity-100" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBwBmXMH2uOL4kCFt4uhjQ6EBbPpHpxvGrRFA3ifV23O4I8o326YkDVbrAuQlZGFdBuekMld3uRbbGO_cYmXy1mjYXYDUwx0GYJWwnSDnhAuV_9xr4OLjEmeaTa2AK6L6LweuzaKsy6_2IizKWeZnq1-WmzJztUPGpI7cGJvuh1u38ksT9vCi1kw5vmfizn415SYJ9stnI2d5KaoHRqY-OorefEAhG7dDN8GFXoqbJLU52mO67Fj9YaDowQqof-rnCX4xF-VuobqhRl')" }}></div>
                                <div className="p-3 bg-gradient-to-t from-black to-transparent absolute bottom-0 w-full"><p className="text-gold text-xs font-bold uppercase tracking-widest mb-0.5">Semana Santa</p><p className="text-white font-hemeroteca-serif text-lg leading-none">2002</p></div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>

        </div>
    );
}
