/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { policyImpacts } from "../data";

export default function PolicyImpact() {
  return (
    <section id="policy" className="scroll-mt-24 space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        <div className="md:col-span-7">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#062457] dark:text-white tracking-tight mb-3">
            Policy &amp; Regulatory Innovation
          </h2>
          <p className="text-sm md:text-base font-sans text-[#062457]/90 dark:text-slate-200 leading-relaxed">
            Effective oversight translates statutory legislation into practical, verifiable public accountability. From serving on the Technical Working Group on Private Security Regulations 2024 to facilitating public participation forums and enforcing PFM Act controls, our policy agenda modernizes industry standards while safeguarding citizen trust.
          </p>
        </div>

        <figure className="md:col-span-5">
          <div className="aspect-[3/2] bg-[#041B42] overflow-hidden">
            <img
              src="/assets/aistudio/WhatsApp_Image_2026-12-07_at_7.10.09_PM__2__0dacd77d.jpeg"
              alt="Philip Leakey Okello speaking during a Ministry of Interior and National Administration consultative session"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-[50%_15%]"
            />
          </div>
          <figcaption className="mt-2 text-xs font-sans text-[#062457]/75 dark:text-slate-300">
            Ministry of Interior &amp; National Administration (MINA) Consultation
          </figcaption>
        </figure>
      </div>

      <div className="space-y-8">
        {policyImpacts.map((dimension) => (
          <article key={dimension.title} className="space-y-2">
            <h3 className="font-serif text-2xl font-bold text-[#062457] dark:text-white tracking-tight">
              {dimension.title}
            </h3>
            <p className="text-sm md:text-base font-sans text-[#062457]/90 dark:text-slate-300 leading-relaxed">
              {dimension.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
