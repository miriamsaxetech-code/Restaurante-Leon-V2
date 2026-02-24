import Image from "next/image";
import Link from "next/link";
import { Inter, Playfair_Display } from "next/font/google";

const fontBody = Inter({
    subsets: ["latin"],
    display: "swap",
    variable: "--font-body-next",
});

const fontDisplay = Playfair_Display({
    subsets: ["latin"],
    display: "swap",
    variable: "--font-display-next",
});

export default function SplashPage() {
    return (
        <div className={`fixed inset-0 z-[9999] bg-[#11080A] flex flex-col items-center justify-center overflow-hidden ${fontBody.variable} ${fontDisplay.variable}`}>
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/photos/optimized/bar-leon-granada-hero.webp"
                    alt=""
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover object-[center_15%] opacity-40 mix-blend-luminosity"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#11080A] via-transparent to-[#11080A]/80" />
            </div>

            {/* Content */}
            <div className="relative z-10 flex flex-col items-center w-full px-6 ui-animate-fade-in">
                <div className="w-16 h-16 mb-8 opacity-80">
                    <img src="/brand/Logo-Gemini.svg" alt="Bar León" className="w-full h-full object-contain" style={{ filter: 'brightness(0) invert(1) sepia(1) saturate(5) hue-rotate(10deg)' }} />
                </div>

                <div className="flex flex-col items-center mb-16 text-center">
                    <span className="text-xl md:text-2xl font-display italic text-white/70 tracking-wide mb-2">Restaurante Bar</span>
                    <h1 className="font-display font-bold text-6xl md:text-7xl tracking-[0.15em] text-white leading-none uppercase ml-2">
                        LEÓN
                    </h1>
                    <span className="text-[0.65rem] tracking-[0.3em] text-[var(--color-gold)] uppercase mt-6 opacity-80">Granada · 1959</span>
                </div>

                {/* Language Selection */}
                <div className="flex flex-col items-center gap-6 w-full max-w-xs ui-animate-fade-up" style={{ animationDelay: '0.4s' }}>
                    <p className="text-xs tracking-[0.2em] text-white/50 uppercase mb-2">Selecciona tu idioma</p>
                    <div className="flex flex-col gap-3 w-full">
                        <Link href="/es" className="group relative w-full flex items-center justify-center p-4 border border-white/20 rounded-full bg-white/5 hover:bg-white/10 transition-all backdrop-blur-md overflow-hidden text-center no-underline">
                            <span className="relative z-10 text-sm tracking-[0.15em] font-sans font-medium text-white uppercase group-hover:text-[var(--color-gold)] transition-colors">Español</span>
                        </Link>
                        <Link href="/en" className="group relative w-full flex items-center justify-center p-4 border border-white/20 rounded-full bg-white/5 hover:bg-white/10 transition-all backdrop-blur-md overflow-hidden text-center no-underline">
                            <span className="relative z-10 text-sm tracking-[0.15em] font-sans font-medium text-white uppercase group-hover:text-[var(--color-gold)] transition-colors">English</span>
                        </Link>
                        <Link href="/fr" className="group relative w-full flex items-center justify-center p-4 border border-white/20 rounded-full bg-white/5 hover:bg-white/10 transition-all backdrop-blur-md overflow-hidden text-center no-underline">
                            <span className="relative z-10 text-sm tracking-[0.15em] font-sans font-medium text-white uppercase group-hover:text-[var(--color-gold)] transition-colors">Français</span>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
