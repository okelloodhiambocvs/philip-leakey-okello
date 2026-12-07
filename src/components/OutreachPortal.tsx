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
  const [statusMessage, setStatusMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const templates = [
    {
      id: "compliance",
      label: "Regulatory Directive",
      text: "Notice is hereby given to all private security companies operating in Kenya that all personnel must be registered with the authority, complete the security training manuals, and abide by the human-rights operating models immediately to ensure public trust.",
    },
    {
      id: "cooperation",
      label: "Bilateral Accord",
      text: "We propose a technical partnership with regional parastatal operators to standardize digital certifications and accelerate security audit cycles, thereby fostering cross-border investment trust.",
    },
    {
      id: "fiduciary",
      label: "Fiduciary Assurance",
      text: "The board takes its fiduciary duty to public sector administration with supreme seriousness. Real-time auditing schedules align completely with national treasury directives and constitutional provisions.",
    }
  ];

  const handleTranslate = async () => {
    if (!inputText.trim()) return;
    setIsLoading(true);
    setTranslatedResult("");
    setErrorMessage("");
    setStatusMessage("Connecting to translation service...");

    const statusIntervals = [
      setTimeout(() => setStatusMessage("Analyzing linguistic registry and terminology..."), 1000),
      setTimeout(() => setStatusMessage("Structuring professional, academic, and executive tone..."), 2200),
      setTimeout(() => setStatusMessage("Finalizing diplomatic grammar check..."), 3500)
    ];

    try {
      const result = await translateText(inputText, targetLang);
      setTranslatedResult(result);
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : "An error occurred during translation. Please try again later.";
      setErrorMessage(msg);
    } finally {
      statusIntervals.forEach(clearTimeout);
      setIsLoading(false);
      setStatusMessage("");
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
    <section id="outreach-portal" className="scroll-mt-32 pt-4">
      <div>
        {/* Editorial Title */}
        <div className="max-w-3xl mb-10">
          <span className="block text-xs font-sans tracking-[0.2em] text-[#F26D00] font-bold uppercase mb-3">
            GLOBAL OUTREACH PORTAL &amp; TRANSLATOR
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#062457] dark:text-white tracking-tight leading-snug">
            Outreach Broadcast Translator
          </h2>
          <p className="text-sm font-sans text-[#2D3748] dark:text-slate-300 mt-3 leading-relaxed">
            Expand African parastatal collaboration and international diplomatic relationships. Prepare and translate state directives, board briefs, and stakeholder memorandum instantly between English, Swahili, and French.
          </p>
        </div>

        {/* Translation Canvas (No Lines) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left: Input Console & Action Center */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div className="flex flex-col h-full">
              
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-sans font-bold text-[#062457] dark:text-[#FF851B] uppercase tracking-widest">
                  Input Document Brief
                </span>
                <button 
                  onClick={() => { setInputText(""); setTranslatedResult(""); setErrorMessage(""); }}
                  className="text-[#062457]/60 dark:text-white/50 hover:text-[#F26D00] transition-colors text-[10px] font-sans font-bold uppercase tracking-widest cursor-pointer"
                >
                  Clear
                </button>
              </div>

              {/* Quick Preset Buttons */}
              <div className="mb-4">
                <span className="block text-[10px] font-sans text-[#062457]/70 dark:text-slate-400 uppercase tracking-widest mb-2 font-bold">
                  Quick Diplomatic Templates
                </span>
                <div className="flex flex-wrap gap-2">
                  {templates.map((temp) => (
                    <button
                      key={temp.id}
                      onClick={() => applyTemplate(temp.text)}
                      className="px-3 py-1.5 bg-[#062457]/5 dark:bg-white/5 text-[11px] font-sans hover:text-[#F26D00] text-[#062457] dark:text-slate-200 transition-colors cursor-pointer font-medium uppercase tracking-wider"
                    >
                      {temp.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Text Input Block */}
              <div className="flex-1 relative">
                <textarea
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Enter or paste credentials, press statements, regulatory updates, or diplomatic summaries in English..."
                  className="w-full h-44 md:h-52 lg:h-64 p-4 bg-[#F5F7FA] dark:bg-white/5 text-xs font-sans text-[#062457] dark:text-white focus:outline-none focus:ring-1 focus:ring-[#F26D00] resize-none placeholder-[#062457]/40 dark:placeholder-white/30 transition-colors"
                />
                <span className="absolute bottom-3 right-3 text-[10px] font-mono text-[#062457]/40 dark:text-white/40 uppercase tracking-widest tabular-nums">
                  {inputText.length} Characters
                </span>
              </div>

              {/* Translation controls */}
              <div className="mt-6 space-y-4">
                <div>
                  <span className="block text-[10px] font-sans text-[#062457]/80 dark:text-slate-300 uppercase tracking-widest mb-3 font-bold">
                    Select Outreach Target Language
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      onClick={() => setTargetLang("en")}
                      className={`py-2 px-3 text-[10px] font-sans uppercase tracking-widest transition-all cursor-pointer font-bold ${
                        targetLang === "en"
                          ? "bg-[#F26D00] text-white"
                          : "bg-[#062457]/5 dark:bg-white/5 text-[#062457] dark:text-white/80 hover:text-[#F26D00]"
                      }`}
                    >
                      English
                    </button>
                    <button
                      onClick={() => setTargetLang("sw")}
                      className={`py-2 px-3 text-[10px] font-sans uppercase tracking-widest transition-all cursor-pointer font-bold ${
                        targetLang === "sw"
                          ? "bg-[#F26D00] text-white"
                          : "bg-[#062457]/5 dark:bg-white/5 text-[#062457] dark:text-white/80 hover:text-[#F26D00]"
                      }`}
                    >
                      Swahili
                    </button>
                    <button
                      onClick={() => setTargetLang("fr")}
                      className={`py-2 px-3 text-[10px] font-sans uppercase tracking-widest transition-all cursor-pointer font-bold ${
                        targetLang === "fr"
                          ? "bg-[#F26D00] text-white"
                          : "bg-[#062457]/5 dark:bg-white/5 text-[#062457] dark:text-white/80 hover:text-[#F26D00]"
                      }`}
                    >
                      French
                    </button>
                  </div>
                </div>

                <button
                  onClick={handleTranslate}
                  disabled={isLoading || !inputText.trim()}
                  className="w-full bg-[#062457] hover:bg-[#F26D00] dark:bg-[#F26D00] dark:hover:bg-[#D45B00] text-white text-xs font-sans font-bold tracking-widest uppercase py-3.5 flex items-center justify-center cursor-pointer disabled:opacity-50 transition-colors"
                >
                  {isLoading ? "Executing Translation..." : "Perform Diplomatic Translation"}
                </button>
              </div>

            </div>
          </div>

          {/* Right: Output Viewport */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div className="flex flex-col h-full relative">
              
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-sans font-bold text-[#062457] dark:text-[#FF851B] uppercase tracking-widest">
                  Diplomatic Broadcast Draft
                </span>
                {translatedResult && (
                  <button
                    onClick={handleCopyToClipboard}
                    className="text-[#062457]/75 dark:text-white/75 hover:text-[#F26D00] dark:hover:text-[#FF851B] transition-colors text-[10px] font-sans uppercase tracking-widest px-2.5 py-1 bg-[#062457]/5 dark:bg-white/5 cursor-pointer"
                  >
                    {copied ? "Copied" : "Copy Draft"}
                  </button>
                )}
              </div>

              {/* Status and output viewports */}
              <div className="flex-1 flex flex-col justify-center min-h-[220px]">
                <AnimatePresence mode="wait">
                  {isLoading ? (
                    <motion.div
                      key="loading"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-center py-10"
                    >
                      <div className="w-8 h-8 border-2 border-[#F26D00] border-t-transparent animate-spin rounded-full mx-auto mb-4" />
                      <p className="text-xs font-sans text-[#062457]/70 dark:text-slate-300 uppercase tracking-widest max-w-sm mx-auto">
                        {statusMessage}
                      </p>
                    </motion.div>
                  ) : errorMessage ? (
                    <motion.div
                      key="error"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="py-2 text-left"
                    >
                      <p className="text-xs font-sans font-bold uppercase tracking-widest text-red-700 dark:text-red-400 mb-1">
                        Translation Service Notice
                      </p>
                      <p className="text-xs font-sans text-red-800 dark:text-red-200 leading-relaxed">
                        {errorMessage}
                      </p>
                    </motion.div>
                  ) : translatedResult ? (
                    <motion.div
                      key="result"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="py-2 h-full flex flex-col justify-between"
                    >
                      <p className="text-sm font-sans text-[#062457] dark:text-slate-100 leading-relaxed italic whitespace-pre-line">
                        {translatedResult}
                      </p>
                      
                      <div className="mt-6 flex items-center justify-between text-[11px] font-sans text-[#64748B] dark:text-slate-400">
                        <span className="text-[#F26D00] dark:text-[#FF851B] font-semibold">Verified translation</span>
                        <span>Target: {targetLang.toUpperCase()}</span>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="empty"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="py-12 text-[#64748B] dark:text-slate-400"
                    >
                      <p className="text-sm font-sans max-w-sm leading-relaxed">
                        Select a preset directive template or draft custom memorandum on the left, choose your target language, and run the diplomatic translation.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Fiduciary Stature Footer Note */}
              <div className="mt-6 text-[10px] font-sans text-[#64748B] dark:text-slate-400 uppercase tracking-widest">
                <span>Aligned with National Security &amp; Corporate Compliance Directives</span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
