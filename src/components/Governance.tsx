/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { boardCompetencies } from "../data";

export default function Governance() {
  return (
    <div className="space-y-12">
      <section id="governance" className="scroll-mt-24">
        <div className="mb-6">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#062457] dark:text-white tracking-tight">
            Board Stewardship &amp; Fiduciary Standards
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start mb-10">
          <div className="md:col-span-7 space-y-4">
            <p className="text-sm md:text-base font-sans text-[#062457]/90 dark:text-slate-200 leading-relaxed">
              Effective governance bridges statutory law, prudent fiscal stewardship, and transparent institutional execution. As Director General / Chief Executive Officer and Secretary to the Board of Management at the Private Security Regulatory Authority (PSRA), and previously as Non-Executive Director and Chair of the Audit &amp; Risk Committee at Hazina Sacco Society Limited, I structure oversight frameworks that endure independent scrutiny.
            </p>
            <p className="text-sm md:text-base font-sans text-[#062457]/90 dark:text-slate-300 leading-relaxed">
              Across more than a decade of boardroom and executive service, I have steered public and cooperative institutions, aligned operational departments with the Public Financial Management (PFM) Act and IPSAS standards, and built consensus across government ministries, law enforcement, and regulated private operators.
            </p>
          </div>

          <figure className="md:col-span-5">
            <div className="aspect-[3/2] bg-[#041B42] overflow-hidden">
              <img
                src="/assets/aistudio/WhatsApp_Image_2026-12-07_at_7.10.11_PM__1__dae788b5.jpeg"
                alt="Philip Leakey Okello presenting regulatory policy updates at an official committee lectern"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-[50%_18%]"
              />
            </div>
            <figcaption className="mt-2 text-xs font-sans text-[#062457]/75 dark:text-slate-300">
              Statutory Board &amp; Oversight Committee Briefing
            </figcaption>
          </figure>
        </div>

        {/* Single-Column Cleanly Separated Editorial Subsections */}
        <div id="competencies" className="scroll-mt-24 space-y-8">
          {boardCompetencies.map((comp) => (
            <article key={comp.title} className="space-y-2">
              <h3 className="font-serif text-2xl font-bold tracking-tight text-[#062457] dark:text-white">
                {comp.title}
              </h3>
              <p className="text-sm md:text-base font-sans text-[#062457]/90 dark:text-slate-300 leading-relaxed">
                {comp.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Committee Endorsement Block */}
      <section id="endorsement" className="scroll-mt-24 pt-2 border-t border-[#062457]/12 dark:border-white/15">
        <blockquote className="py-3">
          <p className="font-serif text-xl md:text-2xl italic text-[#062457] dark:text-slate-100 leading-relaxed">
            &ldquo;Strong governance establishes immediate credibility in committees managing risk, auditing public resources, or guiding national institutional transitions.&rdquo;
          </p>
          <footer className="font-sans text-xs font-bold text-[#F26D00] tracking-widest uppercase mt-3">
            Philip Leakey Okello, ACCA, IIAK
          </footer>
        </blockquote>
      </section>
    </div>
  );
}
