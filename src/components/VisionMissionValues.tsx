/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useLanguage } from "../context/LanguageContext";

const coreValuesList = [
  {
    num: "01.",
    title: "Integrity & Stewardship",
    desc: "Uncompromising compliance with IPSAS and the Public Financial Management Act across every public and cooperative resource.",
  },
  {
    num: "02.",
    title: "Consultative Leadership",
    desc: "Building durable trust across government ministries, boards, licensed operators, and county communities through transparent dialogue.",
  },
  {
    num: "03.",
    title: "Accountable Delivery",
    desc: "Measuring institutional performance against clear strategic KPIs, risk-based internal controls, and independent audit standards.",
  },
  {
    num: "04.",
    title: "Regulatory Excellence",
    desc: "Translating statutory legislation into transparent governance frameworks that safeguard citizens and enable sustainable growth.",
  },
];

export default function VisionMissionValues() {
  const { language } = useLanguage();

  return (
    <section id="foundations" className="scroll-mt-24 pt-2">
      <div className="mb-8">
        <h2 className="text-3xl md:text-4xl font-bold text-[#062457] dark:text-white tracking-tight leading-tight">
          Vision, Mission &amp; Core Values
        </h2>
        <p className="text-sm md:text-base text-[#062457]/90 dark:text-slate-200 mt-2.5 leading-relaxed">
          {language === "sw"
            ? "Misingi ya uongozi inayoongoza kazi yangu katika utawala wa umma, usimamizi wa fedha na mageuzi ya udhibiti."
            : language === "fr"
            ? "Les principes directeurs de mon engagement en faveur de la gouvernance publique, de la rigueur financière et de la croissance durable."
            : "Driving Governance. Enabling Sustainable Growth."}
        </p>
      </div>

      <div className="space-y-10">
        {/* Vision & Mission */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-8 border-b border-[#062457]/12 dark:border-white/15">
          <div>
            <h3 className="text-2xl font-bold text-[#062457] dark:text-white mb-2.5">
              Vision
            </h3>
            <p className="text-sm md:text-base text-[#062457]/90 dark:text-slate-200 leading-relaxed">
              Transparent, accountable public and private institutions governed by clear regulatory frameworks that protect national interests and unlock sustainable sector growth.
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-[#062457] dark:text-white mb-2.5">
              Mission
            </h3>
            <p className="text-sm md:text-base text-[#062457]/90 dark:text-slate-200 leading-relaxed">
              Aligning financial discipline, risk-based internal controls, and consultative policymaking so regulated organizations operate with measurable compliance and stakeholder confidence.
            </p>
          </div>
        </div>

        {/* Core Values — Clean Editorial 2x2 Grid */}
        <div>
          <h3 className="text-xl font-bold text-[#062457] dark:text-white mb-6">
            Core Values
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
            {coreValuesList.map((val) => (
              <div
                key={val.num}
                className="pt-4 border-t border-[#062457]/15 dark:border-white/15"
              >
                <h4 className="text-lg font-bold text-[#062457] dark:text-white leading-snug mb-2">
                  <span className="text-[#F26D00] dark:text-[#FF851B] mr-2 font-sans text-sm">
                    {val.num}
                  </span>
                  {val.title}
                </h4>
                <p className="text-sm md:text-base text-[#062457]/90 dark:text-slate-200 leading-relaxed">
                  {val.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
