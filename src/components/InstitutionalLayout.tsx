/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ReactNode } from "react";

export interface AnchorLink {
  id: string;
  label: string;
}

interface PageBannerProps {
  breadcrumbLabel?: string;
  eyebrow?: string;
  title: string;
  subtitle: string;
  bgImage: string;
  photoCaption?: string;
  onNavigateHome?: () => void;
  actions?: ReactNode;
}

export function PageBanner({
  title,
  subtitle,
  bgImage,
  actions,
}: PageBannerProps) {
  return (
    <section className="bg-[#041B42] text-white overflow-hidden">
      {/* Unobstructed Full-Width Sub-Page Photography (Zero Dark Scrim or Text Overlaid on Image) */}
      <div className="w-full h-[280px] sm:h-[360px] md:h-[440px] lg:h-[480px] bg-[#041B42] overflow-hidden">
        <img
          src={bgImage}
          alt={title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-[center_18%]"
        />
      </div>

      {/* Crisp Brand Navy Page Header Band Directly Beneath Photograph */}
      <div className="max-w-7xl mx-auto w-full px-6 md:px-12 py-8 md:py-10">
        <div className="max-w-4xl">
          <h1 className="font-serif text-4xl md:text-5xl lg:text-[3.5rem] font-bold text-white tracking-tight leading-[1.1] mb-3 text-balance">
            {title}
          </h1>

          <p className="text-base md:text-lg font-sans font-light text-slate-100 leading-relaxed">
            {subtitle}
          </p>

          {actions && <div className="mt-6">{actions}</div>}
        </div>
      </div>
    </section>
  );
}

interface SidebarPageShellProps {
  activePage: string;
  onNavigate: (page: string) => void;
  onOpenCv: () => void;
  anchors: AnchorLink[];
  sectionTitle?: string;
  children: ReactNode;
}

export function SidebarPageShell({
  anchors,
  children,
}: SidebarPageShellProps) {
  const scrollToAnchor = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="bg-white dark:bg-[#04122b] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Page-Only Sidebar: On This Page Only */}
          <aside className="lg:col-span-3 lg:sticky lg:top-32">
            {anchors.length > 0 && (
              <div>
                <h2 className="text-xs font-sans font-bold uppercase tracking-[0.18em] text-[#062457] dark:text-[#FF851B] mb-4">
                  On This Page
                </h2>
                <ul className="space-y-2.5">
                  {anchors.map((anchor) => (
                    <li key={anchor.id}>
                      <button
                        onClick={() => scrollToAnchor(anchor.id)}
                        className="text-sm font-sans text-[#062457] dark:text-slate-200 hover:text-[#F26D00] dark:hover:text-[#FF851B] text-left cursor-pointer transition-colors"
                      >
                        {anchor.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>

          {/* Right Main Editorial Content Column (Uniformly Left-Aligned) */}
          <div className="lg:col-span-9 min-w-0 space-y-16">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
