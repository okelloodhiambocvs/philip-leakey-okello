/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { biographyNarrative, careerTimeline } from "../data";
import { Translate } from "../context/LanguageContext";

interface TimelineProps {
  showJourneySummary?: boolean;
  mode?: "home" | "full";
  onNavigate?: (page: string, anchor?: string) => void;
}

export default function Timeline({
  showJourneySummary = false,
  mode = "full",
  onNavigate,
}: TimelineProps) {
  const [activeRoleIndex, setActiveRoleIndex] = useState(0);

  const navigateToBiography = () => {
    if (onNavigate) {
      onNavigate("biography");
    } else {
      window.location.hash = "biography";
    }
  };

  /* ================= HOMEPAGE CONDENSED VIEW ================= */
  if (mode === "home") {
    return (
      <section id="timeline" className="scroll-mt-32 pt-4 space-y-12">
        {/* Section 1: Concise Journey Mention + Link to Full Biography */}
        <div className="space-y-6">
          <div>
            <p className="text-xs font-sans tracking-[0.2em] text-[#F26D00] font-bold uppercase mb-2">
              <Translate>CAREER PROGRESSION &amp; SYSTEMIC IMPACT</Translate>
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#062457] dark:text-white tracking-tight mb-3">
              <Translate>My Journey Across Public Finance, Boards &amp; Regulation</Translate>
            </h2>
            <p className="text-sm md:text-base font-sans text-[#2D3748] dark:text-slate-300 leading-relaxed">
              <Translate>
                Progressive executive stewardship spanning cooperative board audit governance at Hazina Sacco Society Limited and national regulatory transformation at the Private Security Regulatory Authority (PSRA).
              </Translate>
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {biographyNarrative.journey.map((item, idx) => (
              <div key={idx} className="space-y-1.5">
                <p className="text-xs font-sans text-[#F26D00] font-bold uppercase tracking-wider">
                  <Translate>{item.phase}</Translate>
                </p>
                <h3 className="text-lg md:text-xl font-serif font-bold text-[#062457] dark:text-white leading-snug">
                  <Translate>{item.title}</Translate>
                </h3>
              </div>
            ))}
          </div>

          <div>
            <button
              onClick={navigateToBiography}
              className="bg-[#062457] hover:bg-[#F26D00] dark:bg-[#F26D00] dark:hover:bg-[#D45B00] text-white text-xs font-sans font-bold uppercase tracking-wider px-5 py-2.5 transition-colors cursor-pointer"
            >
              <Translate>Read Full Journey in Biography</Translate>
            </button>
          </div>
        </div>

        {/* Section 2: Concise Executive Roles Mention + Link to Full Biography */}
        <div id="systemic-impact" className="scroll-mt-32 space-y-6">
          <div>
            <p className="text-xs font-sans tracking-[0.2em] text-[#F26D00] font-bold uppercase mb-1">
              <Translate>HISTORIC SYSTEMIC IMPACT</Translate>
            </p>
            <h3 className="font-serif text-2xl md:text-3xl font-bold text-[#062457] dark:text-white tracking-tight mb-2">
              <Translate>Executive Roles &amp; Institutional Milestones</Translate>
            </h3>
            <p className="text-sm font-sans text-[#2D3748] dark:text-slate-300 leading-relaxed">
              <Translate>
                Key executive and board leadership mandates held across national regulatory governance and cooperative finance. Explore complete role responsibilities in the Biography section.
              </Translate>
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-4">
            {careerTimeline.map((role) => (
              <div key={role.id} className="py-1.5">
                <h4 className="font-serif text-lg font-bold text-[#062457] dark:text-white leading-snug">
                  <Translate>{role.role}</Translate>
                </h4>
                <p className="text-xs font-sans font-semibold text-[#F26D00] mt-0.5">
                  <Translate>{role.organization}</Translate>
                </p>
                <p className="text-xs font-mono text-[#64748B] dark:text-slate-400 mt-0.5 tabular-nums">
                  <Translate>{role.period}</Translate>
                </p>
              </div>
            ))}
          </div>

          <div>
            <button
              onClick={navigateToBiography}
              className="bg-[#062457]/10 dark:bg-white/10 hover:bg-[#F26D00] hover:text-white text-[#062457] dark:text-white text-xs font-sans font-bold uppercase tracking-wider px-5 py-2.5 transition-colors cursor-pointer"
            >
              <Translate>Explore Detailed Roles in Biography</Translate>
            </button>
          </div>
        </div>
      </section>
    );
  }

  /* ================= FULL BIOGRAPHY / TIMELINE EXPLORER VIEW ================= */
  return (
    <section id="timeline" className="scroll-mt-32 pt-4 space-y-12">
      <div>
        <p className="text-xs font-sans tracking-[0.2em] text-[#F26D00] font-bold uppercase mb-2">
          <Translate>CAREER PROGRESSION &amp; SYSTEMIC IMPACT</Translate>
        </p>
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#062457] dark:text-white tracking-tight mb-3">
          <Translate>My Journey Across Public Finance, Boards &amp; Regulation</Translate>
        </h2>
        <p className="text-sm md:text-base font-sans text-[#2D3748] dark:text-slate-300 leading-relaxed">
          <Translate>
            Over a decade of progressive executive leadership across national security regulation, cooperative board governance, and public financial management.
          </Translate>
        </p>
      </div>

      {showJourneySummary && (
        <div className="space-y-8">
          {biographyNarrative.journey.map((item, idx) => (
            <article
              key={idx}
              className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-10 items-start py-2"
            >
              <div className="md:col-span-5 space-y-1.5">
                <p className="text-xs font-sans text-[#F26D00] font-bold uppercase tracking-wider">
                  <Translate>{item.phase}</Translate>
                </p>
                <h3 className="text-xl md:text-2xl font-serif font-bold text-[#062457] dark:text-white leading-snug">
                  <Translate>{item.title}</Translate>
                </h3>
              </div>

              <div className="md:col-span-7">
                <p className="text-sm md:text-base font-sans text-[#2D3748] dark:text-slate-300 leading-relaxed">
                  <Translate>{item.description}</Translate>
                </p>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Full Interactive Role Explorer */}
      <div id="systemic-impact" className="scroll-mt-32 space-y-6">
        <div>
          <p className="text-xs font-sans tracking-[0.2em] text-[#F26D00] font-bold uppercase mb-1">
            <Translate>HISTORIC SYSTEMIC IMPACT</Translate>
          </p>
          <h3 className="font-serif text-2xl md:text-3xl font-bold text-[#062457] dark:text-white tracking-tight">
            <Translate>Executive Roles &amp; Institutional Milestones</Translate>
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 flex flex-col gap-1">
            {careerTimeline.map((role, idx) => {
              const isActive = activeRoleIndex === idx;
              return (
                <button
                  key={role.id}
                  onClick={() => setActiveRoleIndex(idx)}
                  className={`w-full text-left py-4 px-5 transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#062457] text-white dark:bg-[#0c2d6b]"
                      : "text-[#062457] dark:text-white hover:bg-[#062457]/5 dark:hover:bg-white/5"
                  }`}
                >
                  <span className="block font-serif text-lg font-bold leading-snug">
                    <Translate>{role.role}</Translate>
                  </span>
                  <p className={`text-xs font-sans font-semibold mt-1 ${isActive ? "text-[#FF851B]" : "text-[#4A5568] dark:text-slate-300"}`}>
                    <Translate>{role.organization}</Translate>
                  </p>
                  <p className={`text-xs font-mono mt-1 tabular-nums ${isActive ? "text-slate-300" : "text-[#64748B] dark:text-slate-400"}`}>
                    <Translate>{role.period}</Translate>
                  </p>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 py-2 lg:pl-4 min-h-[360px] flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeRoleIndex}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="flex-1 flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap justify-between items-start gap-4 mb-6">
                    <div>
                      <span className="block text-[10px] font-mono text-[#F26D00] uppercase tracking-widest mb-1 font-bold">
                        <Translate>ORGANIZATIONAL RESPONSIBILITY</Translate>
                      </span>
                      <span className="block font-serif text-2xl font-bold text-[#062457] dark:text-white">
                        <Translate>{careerTimeline[activeRoleIndex].organization}</Translate>
                      </span>
                    </div>
                    <span className="text-xs font-mono font-semibold text-[#062457] dark:text-slate-200 tabular-nums whitespace-nowrap">
                      <Translate>{careerTimeline[activeRoleIndex].period}</Translate>
                    </span>
                  </div>

                  <p className="text-sm font-sans text-[#2D3748] dark:text-slate-200 leading-relaxed mb-6">
                    <Translate>{careerTimeline[activeRoleIndex].description}</Translate>
                  </p>

                  <div>
                    <h4 className="text-xs font-sans tracking-[0.18em] font-bold text-[#062457] dark:text-white uppercase mb-4">
                      <Translate>Key Responsibilities &amp; Impact</Translate>
                    </h4>
                    <ul className="space-y-3">
                      {careerTimeline[activeRoleIndex].keyImpacts.map((impact, impIdx) => (
                        <li
                          key={impIdx}
                          className="text-sm font-sans text-[#2D3748] dark:text-slate-300 leading-relaxed"
                        >
                          <Translate>{impact}</Translate>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
