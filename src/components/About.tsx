/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { biographyNarrative, profileIdentity } from "../data";
import { useLanguage, Translate } from "../context/LanguageContext";

interface AboutProps {
  mode?: "home" | "full-bio";
}

export default function About({ mode = "home" }: AboutProps) {
  const { language } = useLanguage();

  return (
    <section id="overview" className="scroll-mt-32">
      <div className="mb-8">
        <p className="text-xs font-sans tracking-[0.2em] text-[#F26D00] font-bold uppercase mb-2">
          {mode === "full-bio" ? "FULL EXECUTIVE BIOGRAPHY" : "ABOUT PHILIP LEAKEY OKELLO"}
        </p>
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#062457] dark:text-white tracking-tight text-balance">
          {mode === "full-bio"
            ? "Biography of Philip Leakey Okello, ACCA, IIAK"
            : language === "sw"
            ? "Kuhusu Philip Leakey Okello"
            : language === "fr"
            ? "À Propos de Philip Leakey Okello"
            : "About Philip Leakey Okello"}
        </h2>
      </div>

      {/* Single Unified Narrative Column (Consolidated Easily Readable Bio) */}
      <div className="space-y-6">
        <p className="text-base md:text-lg font-serif text-[#062457] dark:text-slate-100 leading-relaxed first-letter:text-5xl first-letter:font-serif first-letter:font-bold first-letter:text-[#F26D00] first-letter:float-left first-letter:mr-3 first-letter:mt-1">
          <Translate>{biographyNarrative.intro}</Translate>
        </p>

        {mode === "full-bio" && (
          <div className="space-y-5">
            {biographyNarrative.fullBioParagraphs.map((para, idx) => (
              <p
                key={idx}
                className="text-sm md:text-base font-sans text-[#2D3748] dark:text-slate-300 leading-relaxed"
              >
                <Translate>{para}</Translate>
              </p>
            ))}
          </div>
        )}

        <blockquote className="pt-2">
          <p className="font-serif text-xl md:text-2xl italic text-[#062457] dark:text-slate-100 leading-relaxed">
            &ldquo;
            {language === "sw"
              ? "Nina shauku kubwa ya kuongoza mipango ya kimkakati inayowaimarisha utawala, kuboresha matokeo ya sera, na kuwezesha ukuaji endelevu wa sekta ya umma na ya kibinafsi."
              : language === "fr"
              ? "Je suis passionné par la conduite d'initiatives stratégiques qui renforcent la gouvernance, améliorent les politiques publiques et favorisent une croissance durable."
              : biographyNarrative.legacyQuote}
            &rdquo;
          </p>
          <footer className="mt-3 text-xs font-sans font-semibold uppercase tracking-wider text-[#F26D00]">
            {profileIdentity.displayNameWithCreds}
          </footer>
        </blockquote>
      </div>
    </section>
  );
}
