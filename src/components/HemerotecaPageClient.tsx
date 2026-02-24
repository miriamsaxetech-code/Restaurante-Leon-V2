"use client";

import Image from "next/image";
import type { PressMention } from "@/content/schema";
import { getImageAlt, getImageAsset, imageCollections } from "@/content/images";

type HemerotecaProps = {
    lang: string;
    pressMentions: PressMention[];
    brandName: string;
    cofradeBody: string;
};

export function HemerotecaPageClient({ lang, pressMentions, brandName, cofradeBody }: HemerotecaProps) {
    const heroKey = imageCollections.hemeroteca.hero;
    const heroImage = getImageAsset(heroKey);
    const stripKeys = imageCollections.hemeroteca.strip;

    return (
        <div className="w-full min-h-screen flex flex-col bg-background-light dark:bg-background-dark font-hemeroteca-display text-slate-900 dark:text-slate-100 overflow-x-hidden">
            <div className="relative w-full flex-1 flex flex-col max-w-md mx-auto shadow-2xl overflow-hidden bg-background-dark">
                {/* Hero */}
                <div className="relative w-full h-[60vh] min-h-[480px] flex flex-col justify-end p-6 overflow-hidden">
                    <div className="absolute inset-0 z-0">
                        <Image
                            src={heroImage.src}
                            alt={getImageAlt(heroKey, lang)}
                            fill
                            priority
                            sizes="(max-width: 768px) 100vw, 28rem"
                            className="object-cover object-center"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/60 to-background-dark/30 mix-blend-multiply"></div>
                        <div className="absolute inset-0 bg-gradient-to-t from-background-dark to-transparent"></div>
                    </div>
                    <div className="relative z-10 text-center space-y-4 pb-4">
                        <div className="w-12 h-1 bg-primary mx-auto rounded-full mb-2"></div>
                        <h1 className="font-hemeroteca-serif text-5xl font-bold text-gold drop-shadow-lg leading-tight">Hemeroteca<br />Cofrade</h1>
                    </div>
                </div>

                {/* Intro — cofrade body from content */}
                <section className="px-8 py-10 text-center relative bg-background-dark">
                    <p className="text-slate-300 leading-relaxed font-light text-base">{cofradeBody}</p>
                </section>

                <section className="px-4 pb-6 bg-background-dark">
                    <div className="grid grid-cols-3 gap-2">
                        {stripKeys.map((key) => {
                            const image = getImageAsset(key);
                            return (
                                <div key={key} className="relative aspect-[4/5] overflow-hidden rounded-sm border border-gold/15">
                                    <Image
                                        src={image.src}
                                        alt={getImageAlt(key, lang)}
                                        fill
                                        sizes="(max-width: 768px) 31vw, 8rem"
                                        className="object-cover object-center"
                                    />
                                </div>
                            );
                        })}
                    </div>
                </section>

                {/* Press mentions */}
                {pressMentions.length > 0 && (
                    <section className="px-4 pb-8 space-y-6 bg-background-dark flex-1">
                        <h3 className="text-center font-hemeroteca-serif text-2xl text-slate-100 mb-6 flex items-center justify-center gap-4">
                            <span className="h-px w-8 bg-gold/30"></span>
                            Prensa
                            <span className="h-px w-8 bg-gold/30"></span>
                        </h3>
                        <ul className="space-y-4">
                            {pressMentions.map((mention, i) => (
                                <li key={i} className="border border-gold/20 rounded-md p-4 bg-background-dark">
                                    <p className="text-gold text-xs font-bold uppercase tracking-widest mb-1">{mention.outlet}</p>
                                    <p className="text-slate-200 font-hemeroteca-serif text-lg leading-snug">
                                        {mention.url ? (
                                            <a href={mention.url} target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors">
                                                {mention.title}
                                            </a>
                                        ) : (
                                            mention.title
                                        )}
                                    </p>
                                </li>
                            ))}
                        </ul>
                    </section>
                )}
            </div>
        </div>
    );
}
