/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState, useRef } from "react";
import { useInView } from "motion/react";
import { keyAchievements } from "../data";
import { useLanguage } from "../context/LanguageContext";

function StatCounter({
  value,
  suffix,
  label,
  context,
}: {
  key?: string;
  value: string;
  suffix: string;
  label: string;
  context: string;
}) {
  const [numValue, setNumValue] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  useEffect(() => {
    if (!isInView) return;

    const cleanedValue = value.replace(/,/g, "");
    const targetVal = parseFloat(cleanedValue);

    if (isNaN(targetVal)) {
      setNumValue(0);
      return;
    }

    const duration = 1200;
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeProgress = progress * (2 - progress);
      setNumValue(easeProgress * targetVal);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setNumValue(targetVal);
      }
    };

    requestAnimationFrame(animate);
  }, [isInView, value]);

  const formatValue = () => {
    if (value.includes(".")) {
      return numValue.toFixed(1);
    }
    return Math.floor(numValue).toLocaleString();
  };

  return (
    <div
      ref={ref}
      className="pt-5 border-t-2 border-[#062457]/20 dark:border-white/20 flex flex-col justify-between"
    >
      <div>
        <span className="block text-xs font-sans text-[#062457] dark:text-slate-200 tracking-wider uppercase mb-2 font-bold">
          {label}
        </span>

        <div className="flex items-baseline font-serif text-4xl font-bold text-[#062457] dark:text-white mb-3 tracking-tight tabular-nums">
          <span>{formatValue()}</span>
          <span className="text-[#F26D00] ml-1">{suffix}</span>
        </div>
      </div>

      <p className="text-xs font-sans text-[#2D3748] dark:text-slate-300 leading-relaxed pt-3 border-t border-[#062457]/10 dark:border-white/10">
        {context}
      </p>
    </div>
  );
}

export default function Achievements() {
  const { t, language } = useLanguage();

  const localizedAchievements = keyAchievements.map((ach) => {
    let label = ach.label;
    let context = ach.context;

    if (language === "sw") {
      if (ach.id === "ach-regulated") {
        label = "Watoa Huduma Waliosajiliwa";
        context = "Kampuni za usalama wa kibinafsi zinazosimamiwa chini ya Kanuni za Usalama wa Kibinafsi 2024.";
      } else if (ach.id === "ach-budget") {
        label = "Usimamizi wa Bajeti";
        context = "Usimamizi wa bajeti ya mwaka ya PSRA kwa uzingatiaji kamili wa viwango vya IPSAS na Sheria ya PFM.";
      } else if (ach.id === "ach-assets") {
        label = "Mali za Sacco Zilizosimamiwa";
        context = "Utawala wa bodi na Kamati ya Ukaguzi na Hatari iliyoleta akiba ya KSh 50M katika matawi 10 ya Hazina Sacco.";
      } else if (ach.id === "ach-staff") {
        label = "Watumishi Walioongozwa";
        context = "Uongozi wa timu mbalimbali za Fedha, TEHAMA, Ununuzi, Rasilimali Watu na Uzingatiaji.";
      }
    } else if (language === "fr") {
      if (ach.id === "ach-regulated") {
        label = "Prestataires Agréés";
        context = "Entreprises de sécurité privée régulées à l'échelle nationale selon la réglementation de 2024.";
      } else if (ach.id === "ach-budget") {
        label = "Budget Annuel Géré";
        context = "Gestion budgétaire annuelle de la PSRA conforme aux normes IPSAS et à la loi PFM.";
      } else if (ach.id === "ach-assets") {
        label = "Actifs Sacco Supervisés";
        context = "Gouvernance de conseil et présidence du Comité d'Audit ayant permis 50 M KSh d'économies sur 10 agences.";
      } else if (ach.id === "ach-staff") {
        label = "Collaborateurs Dirigés";
        context = "Direction d'équipes multidisciplinaires en finance, informatique, achats, ressources humaines et conformité.";
      }
    }

    return { ...ach, label, context };
  });

  return (
    <section
      id="metrics"
      className="scroll-mt-28 pt-12 border-t border-[#062457]/12 dark:border-white/10"
    >
      {/* Section Header */}
      <div className="mb-10">
        <p className="text-xs font-sans tracking-[0.2em] text-[#F26D00] font-bold uppercase mb-2">
          {t("executiveStats")}
        </p>
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#062457] dark:text-white tracking-tight mb-3">
          {t("metricsOfLeadership")}
        </h2>
        <p className="text-sm md:text-base font-sans text-[#2D3748] dark:text-slate-300 leading-relaxed max-w-3xl">
          {t("achievementsDesc")}
        </p>
      </div>

      {/* Unboxed Counter Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {localizedAchievements.map((ach) => (
          <StatCounter
            key={ach.id}
            value={ach.metric}
            suffix={ach.suffix}
            label={ach.label}
            context={ach.context}
          />
        ))}
      </div>

      {/* Clean Footnote */}
      <p className="mt-8 text-xs font-sans text-[#64748B] dark:text-slate-400">
        {t("complianceFootnote")}
      </p>
    </section>
  );
}
