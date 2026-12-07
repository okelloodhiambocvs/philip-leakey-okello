/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { useLanguage } from "../context/LanguageContext";

const coreValuesFlow = [
  {
    num: "01",
    title: "Integrity & Stewardship",
    desc: "Uncompromising compliance with IPSAS and the Public Financial Management Act across every public and cooperative resource.",
  },
  {
    num: "02",
    title: "Consultative Leadership",
    desc: "Building durable trust across government ministries, boards, licensed operators, and county communities through transparent dialogue.",
  },
  {
    num: "03",
    title: "Accountable Delivery",
    desc: "Measuring institutional performance against clear strategic KPIs, risk-based internal controls, and independent audit standards.",
  },
  {
    num: "04",
    title: "Regulatory Excellence",
    desc: "Translating statutory legislation into transparent governance frameworks that safeguard citizens and enable sustainable growth.",
  },
];

export default function VisionMissionValues() {
  const { t, language } = useLanguage();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  // Curved radial offsets matching the reference semi-circular stepped arc diagram
  const desktopOffsets = [
    "lg:-ml-16",
    "lg:-ml-4",
    "lg:-ml-4",
    "lg:-ml-16",
  ];

  return (
    <section
      id="foundations"
      className="scroll-mt-32 pt-4"
    >
      {/* Section Header */}
      <div className="mb-10">
        <h2 className="text-3xl md:text-4xl font-bold text-[#062457] dark:text-white tracking-tight leading-tight">
          Vision, Mission &amp; Core Values
        </h2>
        <p className="text-sm md:text-base text-[#062457]/90 dark:text-slate-200 mt-3 leading-relaxed">
          {language === "sw"
            ? "Misingi ya uongozi inayoongoza kazi yangu katika utawala wa umma, usimamizi wa fedha na mageuzi ya udhibiti."
            : language === "fr"
            ? "Les principes directeurs de mon engagement en faveur de la gouvernance publique, de la rigueur financière et de la croissance durable."
            : "Driving Governance. Enabling Sustainable Growth."}
        </p>
      </div>

      {/* Vision & Mission */}
      <div className="space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div>
            <h3 className="text-2xl font-bold text-[#062457] dark:text-white mb-3">
              Vision
            </h3>
            <p className="text-sm md:text-base text-[#062457]/90 dark:text-slate-200 leading-relaxed">
              Transparent, accountable public and private institutions governed by clear regulatory frameworks that protect national interests and unlock sustainable sector growth.
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-[#062457] dark:text-white mb-3">
              Mission
            </h3>
            <p className="text-sm md:text-base text-[#062457]/90 dark:text-slate-200 leading-relaxed">
              Aligning financial discipline, risk-based internal controls, and consultative policymaking so regulated organizations operate with measurable compliance and stakeholder confidence.
            </p>
          </div>
        </div>

        {/* Core Values Circular Stepped Flowchart on Clean White Surface (Dark Mode Adapts Cleanly) */}
        <div className="bg-white dark:bg-transparent text-[#062457] dark:text-white py-4 overflow-hidden">
          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-4">
            {/* Left Hub: Stepped Brand Orange Ring + Central White Circle */}
            <div className="relative shrink-0 flex items-center justify-center w-[240px] h-[240px] sm:w-[280px] sm:h-[280px] lg:w-[320px] lg:h-[340px]">
              <svg
                viewBox="0 0 340 360"
                className="w-full h-full overflow-visible"
                aria-hidden="true"
              >
                <defs>
                  <filter id="wedge-shadow" x="-15%" y="-15%" width="140%" height="140%">
                    <feDropShadow dx="2" dy="4" stdDeviation="4" floodColor="#062457" floodOpacity="0.18" />
                  </filter>
                </defs>

                {/* Base Brand Orange Outer Ring wrapping left hemisphere */}
                <circle
                  cx="155"
                  cy="180"
                  r="134"
                  fill="#F26D00"
                />

                {/* 4 Stepped Brand Orange Wedges along the Right Semi-Circle */}
                {/* Wedge 01 (Top-Right) */}
                <path
                  d="M 155 180 L 155 28 A 152 152 0 0 1 262 73 Z"
                  fill={activeIndex === 0 ? "#FF851B" : "#F26D00"}
                  filter="url(#wedge-shadow)"
                  className="transition-colors duration-200"
                />
                {/* Wedge 02 (Upper-Mid Right) */}
                <path
                  d="M 155 180 L 252 83 A 145 145 0 0 1 300 180 Z"
                  fill={activeIndex === 1 ? "#FF9A3C" : "#FF851B"}
                  filter="url(#wedge-shadow)"
                  className="transition-colors duration-200"
                />
                {/* Wedge 03 (Lower-Mid Right) */}
                <path
                  d="M 155 180 L 300 180 A 145 145 0 0 1 252 277 Z"
                  fill={activeIndex === 2 ? "#FF851B" : "#F26D00"}
                  filter="url(#wedge-shadow)"
                  className="transition-colors duration-200"
                />
                {/* Wedge 04 (Bottom-Right) */}
                <path
                  d="M 155 180 L 262 287 A 152 152 0 0 1 155 332 Z"
                  fill={activeIndex === 3 ? "#FF9A3C" : "#E06300"}
                  filter="url(#wedge-shadow)"
                  className="transition-colors duration-200"
                />

                {/* Central Crisp White Hub Circle */}
                <circle
                  cx="155"
                  cy="180"
                  r="112"
                  fill="#FFFFFF"
                  filter="url(#wedge-shadow)"
                />
              </svg>

              {/* Central Title Text Inside White Circle */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center pr-4 lg:pr-6 pointer-events-none">
                <h3 className="text-xl sm:text-2xl font-bold text-[#062457] leading-tight px-6">
                  Core<br />Values
                </h3>
              </div>
            </div>

            {/* Right Nodes: 01 - 04 Curved Flowchart Branches */}
            <div className="flex-1 w-full flex flex-col justify-between gap-6 lg:gap-7">
              {coreValuesFlow.map((val, idx) => {
                const isActive = activeIndex === idx;
                return (
                  <div
                    key={val.num}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onMouseLeave={() => setActiveIndex(null)}
                    onClick={() => setActiveIndex(isActive ? null : idx)}
                    className={`flex items-center gap-3 sm:gap-4 transition-transform duration-200 cursor-pointer ${
                      desktopOffsets[idx]
                    } ${isActive ? "translate-x-1" : ""}`}
                  >
                    {/* Numbered Circle Node */}
                    <div
                      className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center shrink-0 font-bold text-base sm:text-lg shadow-md transition-colors duration-200 ${
                        isActive
                          ? "bg-[#F26D00] text-white"
                          : "bg-[#062457] text-white dark:bg-white dark:text-[#062457]"
                      }`}
                    >
                      {val.num}
                    </div>

                    {/* Orange Horizontal Connector Line + Dot */}
                    <div className="hidden sm:flex items-center shrink-0" aria-hidden="true">
                      <span className="block w-8 md:w-12 h-[1.5px] bg-[#F26D00] dark:bg-[#FF851B]" />
                      <span className="block w-2 h-2 rounded-full bg-[#F26D00] dark:bg-[#FF851B]" />
                    </div>

                    {/* Value Title & Description */}
                    <div className="min-w-0">
                      <h4
                        className={`text-base sm:text-lg font-bold leading-snug transition-colors ${
                          isActive
                            ? "text-[#F26D00] dark:text-[#FF851B]"
                            : "text-[#062457] dark:text-white"
                        }`}
                      >
                        {val.title}
                      </h4>
                      <p className="text-sm md:text-base text-[#062457]/90 dark:text-slate-200 leading-relaxed mt-0.5">
                        {val.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
