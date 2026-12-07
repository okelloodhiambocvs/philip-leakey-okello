/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { educatorMemberships, profileIdentity } from "../data";

export default function Education() {
  return (
    <section id="credentials" className="scroll-mt-32 space-y-14">
      {/* Unified Academic Background & Credentials Prose (Engagement Photo Moved to Gallery) */}
      <div>
        <div className="mb-8">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#062457] dark:text-white tracking-tight">
            Academic Background &amp; Professional Accreditations
          </h2>
        </div>

        <div className="space-y-5">
          <p className="text-sm md:text-base font-sans text-[#062457]/90 dark:text-slate-200 leading-relaxed">
            My executive authority is grounded in rigorous international accounting credentials, internal audit governance training, and continuous scholarly inquiry in finance and strategic management.
          </p>
          <p className="text-sm md:text-base font-sans text-[#062457]/90 dark:text-slate-300 leading-relaxed">
            Currently pursuing a Doctor of Philosophy in Business Administration and Management (Finance) at Moi University after completing an MBA in Accounting (Moi University) and an honours BSc in Accounting and Business Management (Oxford Brookes University), I pair ACCA and IIAK professional standing with specialized certification in IPSAS, the Public Financial Management (PFM) Act, and ISO 9001 Quality Management System internal auditing.
          </p>
        </div>
      </div>

      {/* Academic & Certifications Grid (No Lines, No Box Cards, No Dots) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-6 space-y-6">
          <h3 className="text-xs font-sans tracking-[0.18em] font-bold text-[#062457] dark:text-white uppercase">
            Academic Degrees
          </h3>

          <div className="space-y-7">
            {educatorMemberships.education.map((edu, idx) => (
              <div key={idx}>
                <p className="text-xs font-mono text-[#062457]/70 dark:text-slate-300 tabular-nums mb-1">
                  {edu.period}
                </p>
                <h4 className="font-serif text-xl font-bold text-[#062457] dark:text-white mb-2 leading-snug">
                  {edu.degree}
                </h4>
                <p className="text-sm md:text-base font-sans text-[#062457]/90 dark:text-slate-300 leading-relaxed">
                  {edu.institution}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 space-y-6">
          <h3 className="text-xs font-sans tracking-[0.18em] font-bold text-[#062457] dark:text-white uppercase">
            Certifications &amp; Professional Bodies
          </h3>

          <div className="space-y-6">
            {educatorMemberships.memberships.map((mem, idx) => (
              <div key={idx}>
                <h4 className="font-serif text-lg font-bold text-[#062457] dark:text-white">
                  {mem.title}
                </h4>
                <p className="text-sm md:text-base font-sans text-[#062457]/90 dark:text-slate-300 leading-relaxed mt-1">
                  {mem.organization}
                </p>
                {"idNumber" in mem && mem.idNumber && (
                  <p className="mt-1.5 text-xs font-mono text-[#F26D00] font-semibold">
                    {mem.idNumber}
                  </p>
                )}
              </div>
            ))}
          </div>

          <div className="pt-4 space-y-2.5">
            <span className="block text-xs font-mono text-[#F26D00] tracking-widest uppercase font-bold">
              Languages &amp; Core Competencies
            </span>
            <p className="text-sm md:text-base font-sans leading-relaxed text-[#062457]/90 dark:text-slate-200">
              {profileIdentity.languages.map((l) => `${l.name} (${l.level})`).join(", ")}
            </p>
            <p className="text-sm md:text-base font-sans leading-relaxed text-[#062457]/80 dark:text-slate-300">
              Core executive focus areas: {profileIdentity.topSkills.join(", ")}.
            </p>
          </div>
        </div>
      </div>

      {/* Peer-Reviewed Published Journal Research */}
      <div id="published-research" className="scroll-mt-32 pt-2 space-y-4">
        <h3 className="text-xs font-sans tracking-[0.18em] font-bold text-[#062457] dark:text-white uppercase">
          Peer-Reviewed Journal Publication
        </h3>
        <div className="space-y-2.5">
          <h4 className="font-serif text-xl md:text-2xl font-bold text-[#062457] dark:text-white leading-snug">
            {educatorMemberships.peerReviewedResearch.title}
          </h4>
          <p className="text-xs font-sans font-semibold text-[#F26D00]">
            {educatorMemberships.peerReviewedResearch.authors} · {educatorMemberships.peerReviewedResearch.journal}
          </p>
          <p className="text-sm md:text-base font-sans text-[#062457]/90 dark:text-slate-300 leading-relaxed">
            {educatorMemberships.peerReviewedResearch.summary}
          </p>
          <div className="pt-1">
            <a
              href={educatorMemberships.peerReviewedResearch.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-[#062457] hover:bg-[#F26D00] dark:bg-[#F26D00] dark:hover:bg-[#D45B00] text-white text-[11px] font-sans font-bold uppercase tracking-wider px-4 py-2 transition-colors"
            >
              Read Published Article
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
