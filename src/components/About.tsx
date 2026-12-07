/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { biographyNarrative, educatorMemberships, profileIdentity } from "../data";
import { useLanguage, Translate } from "../context/LanguageContext";

interface AboutProps {
  mode?: "home" | "full-bio";
}

export default function About({ mode = "home" }: AboutProps) {
  const { language } = useLanguage();
  const research = educatorMemberships.peerReviewedResearch;

  return (
    <section id="overview" className="scroll-mt-32">
      <div className="mb-8">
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

      {/* Single Unified Narrative Column (Consistent Body Font Size) */}
      <div className="space-y-6">
        <p className="text-sm md:text-base font-sans text-[#062457]/90 dark:text-slate-200 leading-relaxed">
          <Translate>{biographyNarrative.intro}</Translate>
        </p>

        {mode === "full-bio" && (
          <div className="space-y-5">
            {biographyNarrative.fullBioParagraphs.map((para, idx) => (
              <p
                key={idx}
                className="text-sm md:text-base font-sans text-[#062457]/90 dark:text-slate-300 leading-relaxed"
              >
                <Translate>{para}</Translate>
              </p>
            ))}

            {/* Co-Authored Peer-Reviewed Research Highlight */}
            <div className="pt-4 space-y-2.5">
              <h3 className="font-serif text-2xl font-bold text-[#062457] dark:text-white">
                Peer-Reviewed Academic Research
              </h3>
              <p className="text-sm md:text-base font-serif font-bold text-[#062457] dark:text-white leading-snug">
                {research.title}
              </p>
              <p className="text-xs font-sans font-semibold text-[#F26D00]">
                {research.authors} · {research.journal}
              </p>
              <p className="text-sm md:text-base font-sans text-[#062457]/90 dark:text-slate-300 leading-relaxed">
                {research.summary}
              </p>
              <div className="pt-1">
                <a
                  href={research.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-[#062457] hover:bg-[#F26D00] dark:bg-[#F26D00] dark:hover:bg-[#D45B00] text-white text-[11px] font-sans font-bold uppercase tracking-wider px-4 py-2 transition-colors"
                >
                  Read Journal Article
                </a>
              </div>
            </div>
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
