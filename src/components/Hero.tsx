/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useLanguage } from "../context/LanguageContext";

interface HeroProps {
  onOpenCv: () => void;
  onNavigate?: (page: string) => void;
}

export default function Hero({ onOpenCv, onNavigate }: HeroProps) {
  const { t, language } = useLanguage();

  return (
    <section id="hero-section" className="bg-[#041B42] text-white overflow-hidden">
      {/* Contained Native-Aspect Photography (Zero Desktop Head Crop & Zero Upscale Blur) */}
      <div className="max-w-7xl mx-auto w-full px-6 md:px-12 pt-5 md:pt-7">
        <div className="aspect-[16/10] w-full bg-[#041B42] overflow-hidden">
          <img
            src="/assets/aistudio/image_a1d90ad6.png"
            alt="Philip Leakey Okello alongside Principal Secretary Raymond Omollo during an official executive engagement in Nairobi"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-top img-sharp"
          />
        </div>
      </div>

      {/* Clean Brand Navy Title Band Directly Beneath Photograph */}
      <div className="max-w-7xl mx-auto w-full px-6 md:px-12 py-8 md:py-10">
        <div className="max-w-4xl">
          <h1 className="font-serif text-4xl md:text-6xl font-bold tracking-tight text-white mb-3 leading-[1.08] text-balance">
            {t("heroTitle")}
          </h1>

          <p className="text-lg md:text-xl font-serif text-[#FF851B] font-semibold mb-4 leading-relaxed">
            {language === "sw"
              ? "Mkurugenzi Mkuu / CEO, PSRA, Kiongozi wa Mikakati, Utawala na Sera"
              : language === "fr"
              ? "Directeur Général / CEO, PSRA, Stratégie, Gouvernance & Politique Publique"
              : "Director General / CEO, PSRA, Strategy, Governance & Policy Leader"}
          </p>

          <p className="text-sm md:text-base font-sans font-light text-slate-100 mb-6 leading-relaxed">
            {t("heroDesc")}
          </p>

          {/* Primary Actions */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => (onNavigate ? onNavigate("biography") : (window.location.hash = "biography"))}
              className="bg-[#F26D00] hover:bg-[#D45B00] text-white text-[11px] font-sans tracking-wider font-bold uppercase px-4 py-2 transition-colors cursor-pointer"
            >
              {t("viewDossier")}
            </button>

            <button
              onClick={onOpenCv}
              className="bg-white/15 hover:bg-white/25 text-white text-[11px] font-sans tracking-wider font-semibold uppercase px-4 py-2 transition-colors cursor-pointer"
            >
              {t("viewCv")}
            </button>

            <button
              onClick={() => (onNavigate ? onNavigate("contact") : (window.location.hash = "contact"))}
              className="text-[11px] font-sans text-slate-100 hover:text-[#FF851B] uppercase tracking-wider transition-colors py-2 px-2 cursor-pointer"
            >
              Connect Directly
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
