/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useLanguage, Language } from "../context/LanguageContext";

export default function OutreachPortal() {
  const { translateText } = useLanguage();
  const [inputText, setInputText] = useState("");
  const [targetLang, setTargetLang] = useState<Language>("sw");
  const [translatedResult, setTranslatedResult] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const templates = [
    {
      id: "compliance",
      label: "Regulatory Notice",
      text: "Notice is hereby given to all private security companies operating in Kenya that all personnel must be registered with the authority, complete the security training manuals, and abide by the statutory operating standards immediately.",
    },
    {
      id: "cooperation",
      label: "Regional Partnership",
      text: "We propose a technical partnership with regional public bodies to standardize digital certifications and streamline compliance audit cycles, strengthening cross-border institutional trust.",
    },
    {
      id: "fiduciary",
      label: "Governance Statement",
      text: "The board upholds its fiduciary duty to public sector administration with full accountability. Quarterly audit schedules align completely with National Treasury directives and constitutional standards.",
    },
  ];

  const handleTranslate = async () => {
    if (!inputText.trim()) return;
    setIsLoading(true);
    setTranslatedResult("");
    setErrorMessage("");

    try {
      const result = await translateText(inputText, targetLang);
      setTranslatedResult(result);
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : "Translation is currently unavailable. Please try again later.";
      setErrorMessage(msg);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyToClipboard = () => {
    if (!translatedResult) return;
    navigator.clipboard.writeText(translatedResult);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const applyTemplate = (text: string) => {
    setInputText(text);
    setTranslatedResult("");
    setErrorMessage("");
  };

  return (
    <section id="outreach-portal" className="scroll-mt-24 pt-4 border-t border-[#062457]/12 dark:border-white/15">
      <div className="pt-4">
        <div className="max-w-3xl mb-8">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#062457] dark:text-white tracking-tight leading-snug">
            Document Translation
          </h2>
          <p className="text-sm md:text-base font-sans text-[#062457]/90 dark:text-slate-300 mt-2.5 leading-relaxed">
            Translate official statements, policy briefs, and stakeholder correspondence between English, Swahili, and French.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Left: Input */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div className="flex flex-col h-full">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-sans font-bold text-[#062457] dark:text-[#FF851B] uppercase tracking-widest">
                  Source Text
                </span>
                <button
                  onClick={() => {
                    setInputText("");
                    setTranslatedResult("");
                    setErrorMessage("");
                  }}
                  className="text-[#062457]/60 dark:text-white/50 hover:text-[#F26D00] transition-colors text-[10px] font-sans font-bold uppercase tracking-widest cursor-pointer"
                >
                  Clear
                </button>
              </div>

              <div className="mb-4">
                <span className="block text-[10px] font-sans text-[#062457]/70 dark:text-slate-400 uppercase tracking-widest mb-2 font-bold">
                  Sample Briefs
                </span>
                <div className="flex flex-wrap gap-2">
                  {templates.map((temp) => (
                    <button
                      key={temp.id}
                      onClick={() => applyTemplate(temp.text)}
                      className="px-3 py-1.5 bg-[#062457]/5 dark:bg-white/5 text-[11px] font-sans hover:text-[#F26D00] text-[#062457] dark:text-slate-200 transition-colors cursor-pointer font-medium"
                    >
                      {temp.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex-1 relative">
                <textarea
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Enter or paste a statement, policy brief, or letter..."
                  className="w-full h-44 md:h-52 lg:h-60 p-4 bg-[#F5F7FA] dark:bg-white/5 text-xs font-sans text-[#062457] dark:text-white focus:outline-none focus:ring-1 focus:ring-[#F26D00] resize-none placeholder-[#062457]/40 dark:placeholder-white/30 transition-colors"
                />
                <span className="absolute bottom-3 right-3 text-[10px] font-sans text-[#062457]/45 dark:text-white/40 tabular-nums">
                  {inputText.length} characters
                </span>
              </div>

              <div className="mt-5 space-y-4">
                <div>
                  <span className="block text-[10px] font-sans text-[#062457]/80 dark:text-slate-300 uppercase tracking-widest mb-2.5 font-bold">
                    Target Language
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {(["en", "sw", "fr"] as Language[]).map((lang) => (
                      <button
                        key={lang}
                        onClick={() => setTargetLang(lang)}
                        className={`py-2 px-3 text-[11px] font-sans transition-colors cursor-pointer font-semibold ${
                          targetLang === lang
                            ? "bg-[#F26D00] text-white"
                            : "bg-[#062457]/5 dark:bg-white/5 text-[#062457] dark:text-white/80 hover:text-[#F26D00]"
                        }`}
                      >
                        {lang === "en" ? "English" : lang === "sw" ? "Swahili" : "French"}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  onClick={handleTranslate}
                  disabled={isLoading || !inputText.trim()}
                  className="w-full bg-[#062457] hover:bg-[#F26D00] dark:bg-[#F26D00] dark:hover:bg-[#D45B00] text-white text-[11px] font-sans font-bold tracking-widest uppercase py-2.5 flex items-center justify-center cursor-pointer disabled:opacity-50 transition-colors"
                >
                  {isLoading ? "Translating..." : "Translate"}
                </button>
              </div>
            </div>
          </div>

          {/* Right: Output */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div className="flex flex-col h-full relative">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-sans font-bold text-[#062457] dark:text-[#FF851B] uppercase tracking-widest">
                  Translated Text
                </span>
                {translatedResult && (
                  <button
                    onClick={handleCopyToClipboard}
                    className="text-[#062457]/75 dark:text-white/75 hover:text-[#F26D00] dark:hover:text-[#FF851B] transition-colors text-[10px] font-sans uppercase tracking-widest px-2.5 py-1 bg-[#062457]/5 dark:bg-white/5 cursor-pointer"
                  >
                    {copied ? "Copied" : "Copy Text"}
                  </button>
                )}
              </div>

              <div className="flex-1 flex flex-col justify-center min-h-[220px] bg-[#F5F7FA]/60 dark:bg-white/[0.03] p-5">
                <AnimatePresence mode="wait">
                  {isLoading ? (
                    <motion.div
                      key="loading"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-center py-10"
                    >
                      <div className="w-6 h-6 border-2 border-[#F26D00] border-t-transparent animate-spin rounded-full mx-auto mb-3" />
                      <p className="text-xs font-sans text-[#062457]/70 dark:text-slate-300">
                        Translating text...
                      </p>
                    </motion.div>
                  ) : errorMessage ? (
                    <motion.div
                      key="error"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="py-2 text-left"
                    >
                      <p className="text-xs font-sans font-bold uppercase tracking-wider text-red-700 dark:text-red-400 mb-1">
                        Notice
                      </p>
                      <p className="text-xs font-sans text-red-800 dark:text-red-200 leading-relaxed">
                        {errorMessage}
                      </p>
                    </motion.div>
                  ) : translatedResult ? (
                    <motion.div
                      key="result"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="py-1 h-full flex flex-col justify-between"
                    >
                      <p className="text-sm font-sans text-[#062457] dark:text-slate-100 leading-relaxed whitespace-pre-line">
                        {translatedResult}
                      </p>

                      <div className="mt-5 flex items-center justify-between text-[11px] font-sans text-[#062457]/70 dark:text-slate-300">
                        <span className="text-[#F26D00] dark:text-[#FF851B] font-semibold">
                          Translated to {targetLang === "en" ? "English" : targetLang === "sw" ? "Swahili" : "French"}
                        </span>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="empty"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="py-8 text-[#062457]/65 dark:text-slate-300"
                    >
                      <p className="text-sm font-sans max-w-sm leading-relaxed">
                        Select a sample brief or enter custom text on the left, choose a target language, and select Translate.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
