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
      <div className="max-w-7xl mx-auto w-full px-6 md:px-12 pt-3 md:pt-4">
        <div className="aspect-[3/2] max-h-[480px] w-full bg-[#041B42] overflow-hidden">
          <img
            src={bgImage}
            alt={title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-[50%_18%]"
          />
        </div>
      </div>

      <div className="max-w-7xl mx-auto w-full px-6 md:px-12 py-6 md:py-8">
        <div className="max-w-4xl">
          <h1 className="font-serif text-3xl md:text-5xl font-bold text-white tracking-tight leading-[1.12] mb-2.5 text-balance">
            {title}
          </h1>

          <p className="text-sm md:text-base font-sans font-light text-slate-100 leading-relaxed">
            {subtitle}
          </p>

          {actions && <div className="mt-5">{actions}</div>}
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
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-8 md:py-11">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <aside className="lg:col-span-3 lg:sticky lg:top-24">
            {anchors.length > 0 && (
              <div>
                <h2 className="text-xs font-sans font-bold uppercase tracking-[0.18em] text-[#062457] dark:text-[#FF851B] mb-3">
                  On This Page
                </h2>
                <ul className="space-y-2">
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

          <div className="lg:col-span-9 min-w-0 space-y-12">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
