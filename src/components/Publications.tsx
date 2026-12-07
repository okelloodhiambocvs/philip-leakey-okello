/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { publicationsArchive } from "../data";

export default function Publications() {
  const [selectedTag, setSelectedTag] = useState<string>("All");

  const allTags = ["All", "Journal Article", "Regulation", "Finance", "National Security", "State Corporations"];

  const filteredPubs =
    selectedTag === "All"
      ? publicationsArchive
      : publicationsArchive.filter((pub) => pub.tags.includes(selectedTag) || pub.type === selectedTag);

  return (
    <section id="publications" className="scroll-mt-24 pt-2">
      <div className="mb-6">
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#062457] dark:text-white tracking-tight mb-2.5">
          Publications &amp; Policy Papers
        </h2>
        <p className="text-sm md:text-base font-sans text-[#062457]/90 dark:text-slate-300 leading-relaxed">
          Peer-reviewed academic research, regulatory policy papers, and governance analyses.
        </p>
      </div>

      {/* Filter Toolbar */}
      <div className="flex flex-wrap items-center gap-2 mb-8">
        {allTags.map((tag) => (
          <button
            key={tag}
            onClick={() => setSelectedTag(tag)}
            className={`px-3 py-1.5 text-[11px] font-sans font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              selectedTag === tag
                ? "bg-[#062457] dark:bg-[#F26D00] text-white"
                : "text-[#062457] dark:text-white bg-[#062457]/5 dark:bg-white/5 hover:text-[#F26D00]"
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Open Editorial Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredPubs.map((pub) => (
          <article
            key={pub.id}
            className="flex flex-col justify-between space-y-4 pt-4 border-t border-[#062457]/12 dark:border-white/15"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2.5 text-xs font-sans text-[#062457]/70 dark:text-slate-300">
                <span className="font-semibold text-[#F26D00] uppercase tracking-wider">
                  {pub.type}
                </span>
                <span className="tabular-nums">{pub.date}</span>
              </div>

              <h3 className="font-serif text-xl font-bold text-[#062457] dark:text-white mb-2 leading-snug">
                {pub.title}
              </h3>

              {pub.authors && (
                <p className="text-xs font-sans font-semibold text-[#062457]/75 dark:text-slate-200 mb-2">
                  Co-authored: {pub.authors}
                </p>
              )}

              <p className="text-sm md:text-base font-sans text-[#062457]/90 dark:text-slate-300 leading-relaxed">
                {pub.summary}
              </p>
            </div>

            <div className="space-y-2.5">
              <p className="text-xs font-sans text-[#062457]/70 dark:text-slate-300">
                {pub.tags.join(" · ")}
              </p>

              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-sans font-semibold text-[#062457] dark:text-slate-200 truncate">
                  {pub.publisher}
                </span>

                {pub.url ? (
                  <a
                    href={pub.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-sans font-semibold text-[#F26D00] hover:text-[#062457] dark:hover:text-white shrink-0 uppercase tracking-wider transition-colors"
                  >
                    Read Article
                  </a>
                ) : (
                  <a
                    href={`mailto:info@leakeyokello.com?subject=${encodeURIComponent(`Request for Policy Brief: ${pub.title}`)}`}
                    className="text-xs font-sans font-semibold text-[#F26D00] hover:text-[#062457] dark:hover:text-white shrink-0 uppercase tracking-wider transition-colors"
                  >
                    Request Copy
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
