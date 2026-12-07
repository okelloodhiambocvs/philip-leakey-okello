/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { publicationsArchive } from "../data";

export default function Publications() {
  const [selectedTag, setSelectedTag] = useState<string>("All");
  const [showTopicSuggestion, setShowTopicSuggestion] = useState(false);
  const [suggestedTopic, setSuggestedTopic] = useState("");
  const [suggestionSubmitted, setSuggestionSubmitted] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const allTags = ["All", "Regulation", "Finance", "National Security", "State Corporations"];

  const filteredPubs =
    selectedTag === "All"
      ? publicationsArchive
      : publicationsArchive.filter((pub) => pub.tags.includes(selectedTag) || pub.type === selectedTag);

  const handleSuggestionSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (suggestedTopic.trim() !== "") {
      setSuggestionSubmitted(true);
      setTimeout(() => {
        setSuggestionSubmitted(false);
        setSuggestedTopic("");
        setShowTopicSuggestion(false);
      }, 3000);
    }
  };

  return (
    <section id="publications" className="scroll-mt-32 pt-4">
      <div className="mb-8">
        <p className="text-xs font-sans tracking-[0.2em] text-[#F26D00] font-bold uppercase mb-2">
          THOUGHT LEADERSHIP &amp; POLICY WRITING
        </p>
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#062457] dark:text-white tracking-tight mb-3">
          Intellectual Footprint
        </h2>
        <p className="text-sm md:text-base font-sans text-[#2D3748] dark:text-slate-300 leading-relaxed">
          Formulating academic guidelines and industry briefings designed to strengthen institutional administration.
        </p>
      </div>

      {/* Filter Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
        <div className="flex flex-wrap gap-2">
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`px-3.5 py-2 text-xs font-sans font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                selectedTag === tag
                  ? "bg-[#062457] dark:bg-[#F26D00] text-white"
                  : "text-[#062457] dark:text-white bg-[#062457]/5 dark:bg-white/5 hover:text-[#F26D00]"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        <button
          onClick={() => setShowTopicSuggestion(!showTopicSuggestion)}
          className="text-xs font-sans text-[#062457] dark:text-[#FF851B] hover:text-[#F26D00] font-semibold uppercase tracking-wider cursor-pointer"
        >
          Suggest Research Topic
        </button>
      </div>

      {/* Topic Suggestion Form */}
      <AnimatePresence>
        {showTopicSuggestion && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="py-6 mb-10 overflow-hidden"
          >
            <h3 className="font-serif text-lg font-bold text-[#062457] dark:text-white mb-2">
              Co-Authoring &amp; Advisory Inquiry
            </h3>
            <p className="text-xs font-sans text-[#2D3748] dark:text-slate-300 mb-5 leading-relaxed max-w-2xl">
              Looking for research perspective on a regulatory policy framework or public finance review? Propose a topic below.
            </p>

            {suggestionSubmitted ? (
              <div className="py-3 text-emerald-800 dark:text-emerald-300 text-xs font-medium">
                Topic submitted successfully. Your advisory research proposal has been noted.
              </div>
            ) : (
              <form onSubmit={handleSuggestionSubmit} className="flex flex-col sm:flex-row gap-3 items-stretch max-w-2xl">
                <input
                  type="text"
                  required
                  value={suggestedTopic}
                  onChange={(e) => setSuggestedTopic(e.target.value)}
                  placeholder="e.g., Implementing IPSAS Controls in Regulatory Authorities"
                  className="flex-1 px-4 py-2.5 bg-white dark:bg-[#04122b] text-[#062457] dark:text-white text-xs border border-[#062457]/20 dark:border-white/20 focus:outline-none focus:border-[#F26D00]"
                />
                <button
                  type="submit"
                  className="bg-[#062457] dark:bg-[#F26D00] hover:bg-[#F26D00] text-white text-xs font-sans font-semibold tracking-wider uppercase px-5 py-2.5 transition-colors cursor-pointer"
                >
                  Submit Topic
                </button>
              </form>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Open Editorial Articles Grid (No Lines, No Box Backgrounds, No Icons, No Dots) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {filteredPubs.map((pub) => (
          <article
            key={pub.id}
            className="flex flex-col justify-between space-y-5"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3 text-xs font-sans text-[#64748B] dark:text-slate-400">
                <span className="font-semibold text-[#F26D00] uppercase tracking-wider">
                  {pub.type}
                </span>
                <span className="tabular-nums">{pub.date}</span>
              </div>

              <h3 className="font-serif text-xl font-bold text-[#062457] dark:text-white mb-3 leading-snug">
                {pub.title}
              </h3>

              <p className="text-xs font-sans text-[#2D3748] dark:text-slate-300 leading-relaxed">
                {pub.summary}
              </p>
            </div>

            <div className="space-y-3">
              <p className="text-xs font-sans text-[#64748B] dark:text-slate-400">
                {pub.tags.join(", ")}
              </p>

              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-sans font-semibold text-[#062457] dark:text-slate-200 truncate">
                  {pub.publisher}
                </span>

                <button
                  onClick={() => triggerToast(`Request logged. Full brief of "${pub.title}" requested from Philip Leakey Okello's research archive.`)}
                  className="text-xs font-sans font-semibold text-[#F26D00] hover:text-[#062457] dark:hover:text-white cursor-pointer shrink-0 uppercase tracking-wider transition-colors"
                >
                  Request Brief
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Advisory Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 15 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-8 left-8 z-[10000] max-w-sm bg-[#041B42] text-white p-4 shadow-xl"
          >
            <span className="block text-[10px] font-mono text-[#FF851B] uppercase tracking-widest font-bold mb-1">
              Research Archive
            </span>
            <p className="text-xs font-sans text-slate-200 leading-relaxed">{toastMessage}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
