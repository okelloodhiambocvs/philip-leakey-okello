/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { educatorMemberships, profileIdentity } from "../data";

export default function Education() {
  return (
    <section id="credentials" className="scroll-mt-32 space-y-14">
      {/* Obama Library Bio + Photo Lead Layout for Credentials */}
      <div>
        <div className="mb-8">
          <p className="text-xs font-sans tracking-[0.2em] text-[#F26D00] font-bold uppercase mb-2">
            CREDENTIALS, EDUCATION &amp; CERTIFICATIONS
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#062457] dark:text-white tracking-tight">
            Academic Background &amp; Professional Accreditations
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="md:col-span-7 space-y-5">
            <p className="text-base md:text-lg font-serif text-[#062457] dark:text-slate-100 leading-relaxed">
              My executive authority is grounded in rigorous international accounting credentials, internal audit governance training, and continuous scholarly inquiry in finance and strategic management.
            </p>
            <p className="text-sm md:text-base font-sans text-[#2D3748] dark:text-slate-300 leading-relaxed">
              Currently pursuing a Doctor of Philosophy in Business Administration and Management (Finance) at Moi University after completing an MBA in Accounting (Moi University) and an honours BSc in Accounting and Business Management (Oxford Brookes University), I pair ACCA and IIAK professional standing with specialized certification in IPSAS, the Public Financial Management (PFM) Act, and ISO 9001 Quality Management System internal auditing.
            </p>
          </div>

          <figure className="md:col-span-5 overflow-hidden">
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src="/assets/aistudio/image_a0458a50.png"
                alt="Philip Leakey Okello during inter-agency regulatory policy deliberations in Nairobi"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <figcaption className="pt-3 text-xs font-serif italic text-[#4A5568] dark:text-slate-300 leading-relaxed">
              Inter-agency regulatory and public finance policy deliberations in Nairobi County, Kenya.
            </figcaption>
          </figure>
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
                <p className="text-xs font-mono text-[#64748B] dark:text-slate-400 tabular-nums mb-1">
                  {edu.period}
                </p>
                <h4 className="font-serif text-xl font-bold text-[#062457] dark:text-white mb-2 leading-snug">
                  {edu.degree}
                </h4>
                <p className="text-xs font-sans text-[#2D3748] dark:text-slate-300 leading-relaxed">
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
                <p className="text-xs font-sans text-[#2D3748] dark:text-slate-300 leading-relaxed mt-1">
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
            <p className="text-xs font-sans leading-relaxed text-[#2D3748] dark:text-slate-200">
              {profileIdentity.languages.map((l) => `${l.name} (${l.level})`).join(", ")}
            </p>
            <p className="text-xs font-sans leading-relaxed text-[#4A5568] dark:text-slate-300">
              Core executive focus areas: {profileIdentity.topSkills.join(", ")}.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
