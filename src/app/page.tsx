import Image from "next/image";
import { SplashLanguageEntry } from "@/components/SplashLanguageEntry";
import { getImageAsset, imageCollections } from "@/content/images";

export default function SplashPage() {
  const splashHero = getImageAsset(imageCollections.splash.hero);

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden bg-[#12090B]">
      <div className="absolute inset-0 z-0">
        <Image
          src={splashHero.src}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-35"
        />
        <div className="absolute inset-0 bg-[rgba(62,16,25,0.72)]" />
      </div>

      <SplashLanguageEntry initialLang="es" />
    </div>
  );
}
