/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useLanguage } from "../context/LanguageContext";

export default function Philosophy() {
  const { language } = useLanguage();

  const pillars = [
    {
      title:
        language === "sw"
          ? "Uthabiti wa Udhibiti"
          : language === "fr"
          ? "Constance Réglementaire"
          : "Regulatory Constancy",
      desc:
        language === "sw"
          ? "Viwango havipaswi kuyumba kulingana na mabadiliko ya soko. Kutabirika kwa udhibiti huchochea uaminifu wa uwekezaji."
          : language === "fr"
          ? "Les normes ne doivent pas osciller au gré des marchés. La prévisibilité réglementaire favorise la confiance."
          : "Standards must remain steady and predictable across market cycles, strengthening public confidence and sector compliance.",
    },
    {
      title:
        language === "sw"
          ? "Ubunifu kwa Maridhiano"
          : language === "fr"
          ? "Conception par Consensus"
          : "Consensus-First Design",
      desc:
        language === "sw"
          ? "Sera hufanikiwa pale waendeshaji wa sekta, wananchi, na taasisi za serikali wanaposhirikishwa."
          : language === "fr"
          ? "Les politiques réussissent lorsque les opérateurs, les citoyens et l'État collaborent activement."
          : "Policies succeed when regulators, industry operators, and community stakeholders engage openly in shaping standards.",
    },
    {
      title:
        language === "sw"
          ? "Uwajibikaji wa Fedha"
          : language === "fr"
          ? "Gérance Fiduciaire"
          : "Fiduciary Stewardship",
      desc:
        language === "sw"
          ? "Fedha za umma ni amana takatifu. Mifumo ya kifedha lazima iwe thabiti kustahimili ukaguzi wa kina."
          : language === "fr"
          ? "Les fonds publics sont un dépôt sacré nécessitant une architecture financière rigoureuse."
          : "Public resources are a sacred trust requiring strong IPSAS and PFM Act controls that withstand independent audit.",
    },
  ];

  return (
    <section id="philosophy" className="scroll-mt-32">
      <div className="mb-8">
        <p className="text-xs font-sans tracking-[0.2em] text-[#F26D00] font-bold uppercase mb-2">
          {language === "sw"
            ? "FALSAFA YA UONGOZI"
            : language === "fr"
            ? "PHILOSOPHIE DE GOUVERNANCE"
            : "LEADERSHIP PHILOSOPHY"}
        </p>
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#062457] dark:text-white tracking-tight">
          Leadership Philosophy
        </h2>
      </div>

      {/* Editorial Pull Quote (Flush-Left Aligned) */}
      <blockquote className="py-4 mb-10">
        <p className="font-serif text-2xl md:text-3xl font-normal leading-snug text-[#062457] dark:text-white">
          &ldquo;
          {language === "sw" ? (
            <>
              Nina shauku kubwa ya kuongoza mipango inayowaimarisha utawala, kuboresha matokeo ya sera, na{" "}
              <span className="text-[#F26D00] italic">kuwezesha ukuaji endelevu</span>.
            </>
          ) : language === "fr" ? (
            <>
              Je suis passionné par la conduite d&apos;initiatives qui renforcent la gouvernance et{" "}
              <span className="text-[#F26D00] italic">favorisent une croissance durable</span>.
            </>
          ) : (
            <>
              Driving Governance. Enabling{" "}
              <span className="text-[#F26D00] italic">Sustainable Growth</span> across public and private institutions.
            </>
          )}
          &rdquo;
        </p>
        <footer className="mt-5">
          <span className="block font-sans text-xs font-bold tracking-widest text-[#F26D00] uppercase">
            Philip Leakey Okello, ACCA, IIAK
          </span>
          <span className="block text-xs font-sans text-[#64748B] dark:text-slate-400 mt-1">
            Director General / CEO, PSRA, Nairobi County, Kenya
          </span>
        </footer>
      </blockquote>

      {/* Three Open Editorial Pillars (No Lines, No Numbering, No Icons) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {pillars.map((pil) => (
          <div key={pil.title}>
            <h3 className="font-serif text-xl font-bold mb-2 text-[#062457] dark:text-white">
              {pil.title}
            </h3>
            <p className="text-xs font-sans text-[#2D3748] dark:text-slate-300 leading-relaxed">
              {pil.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
