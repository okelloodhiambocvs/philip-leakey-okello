/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { AnimatePresence } from "motion/react";
import { Linkedin, Facebook, ArrowUp, Sun, Moon } from "lucide-react";
import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import { PageBanner, SidebarPageShell } from "./components/InstitutionalLayout";
import VisionMissionValues from "./components/VisionMissionValues";
import About from "./components/About";
import Timeline from "./components/Timeline";
import Governance from "./components/Governance";
import PolicyImpact from "./components/PolicyImpact";
import Philosophy from "./components/Philosophy";
import Publications from "./components/Publications";
import MediaGallery from "./components/MediaGallery";
import Education from "./components/Education";
import Contact from "./components/Contact";
import OutreachPortal from "./components/OutreachPortal";
import ExecutiveCv from "./components/ExecutiveCv";
import NewsletterBrief from "./components/NewsletterBrief";
import LegalPage from "./components/LegalPages";

type PageId =
  | "home"
  | "biography"
  | "governance"
  | "credentials"
  | "gallery"
  | "contact"
  | "privacy-policy"
  | "terms";

const pageSeoMap: Record<PageId, { title: string; description: string }> = {
  home: {
    title: "Philip Leakey Okello | Director General & CEO, PSRA",
    description:
      "Official executive profile of Philip Leakey Okello, ACCA, IIAK — Director General / CEO of PSRA, Governance Expert, and Public Policy Leader in Kenya.",
  },
  biography: {
    title: "Biography – Philip Leakey Okello | Director General & CEO, PSRA",
    description:
      "Career journey of Philip Leakey Okello across Hazina Sacco board stewardship, public financial management, and executive leadership at PSRA.",
  },
  governance: {
    title: "Governance & Policy – Philip Leakey Okello | PSRA",
    description:
      "Board stewardship, Private Security Regulations 2024 implementation, IPSAS and PFM Act oversight, and policy publications by Philip Leakey Okello.",
  },
  credentials: {
    title: "Credentials & Education – Philip Leakey Okello, ACCA, IIAK",
    description:
      "PhD Candidate & MBA (Moi University), BSc (Oxford Brookes), ACCA, IIAK, ISO 9001 QMS, peer-reviewed finance research, and downloadable CV.",
  },
  gallery: {
    title: "Executive Gallery – Philip Leakey Okello",
    description:
      "Official photography from national security forums, Ministry of Interior consultations, parliamentary committee sessions, and board deliberations.",
  },
  contact: {
    title: "Contact – Philip Leakey Okello | Nairobi, Kenya",
    description:
      "Direct contact channels for board governance appointments, regulatory advisory, speaking invitations, and official inquiries in Nairobi.",
  },
  "privacy-policy": {
    title: "Privacy Policy – Philip Leakey Okello",
    description:
      "Data protection and correspondence privacy commitments for the official executive website of Philip Leakey Okello.",
  },
  terms: {
    title: "Terms & Conditions – Philip Leakey Okello",
    description:
      "Public charter and terms of use governing published executive materials and resources on the official website of Philip Leakey Okello.",
  },
};

export default function App() {
  const [isCvOpen, setIsCvOpen] = useState(false);

  const getPageFromHash = (): PageId => {
    if (typeof window === "undefined") return "home";
    const hash = window.location.hash.replace("#", "").toLowerCase();
    if (hash === "biography" || hash === "about" || hash === "timeline") return "biography";
    if (
      hash === "governance" ||
      hash === "board" ||
      hash === "governance-and-board" ||
      hash === "policy" ||
      hash === "impact" ||
      hash === "policy-impact" ||
      hash === "leadership" ||
      hash === "publications"
    ) {
      return "governance";
    }
    if (hash === "credentials" || hash === "credential" || hash === "education") return "credentials";
    if (hash === "gallery" || hash === "media" || hash === "photos") return "gallery";
    if (hash === "contact" || hash === "outreach") return "contact";
    if (hash === "privacy-policy" || hash === "privacy") return "privacy-policy";
    if (hash === "terms" || hash === "terms-and-conditions") return "terms";
    return "home";
  };

  const [activePage, setActivePage] = useState<PageId>(getPageFromHash);

  useEffect(() => {
    const handleHashChange = () => {
      const page = getPageFromHash();
      setActivePage(page);
    };
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  // Update per-page SEO title, description, OpenGraph, and canonical URL
  useEffect(() => {
    const seo = pageSeoMap[activePage] || pageSeoMap.home;
    document.title = seo.title;

    const canonicalUrl =
      window.location.origin + window.location.pathname + (activePage === "home" ? "" : `#${activePage}`);

    let canonicalEl = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalEl) {
      canonicalEl = document.createElement("link");
      canonicalEl.setAttribute("rel", "canonical");
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute("href", canonicalUrl);

    const updateMeta = (selector: string, attr: "name" | "property", key: string, content: string) => {
      let el = document.querySelector<HTMLMetaElement>(selector);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    updateMeta('meta[name="description"]', "name", "description", seo.description);
    updateMeta('meta[property="og:title"]', "property", "og:title", seo.title);
    updateMeta('meta[property="og:description"]', "property", "og:description", seo.description);
    updateMeta('meta[property="og:url"]', "property", "og:url", canonicalUrl);
    updateMeta('meta[name="twitter:title"]', "name", "twitter:title", seo.title);
    updateMeta('meta[name="twitter:description"]', "name", "twitter:description", seo.description);
  }, [activePage]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    document.documentElement.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNavigate = (page: string, anchor?: string) => {
    const targetPage = (
      page === "home" ? "home" :
      page === "biography" || page === "timeline" ? "biography" :
      page === "governance" || page === "policy" || page === "leadership" ? "governance" :
      page === "credentials" ? "credentials" :
      page === "gallery" ? "gallery" :
      page === "contact" ? "contact" :
      page === "privacy-policy" ? "privacy-policy" :
      page === "terms" ? "terms" : "home"
    ) as PageId;

    setActivePage(targetPage);
    window.location.hash = targetPage === "home" ? "" : targetPage;

    if (anchor) {
      setTimeout(() => {
        const el = document.getElementById(anchor);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
          scrollToTop();
        }
      }, 120);
    } else {
      scrollToTop();
    }
  };

  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== "undefined") {
      const savedTheme = localStorage.getItem("theme");
      if (savedTheme === "dark") return true;
      if (savedTheme === "light") return false;
      return window.matchMedia("(prefers-color-scheme: dark)").matches;
    }
    return false;
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDarkMode]);

  const dossierCards = [
    {
      id: "biography",
      kicker: "Executive Biography",
      title: "Career Journey & Public Service",
      desc: "Detailed biography spanning Hazina Sacco board stewardship and progressive executive leadership up to Director General / CEO of PSRA.",
      cta: "Read Full Biography",
      imageUrl: "/assets/aistudio/WhatsApp_Image_2026-12-07_at_7.10.10_PM__2__e65d2573.jpeg",
      imageAlt: "Philip Leakey Okello shaking hands with Principal Secretary Raymond Omollo",
    },
    {
      id: "governance",
      kicker: "Governance & Policy",
      title: "Board Stewardship & Regulatory Reform",
      desc: "Oversight under Private Security Regulations 2024, Audit Committee stewardship, public participation frameworks, and policy publications.",
      cta: "Explore Governance & Policy",
      imageUrl: "/assets/aistudio/WhatsApp_Image_2026-12-07_at_7.10.11_PM__1__dae788b5.jpeg",
      imageAlt: "Philip Leakey Okello addressing a regulatory oversight committee from the lectern",
    },
    {
      id: "credentials",
      kicker: "Qualifications",
      title: "Academic Degrees, ACCA, IIAK & CV",
      desc: "PhD Candidate & MBA (Moi University), BSc (Oxford Brookes), ACCA, IIAK, ISO 9001 QMS, IPSAS/PFM specialist, and downloadable Profile PDF.",
      cta: "View Credentials",
      imageUrl: "/assets/aistudio/WhatsApp_Image_2026-12-07_at_7.10.10_PM__1__0d48cd21.jpeg",
      imageAlt: "Philip Leakey Okello seated in an executive boardroom committee session",
    },
    {
      id: "gallery",
      kicker: "Engagements & Photography",
      title: "Executive Gallery & Public Forums",
      desc: "Browse official photography from Harambee House briefings, Ministry of Interior consultations, board sessions, and community outreach.",
      cta: "View Gallery",
      imageUrl: "/assets/aistudio/WhatsApp_Image_2026-12-07_at_7.10.09_PM_09a4578c.jpeg",
      imageAlt: "Philip Leakey Okello speaking at a Ministry of Interior consultative roundtable",
    },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-[#04122b] text-[#062457] dark:text-slate-100 transition-colors duration-300 relative flex flex-col justify-between">
      {/* Fixed Frosted Glass Navigation Bar */}
      <Navigation
        onOpenCv={() => setIsCvOpen(true)}
        isDarkMode={isDarkMode}
        onToggleDarkMode={() => setIsDarkMode(!isDarkMode)}
        activePage={activePage}
        onNavigate={handleNavigate}
      />

      <main id="executive-canvas" className="flex-1 pt-16 md:pt-[74px]">
        {/* ================= PAGE 1: HOME / LANDING PAGE ================= */}
        {activePage === "home" && (
          <div key="home-page">
            <Hero onOpenCv={() => setIsCvOpen(true)} onNavigate={handleNavigate} />

            <SidebarPageShell
              activePage="home"
              onNavigate={handleNavigate}
              onOpenCv={() => setIsCvOpen(true)}
              anchors={[
                { id: "overview", label: "Executive Overview" },
                { id: "foundations", label: "Vision, Mission & Core Values" },
                { id: "timeline", label: "Career Progression & Systemic Impact" },
                { id: "dossiers", label: "Core Leadership & Governance" },
                { id: "executive-newsletter", label: "The Executive Brief" },
              ]}
            >
              <About mode="home" />
              <VisionMissionValues />
              <Timeline mode="home" onNavigate={handleNavigate} />

              <section id="dossiers" className="scroll-mt-24 pt-2 border-t border-[#062457]/12 dark:border-white/15">
                <div className="mb-8 pt-4">
                  <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#062457] dark:text-white tracking-tight">
                    Core Leadership &amp; Corporate Governance Pillars
                  </h2>
                  <p className="text-sm md:text-base font-sans text-[#062457]/90 dark:text-slate-300 mt-2 leading-relaxed">
                    Select any area below to explore my full executive biography, governance and regulatory policy mandate, academic credentials, or official engagement gallery.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-10">
                  {dossierCards.map((card) => (
                    <button
                      key={card.id}
                      onClick={() => handleNavigate(card.id)}
                      className="text-left group flex flex-col justify-between cursor-pointer"
                    >
                      <div>
                        <div className="aspect-[3/2] w-full bg-[#041B42] overflow-hidden mb-4">
                          <img
                            src={card.imageUrl}
                            alt={card.imageAlt}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover object-[50%_18%] group-hover:scale-[1.02] transition-transform duration-300"
                          />
                        </div>
                        <span className="block text-xs font-sans text-[#F26D00] font-bold uppercase tracking-wider mb-1.5">
                          {card.kicker}
                        </span>
                        <h3 className="font-serif text-2xl font-bold text-[#062457] dark:text-white group-hover:text-[#F26D00] dark:group-hover:text-[#FF851B] transition-colors mb-2">
                          {card.title}
                        </h3>
                        <p className="text-sm md:text-base font-sans text-[#062457]/90 dark:text-slate-300 leading-relaxed">
                          {card.desc}
                        </p>
                      </div>
                      <div className="mt-3.5 text-xs font-sans font-semibold uppercase tracking-wider text-[#062457] dark:text-[#FF851B] group-hover:text-[#F26D00] transition-colors">
                        <span>{card.cta}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </section>

              <NewsletterBrief />
            </SidebarPageShell>
          </div>
        )}

        {/* ================= PAGE 2: BIOGRAPHY ================= */}
        {activePage === "biography" && (
          <div key="biography-page">
            <PageBanner
              title="Biography of Philip Leakey Okello"
              subtitle="Over a decade across cooperative board stewardship, financial governance, and national security regulation from Nairobi to Director General / CEO of PSRA."
              bgImage="/assets/aistudio/WhatsApp_Image_2026-12-07_at_7.10.10_PM_bfae88da.jpeg"
              onNavigateHome={() => handleNavigate("home")}
            />
            <SidebarPageShell
              activePage="biography"
              onNavigate={handleNavigate}
              onOpenCv={() => setIsCvOpen(true)}
              anchors={[
                { id: "overview", label: "Full Executive Biography" },
                { id: "timeline", label: "Career Roles & Milestones" },
              ]}
            >
              <About mode="full-bio" />
              <Timeline mode="full" showJourneySummary={false} />
            </SidebarPageShell>
          </div>
        )}

        {/* ================= PAGE 3: GOVERNANCE & POLICY ================= */}
        {activePage === "governance" && (
          <div key="governance-page">
            <PageBanner
              title="Governance, Board & Policy Impact"
              subtitle="Secretary to the PSRA Board of Management, former Audit & Risk Chair at Hazina Sacco Society Limited, and steward of Kenya's Private Security Regulations 2024."
              bgImage="/assets/aistudio/WhatsApp_Image_2026-12-07_at_7.10.09_PM__3__ad8f9215.jpeg"
              onNavigateHome={() => handleNavigate("home")}
            />
            <SidebarPageShell
              activePage="governance"
              onNavigate={handleNavigate}
              onOpenCv={() => setIsCvOpen(true)}
              anchors={[
                { id: "governance", label: "Board Stewardship & Oversight" },
                { id: "policy", label: "Policy Reforms & Mandates" },
                { id: "philosophy", label: "Leadership Philosophy" },
                { id: "publications", label: "Publications & Policy Papers" },
              ]}
            >
              <Governance />
              <PolicyImpact />
              <Philosophy />
              <Publications />
            </SidebarPageShell>
          </div>
        )}

        {/* ================= PAGE 4: CREDENTIALS ================= */}
        {activePage === "credentials" && (
          <div key="credentials-page">
            <PageBanner
              title="Credentials, Education & Certifications"
              subtitle="PhD Candidate in Business Management (Finance) and MBA (Moi University), BSc (Oxford Brookes University), ACCA Certified, Member IIAK, QMS ISO 9001 & IPSAS/PFM specialist."
              bgImage="/assets/aistudio/WhatsApp_Image_2026-12-07_at_7.10.10_PM__3__6ab9c248.jpeg"
              onNavigateHome={() => handleNavigate("home")}
            />
            <SidebarPageShell
              activePage="credentials"
              onNavigate={handleNavigate}
              onOpenCv={() => setIsCvOpen(true)}
              anchors={[
                { id: "credentials", label: "Academic Degrees & Certifications" },
                { id: "published-research", label: "Peer-Reviewed Research" },
                { id: "cv-dossier", label: "Executive Profile & CV PDF" },
              ]}
            >
              <Education />

              <section id="cv-dossier" className="scroll-mt-24 pt-4 border-t border-[#062457]/12 dark:border-white/15">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-4">
                  <div className="space-y-2">
                    <h3 className="font-serif text-2xl font-bold text-[#062457] dark:text-white">
                      Curriculum Vitae &amp; LinkedIn Profile (PDF)
                    </h3>
                    <p className="text-sm md:text-base text-[#062457]/90 dark:text-slate-300 max-w-lg leading-relaxed font-sans">
                      Preview the Curriculum Vitae or download the executive profile PDF detailing leadership at PSRA and Hazina Sacco.
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
                    <button
                      onClick={() => setIsCvOpen(true)}
                      className="bg-[#062457] hover:bg-[#F26D00] dark:bg-[#F26D00] dark:hover:bg-[#D45B00] text-white text-[11px] font-sans font-bold uppercase tracking-wider px-4 py-2 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Preview CV
                    </button>
                    <a
                      href="/assets/aistudio/Profile_a72a8082.pdf"
                      download="Philip_Leakey_Okello_Profile.pdf"
                      className="bg-[#062457]/5 dark:bg-white/10 hover:bg-[#F26D00] hover:text-white text-[#062457] dark:text-white text-[11px] font-sans font-bold uppercase tracking-wider px-4 py-2 transition-colors text-center whitespace-nowrap"
                    >
                      Profile PDF
                    </a>
                  </div>
                </div>
              </section>
            </SidebarPageShell>
          </div>
        )}

        {/* ================= PAGE 5: GALLERY ================= */}
        {activePage === "gallery" && (
          <div key="gallery-page">
            <PageBanner
              title="Executive Gallery & Public Engagements"
              subtitle="Official photography from Harambee House briefings, Ministry of Interior consultations, parliamentary oversight sessions, and stakeholder forums across Kenya."
              bgImage="/assets/aistudio/WhatsApp_Image_2026-12-07_at_7.10.09_PM_09a4578c.jpeg"
              onNavigateHome={() => handleNavigate("home")}
            />
            <SidebarPageShell
              activePage="gallery"
              onNavigate={handleNavigate}
              onOpenCv={() => setIsCvOpen(true)}
              anchors={[
                { id: "media-gallery", label: "Official Photography" },
                { id: "engagements-log", label: "Media & Speaking Forums" },
              ]}
            >
              <MediaGallery />
            </SidebarPageShell>
          </div>
        )}

        {/* ================= PAGE 6: CONTACT ================= */}
        {activePage === "contact" && (
          <div key="contact-page">
            <PageBanner
              title="Connect With Philip Leakey Okello"
              subtitle="Reach out regarding board governance appointments, regulatory leadership, keynote speaking, or strategic advisory collaborations."
              bgImage="/assets/aistudio/WhatsApp_Image_2026-12-07_at_7.10.10_PM__2__e65d2573.jpeg"
              onNavigateHome={() => handleNavigate("home")}
            />
            <SidebarPageShell
              activePage="contact"
              onNavigate={handleNavigate}
              onOpenCv={() => setIsCvOpen(true)}
              anchors={[
                { id: "contact", label: "Direct Channels & Inquiry Form" },
                { id: "outreach-portal", label: "Document Translation" },
              ]}
            >
              <Contact />
              <OutreachPortal />
            </SidebarPageShell>
          </div>
        )}

        {/* ================= PAGE 7: PRIVACY POLICY ================= */}
        {activePage === "privacy-policy" && (
          <div key="privacy-page">
            <PageBanner
              title="Privacy Policy"
              subtitle="Data protection commitments and correspondence privacy standards for the official website of Philip Leakey Okello."
              bgImage="/assets/aistudio/WhatsApp_Image_2026-12-07_at_7.10.10_PM__1__0d48cd21.jpeg"
              onNavigateHome={() => handleNavigate("home")}
            />
            <SidebarPageShell
              activePage="privacy-policy"
              onNavigate={handleNavigate}
              onOpenCv={() => setIsCvOpen(true)}
              anchors={[
                { id: "privacy-overview", label: "Overview & Protection Standards" },
                { id: "privacy-collection", label: "Information Collected" },
                { id: "privacy-security", label: "Cookies & Data Security" },
              ]}
            >
              <LegalPage type="privacy-policy" onNavigate={handleNavigate} />
            </SidebarPageShell>
          </div>
        )}

        {/* ================= PAGE 8: TERMS & CONDITIONS ================= */}
        {activePage === "terms" && (
          <div key="terms-page">
            <PageBanner
              title="Terms & Conditions"
              subtitle="Public website charter, intellectual property accords, and usage terms governing published executive materials."
              bgImage="/assets/aistudio/WhatsApp_Image_2026-12-07_at_7.10.11_PM__1__dae788b5.jpeg"
              onNavigateHome={() => handleNavigate("home")}
            />
            <SidebarPageShell
              activePage="terms"
              onNavigate={handleNavigate}
              onOpenCv={() => setIsCvOpen(true)}
              anchors={[
                { id: "terms-overview", label: "Public Charter Overview" },
                { id: "terms-informational", label: "Informational Scope" },
                { id: "terms-ip", label: "Intellectual Property & Acceptable Use" },
              ]}
            >
              <LegalPage type="terms" onNavigate={handleNavigate} />
            </SidebarPageShell>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-[#041B42] text-white pt-12 pb-10 print:hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-6">
            <div className="space-y-5">
              <button
                onClick={() => handleNavigate("home")}
                className="inline-block cursor-pointer focus:outline-none"
                aria-label="Philip Leakey Okello Home"
              >
                <img
                  src="/assets/aistudio/Philip_Okello_Governance_Brand_Banner_98a68d4e.png"
                  alt="Philip Leakey Okello, ACCA, IIAK"
                  referrerPolicy="no-referrer"
                  className="h-14 md:h-16 w-auto object-contain"
                />
              </button>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-sans text-slate-300">
                <button
                  onClick={() => handleNavigate("privacy-policy")}
                  className={`hover:text-[#FF851B] transition-colors cursor-pointer ${
                    activePage === "privacy-policy" ? "text-[#FF851B] font-semibold" : ""
                  }`}
                >
                  Privacy Policy
                </button>
                <button
                  onClick={() => handleNavigate("terms")}
                  className={`hover:text-[#FF851B] transition-colors cursor-pointer ${
                    activePage === "terms" ? "text-[#FF851B] font-semibold" : ""
                  }`}
                >
                  Terms &amp; Conditions
                </button>
              </div>
            </div>

            <div className="space-y-3.5 lg:text-right shrink-0">
              <h2 className="text-xs font-sans font-bold uppercase tracking-[0.2em] text-[#FF851B]">
                Connect
              </h2>

              <div className="flex items-center lg:justify-end gap-3">
                <a
                  href="https://www.linkedin.com/in/phillip-leakey/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 bg-white/10 hover:bg-[#F26D00] text-white transition-colors inline-flex items-center justify-center"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href="https://www.facebook.com/spartacus.jamach"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 bg-white/10 hover:bg-[#F26D00] text-white transition-colors inline-flex items-center justify-center"
                  aria-label="Facebook"
                  title="Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </a>
              </div>

              <div className="text-xs font-sans text-slate-300 pt-0.5">
                <p className="flex flex-wrap lg:justify-end gap-x-4 gap-y-1">
                  <a href="mailto:info@leakeyokello.com" className="hover:text-[#FF851B] transition-colors">
                    info@leakeyokello.com
                  </a>
                  <a href="tel:+254726140245" className="hover:text-[#FF851B] transition-colors tabular-nums">
                    +254 726 140 245
                  </a>
                </p>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-sans text-slate-400">
            <span>
              © {new Date().getFullYear()} Philip Leakey Okello. All Rights Reserved.
            </span>
            <span>Nairobi County, Kenya</span>
          </div>
        </div>
      </footer>

      {/* CV Modal */}
      <AnimatePresence>
        {isCvOpen && <ExecutiveCv onClose={() => setIsCvOpen(false)} />}
      </AnimatePresence>

      {/* Theme & Scroll Controls */}
      <div className="fixed bottom-4 right-4 z-50 flex items-center gap-1.5 bg-white/80 dark:bg-[#062457]/80 backdrop-blur-md border border-[#062457]/15 dark:border-white/15 px-2 py-1 shadow-sm print:hidden">
        <button
          onClick={() => setIsDarkMode(!isDarkMode)}
          className="w-7 h-7 text-[#062457] dark:text-white hover:text-[#F26D00] dark:hover:text-[#FF851B] transition-colors flex items-center justify-center cursor-pointer"
          aria-label={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
          title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
        >
          {isDarkMode ? (
            <Sun className="w-4 h-4 text-[#FF851B]" />
          ) : (
            <Moon className="w-4 h-4 text-[#062457]" />
          )}
        </button>

        <button
          onClick={scrollToTop}
          className="w-7 h-7 text-[#062457] dark:text-white hover:text-[#F26D00] dark:hover:text-[#FF851B] transition-colors flex items-center justify-center cursor-pointer"
          aria-label="Back to Top"
          title="Back to Top"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
