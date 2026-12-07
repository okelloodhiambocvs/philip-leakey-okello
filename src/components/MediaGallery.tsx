/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { professionalGallery, mediaSpeakingEvents } from "../data";

export default function MediaGallery() {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", "Official", "Boardroom", "Speaking"];

  const filteredGallery =
    activeCategory === "All"
      ? professionalGallery
      : professionalGallery.filter((item) => item.category === activeCategory);

  return (
    <section id="media-gallery" className="scroll-mt-24 space-y-12">
      {/* Executive Photo Gallery */}
      <div>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#062457] dark:text-white tracking-tight">
              Executive Gallery
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 text-[11px] font-sans font-semibold cursor-pointer transition-colors whitespace-nowrap ${
                  activeCategory === cat
                    ? "bg-[#062457] dark:bg-[#F26D00] text-white"
                    : "text-[#062457] dark:text-white bg-[#062457]/5 dark:bg-white/5 hover:text-[#F26D00]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {filteredGallery.map((item) => (
            <figure key={item.id} className="overflow-hidden">
              <div className="aspect-[3/2] bg-[#041B42] overflow-hidden">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-[50%_15%]"
                />
              </div>
              <figcaption className="pt-3.5">
                <p className="text-xs font-sans text-[#062457]/70 dark:text-slate-300 mb-1">
                  <span className="text-[#F26D00] font-semibold mr-2">{item.event}</span>
                  <span className="tabular-nums">{item.year}</span>
                </p>
                <h3 className="font-serif text-lg font-bold text-[#062457] dark:text-white leading-snug">
                  {item.title}
                </h3>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Speaking & Public Engagements Log */}
      <div id="engagements-log" className="scroll-mt-24 pt-4 border-t border-[#062457]/12 dark:border-white/15">
        <div className="mb-6 pt-4">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#062457] dark:text-white tracking-tight mb-2.5">
            Media &amp; Speaking
          </h2>
          <p className="text-sm md:text-base font-sans text-[#062457]/90 dark:text-slate-300 leading-relaxed">
            Keynote sessions, multi-county public participation forums, and inter-governmental regulatory briefings across Kenya.
          </p>
        </div>

        <div className="space-y-6">
          {mediaSpeakingEvents.map((evt) => (
            <div
              key={evt.id}
              className="py-3 flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="flex-1">
                <p className="text-xs font-sans text-[#062457]/70 dark:text-slate-300 mb-1">
                  <span className="font-semibold text-[#F26D00] uppercase tracking-wider mr-2">Forum</span>
                  <span className="tabular-nums">{evt.date}</span>
                </p>
                <h3 className="font-serif text-xl font-bold text-[#062457] dark:text-white mb-1">
                  {evt.title}
                </h3>
                <p className="text-sm md:text-base font-sans text-[#062457]/90 dark:text-slate-300">
                  {evt.event}
                </p>
              </div>

              <span className="text-xs font-sans text-[#062457] dark:text-slate-200 font-semibold shrink-0">
                {evt.location}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
