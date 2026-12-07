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
      {/* Primary Executive Photography */}
      <div className="max-w-7xl mx-auto w-full px-6 md:px-12 pt-3 md:pt-4">
        <div className="aspect-[3/2] max-h-[500px] w-full bg-[#041B42] overflow-hidden">
          <img
            src="/assets/aistudio/WhatsApp_Image_2026-12-07_at_7.10.09_PM__1__e2f6dd3e.jpeg"
            alt="Philip Leakey Okello with Principal Secretary Raymond Omollo during an official executive engagement in Nairobi"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-[50%_18%]"
          />
        </div>
      </div>

      {/* Compact Mandate & Executive Actions Band */}
      <div className="max-w-7xl mx-auto w-full px-6 md:px-12 py-5 md:py-7">
        <div className="max-w-4xl">
          <h1 className="font-serif text-2xl md:text-4xl font-bold tracking-tight text-white mb-2.5 leading-snug text-balance">
            {language === "sw" ? (
              <>
                Mkurugenzi Mkuu / CEO, PSRA{" "}
                <span className="text-[#FF851B]">· Mikakati, Utawala na Sera</span>
              </>
            ) : language === "fr" ? (
              <>
                Directeur Général / CEO, PSRA{" "}
                <span className="text-[#FF851B]">· Stratégie, Gouvernance &amp; Politique</span>
              </>
            ) : (
              <>
                Director General / CEO, PSRA{" "}
                <span className="text-[#FF851B]">· Strategy, Governance &amp; Policy</span>
              </>
            )}
          </h1>

          <p className="text-sm md:text-base font-sans font-light text-slate-100 mb-4 leading-relaxed max-w-3xl">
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
