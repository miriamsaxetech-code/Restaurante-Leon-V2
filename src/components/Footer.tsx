import type { ContactPlaceholder } from "@/content/schema";

export function Footer({ contact }: { contact: ContactPlaceholder }) {
    return (
        <footer className="bg-white dark:bg-[#150a0b] pt-12 pb-8 px-6 border-t border-gray-100 dark:border-white/5 mt-auto w-full">
            <div className="max-w-md mx-auto flex flex-col items-center text-center gap-8">
                <div className="flex items-center gap-2 opacity-80">
                    <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>pets</span>
                    <span className="font-bold text-secondary dark:text-white tracking-tight">BAR LEÓN 1959</span>
                </div>

                <p className="text-secondary font-bold text-sm dark:text-gray-300 italic">
                    "Ni falta que me importa. Qué situación."
                </p>

                <div className="flex gap-6">
                    <a className="text-secondary hover:text-primary dark:text-gray-400 transition-colors" href="#">
                        <span className="material-symbols-outlined">photo_camera</span>
                    </a>
                    <a className="text-secondary hover:text-primary dark:text-gray-400 transition-colors" href="#">
                        <span className="material-symbols-outlined">public</span>
                    </a>
                    <a className="text-secondary hover:text-primary dark:text-gray-400 transition-colors" href={contact.mapUrl} target="_blank" rel="noopener noreferrer">
                        <span className="material-symbols-outlined">map</span>
                    </a>
                </div>

                <div className="text-xs text-gray-500 dark:text-gray-600 font-sans space-y-1">
                    <p>{contact.addressLines[0]}, {contact.postalCode} {contact.city}</p>
                    <p>Tlf: {contact.phoneDisplay}</p>
                    <p className="mt-4 opacity-50">© 2026 Restaurante Bar León.</p>
                </div>
            </div>
        </footer>
    );
}
