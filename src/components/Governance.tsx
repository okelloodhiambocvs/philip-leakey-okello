/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { boardCompetencies } from "../data";

interface GovernanceProps {
  showPhotoLead?: boolean;
}

export default function Governance({ showPhotoLead = true }: GovernanceProps) {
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

        {/* Editorial Bio + Photo Lead Layout */}
        {showPhotoLead && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-start mb-12">
            <div className="md:col-span-7 space-y-5">
              <p className="text-base md:text-lg font-serif text-[#062457] dark:text-slate-100 leading-relaxed">
                Effective governance bridges statutory law, prudent fiscal stewardship, and transparent institutional execution. As Director General / Chief Executive Officer and Secretary to the Board of Management at the Private Security Regulatory Authority (PSRA), and previously as Non-Executive Director and Chair of the Audit &amp; Risk Committee at Hazina Sacco Society Limited, I structure oversight frameworks that endure independent scrutiny.
              </p>
              <p className="text-sm md:text-base font-sans text-[#2D3748] dark:text-slate-300 leading-relaxed">
                Across more than a decade of boardroom and executive service, I have steered public and cooperative institutions, aligned operational departments with the Public Financial Management (PFM) Act and IPSAS standards, and built consensus across government ministries, law enforcement, and regulated private operators.
              </p>
            </div>

            <figure className="md:col-span-5 overflow-hidden">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src="/assets/aistudio/image_713c9b56.png"
                  alt="Philip Leakey Okello addressing a board governance and regulatory policy committee in Nairobi"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top img-sharp"
                />
              </div>
              <figcaption className="pt-3 text-xs font-serif italic text-[#4A5568] dark:text-slate-300 leading-relaxed">
                Addressing Executive Board and Policy Oversight Committee deliberations in Nairobi.
              </figcaption>
            </figure>
          </div>
        )}

        {/* Single-Column Cleanly Separated Editorial Narrative (Matches Biography Flow) */}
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
