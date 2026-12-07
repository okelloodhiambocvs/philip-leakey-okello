/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { policyImpacts } from "../data";

export default function PolicyImpact() {
  return (
    <section id="policy" className="scroll-mt-32 space-y-8">
      <div>
        <p className="text-xs font-sans tracking-[0.2em] text-[#F26D00] font-bold uppercase mb-2">
          NATIONAL POLICY &amp; REGULATORY REFORMS
        </p>
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#062457] dark:text-white tracking-tight mb-4">
          Policy &amp; Regulatory Innovation
        </h2>
        <p className="text-sm md:text-base font-sans text-[#2D3748] dark:text-slate-200 leading-relaxed">
          Effective oversight translates statutory legislation into practical, verifiable public accountability. From serving on the Technical Working Group on Private Security Regulations 2024 to facilitating public participation forums and enforcing PFM Act controls, our policy agenda modernizes industry standards while safeguarding citizen trust.
        </p>
      </div>

      {/* Single-Column Cleanly Separated Policy Narrative (Zero Stat Boxes, Zero Divided 4-Card Grid, No Blue Consensus Section) */}
      <div className="space-y-8">
        {policyImpacts.map((dimension) => (
          <article key={dimension.title} className="space-y-2.5">
            <h3 className="font-serif text-2xl font-bold text-[#062457] dark:text-white tracking-tight">
              {dimension.title}
            </h3>
            <p className="text-sm md:text-base font-sans text-[#2D3748] dark:text-slate-300 leading-relaxed">
              {dimension.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
