/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { boardCompetencies } from "../data";

export default function Governance() {
  return (
    <div className="space-y-14">
      <section id="governance" className="scroll-mt-32">
        <div className="mb-8">
          <p className="text-xs font-sans tracking-[0.2em] text-[#F26D00] font-bold uppercase mb-2">
            GOVERNANCE &amp; POLICY LEADERSHIP
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#062457] dark:text-white tracking-tight">
            Board Stewardship &amp; Fiduciary Standards
          </h2>
        </div>

        {/* Unified Full-Column Editorial Narrative (Engagement Photo Moved to Gallery) */}
        <div className="space-y-5 mb-12">
          <p className="text-base md:text-lg font-serif text-[#062457] dark:text-slate-100 leading-relaxed">
            Effective governance bridges statutory law, prudent fiscal stewardship, and transparent institutional execution. As Director General / Chief Executive Officer and Secretary to the Board of Management at the Private Security Regulatory Authority (PSRA), and previously as Non-Executive Director and Chair of the Audit &amp; Risk Committee at Hazina Sacco Society Limited, I structure oversight frameworks that endure independent scrutiny.
          </p>
          <p className="text-sm md:text-base font-sans text-[#2D3748] dark:text-slate-300 leading-relaxed">
            Across more than a decade of boardroom and executive service, I have steered public and cooperative institutions, aligned operational departments with the Public Financial Management (PFM) Act and IPSAS standards, and built consensus across government ministries, law enforcement, and regulated private operators.
          </p>
        </div>

        {/* Single-Column Cleanly Separated Editorial Subsections */}
        <div id="competencies" className="scroll-mt-32 space-y-8">
          {boardCompetencies.map((comp) => (
            <article key={comp.title} className="space-y-2.5">
              <h3 className="font-serif text-2xl font-bold tracking-tight text-[#062457] dark:text-white">
                {comp.title}
              </h3>
              <p className="text-sm md:text-base font-sans text-[#2D3748] dark:text-slate-300 leading-relaxed">
                {comp.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Committee Endorsement Block */}
      <section id="endorsement" className="scroll-mt-32 pt-2">
        <blockquote className="py-2">
          <p className="font-serif text-xl md:text-2xl italic text-[#062457] dark:text-slate-100 leading-relaxed">
            &ldquo;Strong governance establishes immediate credibility in committees managing risk, auditing public resources, or guiding national institutional transitions.&rdquo;
          </p>
          <footer className="font-sans text-xs font-bold text-[#F26D00] tracking-widest uppercase mt-4">
            Philip Leakey Okello, ACCA, IIAK
          </footer>
        </blockquote>
      </section>
    </div>
  );
}
