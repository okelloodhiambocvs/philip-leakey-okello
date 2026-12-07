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
import ExportDocs from "./components/ExportDocs";
import NewsletterBrief from "./components/NewsletterBrief";
import LegalPage from "./components/LegalPages";

type PageId =
  | "home"
  | "biography"
  | "timeline"
  | "governance"
  | "credentials"
  | "contact"
  | "privacy-policy"
  | "terms";

export default function App() {
  const [isCvOpen, setIsCvOpen] = useState(false);
  const [isExportDocsOpen, setIsExportDocsOpen] = useState(false);

  const getPageFromHash = (): PageId => {
    if (typeof window === "undefined") return "home";
    const hash = window.location.hash.replace("#", "").toLowerCase();
    if (hash === "biography" || hash === "about") return "biography";
    if (hash === "timeline") return "timeline";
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

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    document.documentElement.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNavigate = (page: string, anchor?: string) => {
    const targetPage = (
      page === "home" ? "home" :
      page === "biography" ? "biography" :
      page === "timeline" ? "timeline" :
      page === "governance" || page === "policy" || page === "leadership" ? "governance" :
      page === "credentials" ? "credentials" :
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
      title: "Full Career Journey & Public Service",
      desc: "Detailed biography spanning NGO Coordination Board financial leadership, Hazina Sacco board stewardship, and progression to Director General / CEO of PSRA.",
      image: "/assets/aistudio/image_6a7591a6.png",
      cta: "Read Full Biography",
    },
    {
      id: "governance",
      kicker: "Governance & Policy",
      title: "Board Stewardship & Regulatory Reform",
      desc: "Oversight under Private Security Regulations 2024, Audit Committee stewardship, public participation frameworks, and policy publications.",
      image: "/assets/aistudio/image_713c9b56.png",
      cta: "Explore Governance & Policy",
    },
    {
      id: "credentials",
      kicker: "Qualifications",
      title: "Academic Degrees, ACCA, IIAK & CV",
      desc: "PhD Candidate & MBA (Moi University), BSc (Oxford Brookes), ACCA, IIAK, ISO 9001 QMS, IPSAS/PFM specialist, and downloadable Profile PDF.",
      image: "/assets/aistudio/image_a0458a50.png",
      cta: "View Credentials",
    },
    {
      id: "contact",
      kicker: "Official Correspondence",
      title: "Connect & Advisory Inquiries",
      desc: "Reach out directly regarding board appointments, regulatory consultations, keynote forums, or inter-agency collaborations.",
      image: "/assets/aistudio/image_fe8bfee5.png",
      cta: "Contact Directly",
    },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-[#04122b] text-[#2D3748] dark:text-slate-100 transition-colors duration-300 relative flex flex-col justify-between">
      {/* Obama-Inspired Frosted Glass Navigation Bar with About Us Dropdown, Timeline, Contact, and Site Search */}
      <Navigation
        onNextJsDocOpen={() => setIsExportDocsOpen(true)}
        onOpenCv={() => setIsCvOpen(true)}
        isDarkMode={isDarkMode}
        onToggleDarkMode={() => setIsDarkMode(!isDarkMode)}
        activePage={activePage}
        onNavigate={handleNavigate}
      />

      <main id="executive-canvas" className="flex-1">
        {/* ================= PAGE 1: HOME / LANDING PAGE ================= */}
        {activePage === "home" && (
          <div key="home-page">
            <Hero onOpenCv={() => setIsCvOpen(true)} onNavigate={handleNavigate} />

            <SidebarPageShell
              activePage="home"
              onNavigate={handleNavigate}
              onOpenCv={() => setIsCvOpen(true)}
              anchors={[
                { id: "overview", label: "About Me" },
                { id: "foundations", label: "Vision, Mission & Core Values" },
                { id: "timeline", label: "Career Journey & Systemic Impact" },
                { id: "dossiers", label: "Core Leadership & Governance" },
                { id: "executive-newsletter", label: "The Executive Brief" },
              ]}
            >
              <About mode="home" />
              <VisionMissionValues />
              <Timeline showJourneySummary={true} />

              <section id="dossiers" className="scroll-mt-32 pt-4">
                <div className="mb-8">
                  <p className="text-xs font-sans tracking-[0.2em] text-[#F26D00] font-bold uppercase mb-2">
                    EXPLORE MY WORK
                  </p>
                  <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#062457] dark:text-white tracking-tight">
                    Core Leadership &amp; Corporate Governance Pillars
                  </h2>
                  <p className="text-sm md:text-base font-sans text-[#2D3748] dark:text-slate-300 mt-2 leading-relaxed">
                    Select any area below to explore my full executive biography, governance and regulatory policy mandate, academic credentials, or direct contact channels.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
                  {dossierCards.map((card) => (
                    <button
                      key={card.id}
                      onClick={() => handleNavigate(card.id)}
                      className="text-left group flex flex-col justify-between cursor-pointer"
                    >
                      <div>
                        <div className="aspect-[16/9] bg-[#041B42] overflow-hidden mb-5">
                          <img
                            src={card.image}
                            alt={card.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                          />
                        </div>
                        <div>
                          <span className="block text-xs font-sans text-[#F26D00] font-bold uppercase tracking-wider mb-1.5">
                            {card.kicker}
                          </span>
                          <h3 className="font-serif text-2xl font-bold text-[#062457] dark:text-white group-hover:text-[#F26D00] dark:group-hover:text-[#FF851B] transition-colors mb-2">
                            {card.title}
                          </h3>
                          <p className="text-sm font-sans text-[#2D3748] dark:text-slate-300 leading-relaxed">
                            {card.desc}
                          </p>
                        </div>
                      </div>
                      <div className="mt-4 text-xs font-sans font-semibold uppercase tracking-wider text-[#062457] dark:text-[#FF851B] group-hover:text-[#F26D00] transition-colors">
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
              subtitle="Over a decade across public financial administration, cooperative board stewardship, and national security regulation from Nairobi to Director General / CEO of PSRA."
              bgImage="/assets/aistudio/image_6a7591a6.png"
              onNavigateHome={() => handleNavigate("home")}
            />
            <SidebarPageShell
              activePage="biography"
              onNavigate={handleNavigate}
              onOpenCv={() => setIsCvOpen(true)}
              anchors={[
                { id: "overview", label: "Full Executive Biography" },
                { id: "timeline", label: "Career Roles & Milestones" },
                { id: "media-gallery", label: "Public Engagements & Press Gallery" },
              ]}
            >
              <About mode="full-bio" />
              <Timeline showJourneySummary={false} />
              <MediaGallery />
            </SidebarPageShell>
          </div>
        )}

        {/* ================= PAGE 3: TIMELINE ================= */}
        {activePage === "timeline" && (
          <div key="timeline-page">
            <PageBanner
              title="Executive Career Timeline"
              subtitle="A chronological record of public financial administration, cooperative board governance, and national regulatory leadership from 2013 to the present."
              bgImage="/assets/aistudio/image_40d0235d.png"
              onNavigateHome={() => handleNavigate("home")}
            />
            <SidebarPageShell
              activePage="timeline"
              onNavigate={handleNavigate}
              onOpenCv={() => setIsCvOpen(true)}
              anchors={[
                { id: "timeline", label: "Career Journey & Milestones" },
                { id: "systemic-impact", label: "Executive Roles Explorer" },
                { id: "media-gallery", label: "Public Engagements & Press Gallery" },
              ]}
            >
              <Timeline showJourneySummary={true} />
              <MediaGallery />
            </SidebarPageShell>
          </div>
        )}

        {/* ================= PAGE 4: GOVERNANCE & POLICY ================= */}
        {activePage === "governance" && (
          <div key="governance-page">
            <PageBanner
              title="Governance, Board & Policy Impact"
              subtitle="Secretary to the PSRA Board of Management, former Audit & Risk Chair at Hazina Sacco Society Limited, and steward of Kenya's Private Security Regulations 2024."
              bgImage="/assets/aistudio/image_713c9b56.png"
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
                { id: "publications", label: "Policy Publications" },
              ]}
            >
              <Governance showPhotoLead={true} />
              <PolicyImpact />
              <Philosophy />
              <Publications />
            </SidebarPageShell>
          </div>
        )}

        {/* ================= PAGE 5: CREDENTIALS ================= */}
        {activePage === "credentials" && (
          <div key="credentials-page">
            <PageBanner
              title="Credentials, Education & Certifications"
              subtitle="PhD Candidate in Business Management (Finance) and MBA (Moi University), BSc (Oxford Brookes University), ACCA Certified, Member IIAK, QMS ISO 9001 & IPSAS/PFM specialist."
              bgImage="/assets/aistudio/image_a0458a50.png"
              onNavigateHome={() => handleNavigate("home")}
            />
            <SidebarPageShell
              activePage="credentials"
              onNavigate={handleNavigate}
              onOpenCv={() => setIsCvOpen(true)}
              anchors={[
                { id: "credentials", label: "Academic Degrees & Certifications" },
                { id: "cv-dossier", label: "Executive Profile & CV PDF" },
              ]}
            >
              <Education />

              <section id="cv-dossier" className="scroll-mt-32 pt-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                  <div className="space-y-2">
                    <span className="text-xs font-sans text-[#F26D00] uppercase font-bold tracking-widest block">
                      VERIFIED EXECUTIVE PROFILE
                    </span>
                    <h3 className="font-serif text-2xl font-bold text-[#062457] dark:text-white">
                      Curriculum Vitae &amp; LinkedIn Profile (PDF)
                    </h3>
                    <p className="text-sm text-[#2D3748] dark:text-slate-300 max-w-lg leading-relaxed font-sans">
                      Preview my interactive Curriculum Vitae or download my verified executive LinkedIn profile PDF detailing roles at PSRA, Hazina Sacco, and the NGO Coordination Board.
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
                    <button
                      onClick={() => setIsCvOpen(true)}
                      className="bg-[#062457] hover:bg-[#F26D00] dark:bg-[#F26D00] dark:hover:bg-[#D45B00] text-white text-xs font-sans font-bold uppercase tracking-wider px-5 py-3 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Preview CV
                    </button>
                    <a
                      href="/assets/aistudio/Profile_a72a8082.pdf"
                      download="Philip_Leakey_Okello_Profile.pdf"
                      className="bg-[#062457]/5 dark:bg-white/10 hover:bg-[#F26D00] hover:text-white text-[#062457] dark:text-white text-xs font-sans font-bold uppercase tracking-wider px-5 py-3 transition-colors text-center whitespace-nowrap"
                    >
                      Profile PDF
                    </a>
                  </div>
                </div>
              </section>
            </SidebarPageShell>
          </div>
        )}

        {/* ================= PAGE 6: CONTACT ================= */}
        {activePage === "contact" && (
          <div key="contact-page">
            <PageBanner
              title="Connect With Philip Leakey Okello"
              subtitle="Reach out regarding board governance appointments, regulatory leadership, keynote speaking, or strategic advisory collaborations."
              bgImage="/assets/aistudio/image_fe8bfee5.png"
              onNavigateHome={() => handleNavigate("home")}
            />
            <SidebarPageShell
              activePage="contact"
              onNavigate={handleNavigate}
              onOpenCv={() => setIsCvOpen(true)}
              anchors={[
                { id: "contact", label: "Direct Channels & Inquiry Form" },
                { id: "outreach-portal", label: "Diplomatic Broadcast Translator" },
              ]}
            >
              <Contact />
              <OutreachPortal />
            </SidebarPageShell>
          </div>
        )}

        {/* ================= PAGE 7: PRIVACY POLICY (FULL PAGE) ================= */}
        {activePage === "privacy-policy" && (
          <div key="privacy-page">
            <PageBanner
              title="Privacy Policy"
              subtitle="Data protection commitments and correspondence privacy standards for the official website of Philip Leakey Okello."
              bgImage="/assets/aistudio/image_a0458a50.png"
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

        {/* ================= PAGE 8: TERMS & CONDITIONS (FULL PAGE) ================= */}
        {activePage === "terms" && (
          <div key="terms-page">
            <PageBanner
              title="Terms & Conditions"
              subtitle="Public website charter, intellectual property accords, and usage terms governing published executive materials."
              bgImage="/assets/aistudio/image_713c9b56.png"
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

      {/* Clean Obama-Inspired Footer: Logo + Privacy Policy / Terms & Conditions + Icon-Only Connect With Us */}
      <footer className="bg-[#041B42] text-white pt-14 pb-12 print:hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-10 pb-8">
            {/* Left: Official Transparent Brand Banner + Legal Full-Page Links Only */}
            <div className="space-y-6">
              <button
                onClick={() => handleNavigate("home")}
                className="inline-block cursor-pointer focus:outline-none"
                aria-label="Philip Leakey Okello Home"
              >
                <img
                  src="/assets/aistudio/Philip_Okello_Governance_Brand_Banner_98a68d4e.png"
                  alt="Philip Leakey Okello, ACCA, IIAK. Strategic Executive, Governance Expert, Policy Leader. Driving Governance. Enabling Sustainable Growth."
                  referrerPolicy="no-referrer"
                  className="h-16 md:h-20 w-auto object-contain"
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

            {/* Right: Connect With Us (Icons Only for LinkedIn & Facebook) */}
            <div className="space-y-4 lg:text-right shrink-0">
              <h2 className="text-xs font-sans font-bold uppercase tracking-[0.2em] text-[#FF851B]">
                Connect With Us
              </h2>

              <div className="flex items-center lg:justify-end gap-3">
                <a
                  href="https://www.linkedin.com/in/phillip-leakey/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/10 hover:bg-[#F26D00] text-white transition-colors inline-flex items-center justify-center"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href="https://www.facebook.com/spartacus.jamach"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/10 hover:bg-[#F26D00] text-white transition-colors inline-flex items-center justify-center"
                  aria-label="Facebook"
                  title="Facebook"
                >
                  <Facebook className="w-5 h-5" />
                </a>
              </div>

              <div className="text-xs font-sans text-slate-300 pt-1">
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

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-sans text-slate-400">
            <span>
              © {new Date().getFullYear()} Philip Leakey Okello. All Rights Reserved.
            </span>
            <span>Nairobi County, Kenya</span>
          </div>
        </div>
      </footer>

      {/* CV & Export Modals */}
      <AnimatePresence>
        {isCvOpen && <ExecutiveCv onClose={() => setIsCvOpen(false)} />}
      </AnimatePresence>

      <AnimatePresence>
        {isExportDocsOpen && <ExportDocs onClose={() => setIsExportDocsOpen(false)} />}
      </AnimatePresence>

      {/* Bottom-Right Floating Frosted Control Cluster: Icon-Only Theme Toggle + Icon-Only Back-to-Top */}
      <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-white/85 dark:bg-[#041B42]/85 backdrop-blur-xl p-1.5 shadow-xl print:hidden">
        <button
          onClick={() => setIsDarkMode(!isDarkMode)}
          className="w-10 h-10 text-[#062457] dark:text-white hover:text-[#F26D00] dark:hover:text-[#FF851B] transition-colors flex items-center justify-center cursor-pointer"
          aria-label={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
          title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
        >
          {isDarkMode ? (
            <Sun className="w-5 h-5 text-[#FF851B]" />
          ) : (
            <Moon className="w-5 h-5 text-[#062457]" />
          )}
        </button>

        <button
          onClick={scrollToTop}
          className="w-10 h-10 bg-[#062457] dark:bg-[#F26D00] text-white hover:bg-[#F26D00] dark:hover:bg-[#D45B00] transition-colors flex items-center justify-center cursor-pointer"
          aria-label="Back to Top"
          title="Back to Top"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
