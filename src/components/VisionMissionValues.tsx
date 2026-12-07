/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useLanguage } from "../context/LanguageContext";

export default function VisionMissionValues() {
  const { t, language } = useLanguage();

  return (
    <section
      id="foundations"
      className="scroll-mt-32 pt-4"
    >
      {/* Section Header */}
      <div className="mb-10">
        <p className="text-xs font-sans tracking-[0.2em] text-[#F26D00] font-bold uppercase mb-2">
          {t("strategicFoundations")}
        </p>
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#062457] dark:text-white tracking-tight leading-tight">
          Vision, Mission &amp; Core Values
        </h2>
        <p className="text-sm md:text-base font-sans text-[#2D3748] dark:text-slate-300 mt-3 leading-relaxed">
          {language === "sw"
            ? "Misingi ya uongozi inayoongoza kazi yangu katika utawala wa umma, usimamizi wa fedha na mageuzi ya udhibiti."
            : language === "fr"
            ? "Les principes directeurs de mon engagement en faveur de la gouvernance publique, de la rigueur financière et de la croissance durable."
            : "Driving Governance. Enabling Sustainable Growth."}
        </p>
      </div>

      {/* Vision & Mission followed cleanly by Core Values (No Lines, No Box Backgrounds, No Dashes) */}
      <div className="space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div>
            <h3 className="font-serif text-2xl font-bold text-[#062457] dark:text-white mb-3">
              Vision
            </h3>
            <p className="text-sm md:text-base font-sans text-[#2D3748] dark:text-slate-200 leading-relaxed">
              Transparent, accountable public and private institutions governed by clear regulatory frameworks that protect national interests and unlock sustainable sector growth.
            </p>
          </div>

          <div>
            <h3 className="font-serif text-2xl font-bold text-[#062457] dark:text-white mb-3">
              Mission
            </h3>
            <p className="text-sm md:text-base font-sans text-[#2D3748] dark:text-slate-200 leading-relaxed">
              Aligning financial discipline, risk-based internal controls, and consultative policymaking so regulated organizations operate with measurable compliance and stakeholder confidence.
            </p>
          </div>
        </div>

        <div>
          <h3 className="font-serif text-2xl font-bold text-[#062457] dark:text-white mb-5">
            Core Values
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h4 className="font-serif text-lg font-bold text-[#062457] dark:text-white mb-2">
                Integrity &amp; Stewardship
              </h4>
              <p className="text-sm font-sans text-[#2D3748] dark:text-slate-200 leading-relaxed">
                Uncompromising compliance with IPSAS and the Public Financial Management Act across every public and cooperative resource entrusted to our care.
              </p>
            </div>
            <div>
              <h4 className="font-serif text-lg font-bold text-[#062457] dark:text-white mb-2">
                Consultative Leadership
              </h4>
              <p className="text-sm font-sans text-[#2D3748] dark:text-slate-200 leading-relaxed">
                Building durable trust across government ministries, boards, licensed operators, and county communities through transparent dialogue.
              </p>
            </div>
            <div>
              <h4 className="font-serif text-lg font-bold text-[#062457] dark:text-white mb-2">
                Accountable Delivery
              </h4>
              <p className="text-sm font-sans text-[#2D3748] dark:text-slate-200 leading-relaxed">
                Measuring institutional performance against clear strategic KPIs, risk-based internal controls, and independent audit standards.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
