/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect, useMemo, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Search } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { siteSearchIndex, careerTimeline, publicationsArchive, SearchIndexItem } from "../data";

interface NavigationProps {
  onNextJsDocOpen: () => void;
  onOpenCv?: () => void;
  isDarkMode?: boolean;
  onToggleDarkMode?: () => void;
  activePage: string;
  onNavigate: (page: string, anchor?: string) => void;
}

export default function Navigation({
  activePage,
  onNavigate,
}: NavigationProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAboutDropdownOpen, setIsAboutDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);
  const { language, t } = useLanguage();

  const aboutDropdownItems = [
    {
      id: "biography",
      label: language === "sw" ? "Wasifu" : language === "fr" ? "Biographie" : "Biography",
    },
    {
      id: "governance",
      label: language === "sw" ? "Utawala & Sera" : language === "fr" ? "Gouvernance & Politique" : "Governance & Policy",
    },
    {
      id: "credentials",
      label: language === "sw" ? "Vyeti & Elimu" : language === "fr" ? "Titres & Diplômes" : "Credentials",
    },
  ];

  const isAboutChildActive = ["biography", "governance", "policy", "leadership", "credentials"].includes(activePage);

  const searchableItems = useMemo<SearchIndexItem[]>(() => {
    const timelineItems: SearchIndexItem[] = careerTimeline.map((role) => ({
      id: role.id,
      title: `${role.role} · ${role.organization}`,
      category: `Timeline · ${role.period}`,
      snippet: role.description,
      page: "timeline",
      anchor: "systemic-impact",
    }));

    const pubItems: SearchIndexItem[] = publicationsArchive.map((pub) => ({
      id: pub.id,
      title: pub.title,
      category: `Publications · ${pub.type}`,
      snippet: pub.summary,
      page: "governance",
      anchor: "publications",
    }));

    return [...siteSearchIndex, ...timelineItems, ...pubItems];
  }, []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return searchableItems
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.snippet.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [searchQuery, searchableItems]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsAboutDropdownOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelectPage = (pageId: string, anchor?: string) => {
    onNavigate(pageId, anchor);
    setIsAboutDropdownOpen(false);
    setIsMobileMenuOpen(false);
    setIsSearchFocused(false);
  };

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (searchResults.length > 0) {
      const top = searchResults[0];
      handleSelectPage(top.page, top.anchor);
      setSearchQuery("");
    }
  };

  return (
    <>
      <header id="main-nav-container" className="sticky top-0 left-0 w-full z-50">
        {/* Frosted Glass Obama-Style Navigation Bar */}
        <div className="bg-white/80 dark:bg-[#04122b]/80 backdrop-blur-xl backdrop-saturate-150 shadow-sm transition-colors duration-300">
          <div className="max-w-7xl mx-auto px-6 md:px-12 py-2 flex items-center justify-between gap-6">
            {/* Zone 1: Brand Logo */}
            <button
              onClick={() => handleSelectPage("home")}
              id="nav-logo-link"
              className="flex items-center shrink-0 cursor-pointer focus:outline-none"
              aria-label="Philip Leakey Okello Home"
            >
              <span className="h-20 md:h-24 overflow-hidden flex items-center justify-center dark:hidden">
                <img
                  src="/assets/aistudio/Philip_Okello_Executive_Brand_Logo_7b09498d.png"
                  alt="Philip Leakey Okello, ACCA, IIAK, Strategic Executive, Governance Expert, Policy Leader. Driving Governance. Enabling Sustainable Growth."
                  referrerPolicy="no-referrer"
                  className="h-[7.25rem] md:h-[8.5rem] w-auto max-w-none object-contain mix-blend-multiply pointer-events-none select-none"
                />
              </span>
              <span className="hidden dark:flex h-16 md:h-20 items-center justify-center">
                <img
                  src="/assets/aistudio/Philip_Okello_Governance_Brand_Banner_98a68d4e.png"
                  alt="Philip Leakey Okello, ACCA, IIAK, Strategic Executive, Governance Expert, Policy Leader. Driving Governance. Enabling Sustainable Growth."
                  referrerPolicy="no-referrer"
                  className="h-14 md:h-[4.75rem] w-auto max-w-none object-contain pointer-events-none select-none"
                />
              </span>
            </button>

            {/* Zone 2: Clean Obama-Inspired Single-Line Links (Home, About Us Dropdown, Timeline, Contact) */}
            <nav id="desktop-navigation" className="hidden lg:flex items-center gap-8">
              <button
                onClick={() => handleSelectPage("home")}
                className={`text-sm font-sans whitespace-nowrap shrink-0 py-5 transition-colors cursor-pointer ${
                  activePage === "home"
                    ? "text-[#F26D00] dark:text-[#FF851B] font-bold"
                    : "text-[#062457] dark:text-slate-200 font-semibold hover:text-[#F26D00]"
                }`}
              >
                {language === "sw" ? "Nyumbani" : language === "fr" ? "Accueil" : "Home"}
              </button>

              {/* About Us Dropdown */}
              <div
                ref={dropdownRef}
                className="relative"
                onMouseEnter={() => setIsAboutDropdownOpen(true)}
                onMouseLeave={() => setIsAboutDropdownOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => setIsAboutDropdownOpen((prev) => !prev)}
                  aria-expanded={isAboutDropdownOpen}
                  aria-haspopup="true"
                  className={`text-sm font-sans whitespace-nowrap shrink-0 py-5 flex items-center gap-1.5 transition-colors cursor-pointer ${
                    isAboutChildActive
                      ? "text-[#F26D00] dark:text-[#FF851B] font-bold"
                      : "text-[#062457] dark:text-slate-200 font-semibold hover:text-[#F26D00]"
                  }`}
                >
                  <span>
                    {language === "sw" ? "Kuhusu Sisi" : language === "fr" ? "À Propos" : "About Us"}
                  </span>
                  <span aria-hidden="true" className="text-[11px] leading-none text-[#F26D00]">
                    ▾
                  </span>
                </button>

                <AnimatePresence>
                  {isAboutDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.15 }}
                      className="absolute top-full left-0 w-60 bg-white/95 dark:bg-[#041B42]/95 backdrop-blur-xl shadow-xl py-2 z-50"
                      role="menu"
                    >
                      {aboutDropdownItems.map((item) => {
                        const isItemActive =
                          item.id === "governance"
                            ? ["governance", "policy", "leadership"].includes(activePage)
                            : activePage === item.id;
                        return (
                          <button
                            key={item.id}
                            role="menuitem"
                            onClick={() => handleSelectPage(item.id)}
                            className={`w-full text-left px-5 py-3 text-sm font-sans transition-colors cursor-pointer block ${
                              isItemActive
                                ? "text-[#F26D00] dark:text-[#FF851B] font-bold bg-[#062457]/5 dark:bg-white/10"
                                : "text-[#062457] dark:text-slate-200 hover:bg-[#062457]/5 dark:hover:bg-white/5 hover:text-[#F26D00]"
                            }`}
                          >
                            {item.label}
                          </button>
                        );
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <button
                onClick={() => handleSelectPage("timeline")}
                className={`text-sm font-sans whitespace-nowrap shrink-0 py-5 transition-colors cursor-pointer ${
                  activePage === "timeline"
                    ? "text-[#F26D00] dark:text-[#FF851B] font-bold"
                    : "text-[#062457] dark:text-slate-200 font-semibold hover:text-[#F26D00]"
                }`}
              >
                {language === "sw" ? "Ratiba" : language === "fr" ? "Chronologie" : "Timeline"}
              </button>

              <button
                onClick={() => handleSelectPage("contact")}
                className={`text-sm font-sans whitespace-nowrap shrink-0 py-5 transition-colors cursor-pointer ${
                  activePage === "contact"
                    ? "text-[#F26D00] dark:text-[#FF851B] font-bold"
                    : "text-[#062457] dark:text-slate-200 font-semibold hover:text-[#F26D00]"
                }`}
              >
                {t("contact")}
              </button>
            </nav>

            {/* Zone 3: Obama-Inspired Functional Site Search */}
            <div ref={searchRef} className="hidden lg:block relative w-64 shrink-0">
              <form onSubmit={handleSearchSubmit} className="flex items-stretch">
                <label htmlFor="site-search-input" className="sr-only">
                  Search website
                </label>
                <input
                  id="site-search-input"
                  type="search"
                  value={searchQuery}
                  onFocus={() => setIsSearchFocused(true)}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setIsSearchFocused(true);
                  }}
                  placeholder="Search..."
                  className="w-full h-10 px-3.5 text-xs font-sans bg-[#F5F7FA] dark:bg-[#062457]/70 text-[#062457] dark:text-white placeholder:text-slate-500 dark:placeholder:text-slate-300 focus:outline-none focus:ring-2 focus:ring-[#F26D00]"
                />
                <button
                  type="submit"
                  aria-label="Search site"
                  className="h-10 px-3.5 bg-[#062457] hover:bg-[#F26D00] dark:bg-[#F26D00] dark:hover:bg-[#D45B00] text-white transition-colors flex items-center justify-center shrink-0 cursor-pointer"
                >
                  <Search className="w-4 h-4" />
                </button>
              </form>

              {/* Live Search Results Popover */}
              <AnimatePresence>
                {isSearchFocused && searchQuery.trim().length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.15 }}
                    className="absolute top-full right-0 mt-2 w-80 bg-white dark:bg-[#041B42] shadow-2xl py-2 z-50 max-h-96 overflow-y-auto"
                  >
                    {searchResults.length > 0 ? (
                      searchResults.map((result) => (
                        <button
                          key={result.id}
                          type="button"
                          onClick={() => {
                            handleSelectPage(result.page, result.anchor);
                            setSearchQuery("");
                          }}
                          className="w-full text-left px-4 py-3 hover:bg-[#F5F7FA] dark:hover:bg-white/10 transition-colors cursor-pointer block"
                        >
                          <span className="block text-[10px] font-sans font-bold uppercase tracking-wider text-[#F26D00]">
                            {result.category}
                          </span>
                          <span className="block font-serif text-sm font-bold text-[#062457] dark:text-white mt-0.5">
                            {result.title}
                          </span>
                          <span className="block text-xs font-sans text-[#4A5568] dark:text-slate-300 line-clamp-2 mt-0.5">
                            {result.snippet}
                          </span>
                        </button>
                      ))
                    ) : (
                      <div className="px-4 py-3 text-xs font-sans text-[#4A5568] dark:text-slate-300">
                        No matching sections found for &ldquo;{searchQuery}&rdquo;.
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Mobile Menu Toggle */}
            <div className="flex lg:hidden items-center">
              <button
                id="mobile-nav-toggle"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 text-[#062457] dark:text-white hover:text-[#F26D00] transition-colors cursor-pointer"
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-white/95 dark:bg-[#04122b]/95 backdrop-blur-xl pt-32 px-8 flex flex-col justify-between pb-12 lg:hidden overflow-y-auto"
          >
            <div className="flex flex-col space-y-4">
              {/* Mobile Search */}
              <form onSubmit={handleSearchSubmit} className="flex items-stretch mb-4">
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search biography, timeline, policy..."
                  className="flex-1 h-11 px-4 text-sm font-sans bg-[#F5F7FA] dark:bg-[#062457]/70 text-[#062457] dark:text-white focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Search site"
                  className="h-11 px-4 bg-[#062457] dark:bg-[#F26D00] text-white flex items-center justify-center cursor-pointer"
                >
                  <Search className="w-4 h-4" />
                </button>
              </form>

              {searchQuery.trim().length > 0 && (
                <div className="bg-[#F5F7FA] dark:bg-[#062457]/50 p-3 space-y-2 mb-2">
                  {searchResults.length > 0 ? (
                    searchResults.map((result) => (
                      <button
                        key={result.id}
                        type="button"
                        onClick={() => {
                          handleSelectPage(result.page, result.anchor);
                          setSearchQuery("");
                        }}
                        className="w-full text-left py-2 block cursor-pointer"
                      >
                        <span className="block text-[10px] font-bold uppercase tracking-wider text-[#F26D00]">
                          {result.category}
                        </span>
                        <span className="block font-serif text-base font-bold text-[#062457] dark:text-white">
                          {result.title}
                        </span>
                      </button>
                    ))
                  ) : (
                    <p className="text-xs text-[#4A5568] dark:text-slate-300">
                      No matching sections found.
                    </p>
                  )}
                </div>
              )}

              <button
                onClick={() => handleSelectPage("home")}
                className={`font-serif text-2xl font-semibold text-left transition-colors py-2 cursor-pointer ${
                  activePage === "home"
                    ? "text-[#F26D00] font-bold"
                    : "text-[#062457] dark:text-white hover:text-[#F26D00]"
                }`}
              >
                Home
              </button>

              <div className="py-2 space-y-2">
                <span className="block text-xs font-sans font-bold uppercase tracking-widest text-[#F26D00]">
                  About Us
                </span>
                <div className="flex flex-col pl-4 space-y-1">
                  {aboutDropdownItems.map((item) => {
                    const isItemActive =
                      item.id === "governance"
                        ? ["governance", "policy", "leadership"].includes(activePage)
                        : activePage === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => handleSelectPage(item.id)}
                        className={`font-serif text-xl font-semibold text-left py-2 transition-colors cursor-pointer ${
                          isItemActive
                            ? "text-[#F26D00] font-bold"
                            : "text-[#062457] dark:text-white hover:text-[#F26D00]"
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                onClick={() => handleSelectPage("timeline")}
                className={`font-serif text-2xl font-semibold text-left transition-colors py-2 cursor-pointer ${
                  activePage === "timeline"
                    ? "text-[#F26D00] font-bold"
                    : "text-[#062457] dark:text-white hover:text-[#F26D00]"
                }`}
              >
                Timeline
              </button>

              <button
                onClick={() => handleSelectPage("contact")}
                className={`font-serif text-2xl font-semibold text-left transition-colors py-2 cursor-pointer ${
                  activePage === "contact"
                    ? "text-[#F26D00] font-bold"
                    : "text-[#062457] dark:text-white hover:text-[#F26D00]"
                }`}
              >
                Contact
              </button>
            </div>

            <div className="flex flex-col gap-4 pt-6 mt-8">
              <a
                href="tel:+254726140245"
                className="text-sm font-medium text-[#062457] dark:text-white hover:text-[#F26D00] transition-colors tabular-nums"
              >
                +254 726 140 245
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
