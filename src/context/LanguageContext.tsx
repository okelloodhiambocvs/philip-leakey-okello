/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type Language = "en" | "sw" | "fr";

interface LanguageContextProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  translateText: (text: string, targetLang?: Language) => Promise<string>;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Navigation / General
    biography: "Biography",
    governance: "Governance & Board",
    policy: "Policy Impact",
    publications: "Thought Leadership",
    credentials: "Credentials",
    contact: "Contact",
    requestConsultation: "Request Consultation",
    directLines: "Direct Contact Lines",
    dossierLabel: "EXECUTIVE DOSSIER & STRATEGIC STATEMENT",
    readTime: "Read Time",
    minRead: "Min Read",
    backToTop: "Back to Top",
    home: "Home",
    dossier: "Dossier",
    coordinates: "Coordinates",
    foundations: "Foundations",
    oversight: "Oversight",
    frameworks: "Frameworks",
    nationalBlueprint: "National Blueprint",
    regulatoryReforms: "REGULATORY REFORMS",

    // Section Titles
    visionMissionTitle: "Vision, Mission & Core Values",
    strategicFoundations: "STRATEGIC FOUNDATIONS",
    leadershipProfile: "LEADERSHIP PROFILE",
    biographyNarrative: "Biography Narratives",
    executiveStats: "EXECUTIVE STATISTICS",
    metricsOfLeadership: "Metrics of Leadership",
    boardPerformance: "BOARD PERFORMANCE & FIDUCIARY STANDARD",
    governanceBoardTitle: "Governance & Board Experience",
    policyRegulatoryTitle: "Policy & Regulatory Innovation",
    academicProfile: "ACADEMIC PROFILE & AFFILIATIONS",
    credentialsTitle: "Credentials & Board Membership",
    mediaEngagement: "MEDIA & SPEAKING ENGAGEMENTS",
    curatedMoments: "Curated Professional Events",
    verifiedHotlines: "VERIFIED HOTLINES & INQUIRIES",
    directHandshakes: "Direct Professional Contact",
    newsletterBrief: "ELEGANT EXECUTIVE BRIEFING",
    subscribeTitle: "Subscribe to Strategic Insights",
    complianceFootnote: "Audit indices align with public records of the Kenya National Treasury",

    // Hero Text
    heroSubtitle: "Strategic Leadership, Governance & Public Financial Oversight.",
    heroTitle: "Philip Leakey Okello",
    heroDesc: "Director General / CEO at the Private Security Regulatory Authority (PSRA) with over a decade of executive experience steering multi-billion-shilling financial oversight, regulatory policy reform, and institutional governance.",
    viewDossier: "Read About Me",
    viewCv: "View Official CV",

    // Descriptions & Content Summaries
    achievementsDesc: "Measured across over a decade of public and board-level leadership: regulating 3,000+ licensed security providers, stewarding KSh 1.2B+ annual PSRA budgets, and guiding governance for KSh 10B+ in cooperative assets.",
    philosophyTitle: "Leadership & Governance Philosophy",
    philosophyBody: "I am passionate about driving strategic initiatives that strengthen governance, improve policy outcomes, and enable sustainable public and private sector growth.",
    newsletterDesc: "Receive quarterly updates, regulatory insights on the Private Security Regulations 2024, and governance briefs from the office of Philip Leakey Okello.",
    emailAddress: "Official Email Address",
    subscribeButton: "Request Subscription",
    subscribing: "Registering...",
    subscribedSuccess: "Thank you. Your request for the executive briefings has been registered.",
  },
  sw: {
    // Navigation / General
    biography: "Wasifu",
    governance: "Utawala & Bodi",
    policy: "Athari za Sera",
    publications: "Machapisho & Habari",
    credentials: "Vyeti & Elimu",
    contact: "Mawasiliano",
    requestConsultation: "Omba Mashauriano",
    directLines: "Nambari za Mawasiliano",
    dossierLabel: "MKURUGENZI MKUU / CEO · PSRA · ACCA, IIAK",
    readTime: "Muda wa Kusoma",
    minRead: "Kusoma kwa Dakika",
    backToTop: "Nenda Juu",
    home: "Mwanzo",
    dossier: "Jalada",
    coordinates: "Kuratibu",
    foundations: "Misingi",
    oversight: "Usimamizi",
    frameworks: "Mifumo",
    nationalBlueprint: "Blueprint ya Kitaifa",
    regulatoryReforms: "MAGEUZI YA UDHIBITI",

    // Section Titles
    visionMissionTitle: "Maono, Dhamira & Maadili ya Msingi",
    strategicFoundations: "MISINGI YA MKAKATI",
    leadershipProfile: "WASIFU WA UONGOZI",
    biographyNarrative: "Simulizi za Wasifu",
    executiveStats: "TAKWIMU ZA UTENDAJI",
    metricsOfLeadership: "Vipimo vya Uongozi",
    boardPerformance: "UTENDAJI WA BODI & VIWANGO VYA UDHAMINI",
    governanceBoardTitle: "Uzoefu wa Utawala & Bodi",
    policyRegulatoryTitle: "Sera & Ubunifu wa Udhibiti",
    academicProfile: "WASIFU WA JUMUIYA NA VYETI",
    credentialsTitle: "Vyeti vya Elimu na Ushiriki wa Bodi",
    mediaEngagement: "VYOMBO VYA HABARI NA HOTUBA",
    curatedMoments: "Matukio Maalum ya Kitaaluma",
    verifiedHotlines: "MAWASILIANO YALIYOTHIBITISHWA & MASWALI",
    directHandshakes: "Mawasiliano ya Moja kwa Moja ya Kitaaluma",
    newsletterBrief: "HABARI MAALUM KWA WAKURUGENZI",
    subscribeTitle: "Jiandikishe kwa Mafunzo ya Kimkakati",
    complianceFootnote: "Takwimu zinalingana na rekodi za PSRA, Hazina Sacco na IPSAS / PFM Act",

    // Hero Text
    heroSubtitle: "Uongozi wa Kimkakati, Utawala Bora na Usimamizi wa Fedha za Umma.",
    heroTitle: "Philip Leakey Okello",
    heroDesc: "Mkurugenzi Mkuu / Afisa Mtendaji Mkuu wa Mamlaka ya Udhibiti wa Usalama wa Kibinafsi (PSRA) mwenye uzoefu wa zaidi ya muongo mmoja katika usimamizi wa fedha, sera na utawala wa taasisi.",
    viewDossier: "Soma Kuhusu Mimi",
    viewCv: "Soma CV Rasmi",

    // Descriptions & Content Summaries
    achievementsDesc: "Uongozi uliopimwa kupitia udhibiti wa watoa huduma 3,000+ waliosajiliwa, usimamizi wa bajeti ya KSh 1.2B+ katika PSRA, na uongozi wa bodi katika mali za KSh 10B+.",
    philosophyTitle: "Falsafa ya Utawala wa Udhibiti",
    philosophyBody: "Nina shauku kubwa ya kuongoza mipango ya kimkakati inayowaimarisha utawala, kuboresha matokeo ya sera, na kuwezesha ukuaji endelevu wa sekta ya umma na ya kibinafsi.",
    newsletterDesc: "Pokea ripoti maalum za kila robo mwaka kuhusu Kanuni za Usalama wa Kibinafsi 2024 na muhtasari wa utawala.",
    emailAddress: "Barua Pepe Rasmi",
    subscribeButton: "Omba Kujiandikisha",
    subscribing: "Kusajili...",
    subscribedSuccess: "Asante. Ombi lako pacha la usajili wa habari maalum limepokelewa.",
  },
  fr: {
    // Navigation / General
    biography: "Biographie",
    governance: "Gouvernance & Conseil",
    policy: "Impact Politique",
    publications: "Publications & Médias",
    credentials: "Titres & Formation",
    contact: "Contact",
    requestConsultation: "Demander Conseil",
    directLines: "Lignes de Contact Direct",
    dossierLabel: "DIRECTEUR GÉNÉRAL / CEO · PSRA · ACCA, IIAK",
    readTime: "Temps de lecture",
    minRead: "Min de lecture",
    backToTop: "Retour en Haut",
    home: "Accueil",
    dossier: "Dossier",
    coordinates: "Coordonnées",
    foundations: "Fondations",
    oversight: "Surveillance",
    frameworks: "Cadres",
    nationalBlueprint: "Schéma National",
    regulatoryReforms: "RÉFORMES RÉGLEMENTAIRES",

    // Section Titles
    visionMissionTitle: "Vision, Mission & Valeurs Fondamentales",
    strategicFoundations: "FONDATIONS STRATÉGIQUES",
    leadershipProfile: "PROFIL DE LEADERSHIP",
    biographyNarrative: "Récits Biographiques",
    executiveStats: "STATISTIQUES EXÉCUTIVES",
    metricsOfLeadership: "Mesures du Leadership",
    boardPerformance: "PERFORMANCE DU CONSEIL & NORMES FIDUCIAIRES",
    governanceBoardTitle: "Gouvernance & Expérience du Conseil",
    policyRegulatoryTitle: "Politique & Innovation Réglementaire",
    academicProfile: "PROFIL ACADÉMIQUE & AFFILIATIONS",
    credentialsTitle: "Certifications et Membre du Conseil",
    mediaEngagement: "PRESSE & CONFÉRENCES",
    curatedMoments: "Événements Professionnels Sélectionnés",
    verifiedHotlines: "LIGNES DIRECTES VERIFIÉES & DEMANDES",
    directHandshakes: "Contact Professionnel Direct",
    newsletterBrief: "BULLETIN EXÉCUTIF ÉLÉGANT",
    subscribeTitle: "Abonnez-vous aux Perspectives Stratégiques",
    complianceFootnote: "Données conformes aux dossiers officiels PSRA, Hazina Sacco et normes IPSAS / PFM",

    // Hero Text
    heroSubtitle: "Leadership Stratégique, Gouvernance et Gestion Financière Publique.",
    heroTitle: "Philip Leakey Okello",
    heroDesc: "Directeur Général de l'Autorité de Régulation de la Sécurité Privée (PSRA), fort de plus d'une décennie d'expérience dans la gestion financière, la réforme politique et la transformation institutionnelle.",
    viewDossier: "À Propos de Moi",
    viewCv: "Consulter le CV Officiel",

    // Descriptions & Content Summaries
    achievementsDesc: "Mesuré sur plus d'une décennie de leadership public et d'administration : plus de 3 000 prestataires agréés régulés, plus de 1,2 Md KSh de budget annuel PSRA et plus de 10 Md KSh d'actifs supervisés.",
    philosophyTitle: "Philosophie de Gouvernance",
    philosophyBody: "Je suis passionné par la conduite d'initiatives stratégiques qui renforcent la gouvernance, améliorent les politiques publiques et favorisent une croissance durable.",
    newsletterDesc: "Recevez des synthèses trimestrielles sur la réglementation de la sécurité privée 2024 et la gouvernance publique.",
    emailAddress: "Adresse E-mail Officielle",
    subscribeButton: "S'abonner au Bulletin",
    subscribing: "Inscription...",
    subscribedSuccess: "Merci. Votre demande d'inscription au bulletin exécutif a bien été enregistrée.",
  }
};

const getInitialCache = (): Record<string, string> => {
  if (typeof window !== "undefined") {
    try {
      const stored = localStorage.getItem("g_translation_cache");
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.warn("Failed to read translation cache", e);
    }
  }
  return {};
};

const translationCache: Record<string, string> = getInitialCache();

const saveCache = () => {
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem("g_translation_cache", JSON.stringify(translationCache));
    } catch (e) {
      console.warn("Failed to save translation cache", e);
    }
  }
};

const requestQueues: Record<string, { text: string; resolve: (val: string) => void; reject: (err: any) => void }[]> = {};
const timers: Record<string, any> = {};

const processQueue = async (target: string) => {
  const queue = requestQueues[target] || [];
  if (queue.length === 0) return;
  
  // Clear the queue for this language to avoid double-processing
  requestQueues[target] = [];
  
  // De-duplicate texts to minimize translation work & conserve quota
  const uniqueTexts = Array.from(new Set(queue.map(q => q.text)));
  
  try {
    const response = await fetch("/api/translate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ texts: uniqueTexts, targetLanguage: target }),
    });
    const data = await response.json();
    
    if (response.ok && data.success && Array.isArray(data.translatedTexts)) {
      const translationMap: Record<string, string> = {};
      uniqueTexts.forEach((text, index) => {
        const translated = data.translatedTexts[index] || text;
        translationMap[text] = translated;
        const cacheKey = `${target}:${text}`;
        translationCache[cacheKey] = translated;
      });
      saveCache();
      
      queue.forEach((req) => {
        req.resolve(translationMap[req.text] || req.text);
      });
    } else {
      const err = new Error(data?.message || "Translation service is currently unavailable.");
      queue.forEach((req) => {
        req.reject(err);
      });
    }
  } catch (error) {
    queue.forEach((req) => {
      req.reject(error);
    });
  }
};

const LanguageContext = createContext<LanguageContextProps | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    if (typeof window !== "undefined") {
      const savedLang = localStorage.getItem("language") as Language;
      if (savedLang === "en" || savedLang === "sw" || savedLang === "fr") {
        return savedLang;
      }
    }
    return "en";
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("language", lang);
  };

  const t = (key: string): string => {
    const langDict = translations[language];
    if (langDict && langDict[key]) {
      return langDict[key];
    }
    // Fallback to English
    return translations.en[key] || key;
  };

  const translateText = async (text: string, targetLang?: Language): Promise<string> => {
    const target = targetLang || language;
    if (target === "en" || !text.trim()) return text;

    const cacheKey = `${target}:${text}`;
    if (translationCache[cacheKey]) {
      return translationCache[cacheKey];
    }

    if (!requestQueues[target]) {
      requestQueues[target] = [];
    }

    return new Promise<string>((resolve, reject) => {
      requestQueues[target].push({ text, resolve, reject });
      
      if (timers[target]) {
        clearTimeout(timers[target]);
      }
      timers[target] = setTimeout(() => {
        delete timers[target];
        processQueue(target);
      }, 50);
    });
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, translateText }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}

interface TranslateProps {
  children: string;
  className?: string;
  as?: string;
}

export function Translate({ children, className, as: Component = "span" }: TranslateProps) {
  const { language, translateText } = useLanguage();
  const [translated, setTranslated] = useState(children);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let active = true;
    if (language === "en" || !children) {
      setTranslated(children);
      return;
    }

    // If cache already has it, use it instantly to avoid flicker & logging loader
    const cacheKey = `${language}:${children}`;
    if (translationCache[cacheKey]) {
      setTranslated(translationCache[cacheKey]);
      setLoading(false);
      return;
    }

    setLoading(true);
    translateText(children, language)
      .then((result) => {
        if (active) {
          setTranslated(result || children);
          setLoading(false);
        }
      })
      .catch(() => {
        if (active) {
          setTranslated(children);
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [children, language, translateText]);

  const Tag = Component as any;

  return (
    <Tag className={`${className} ${loading ? "animate-pulse opacity-70" : "transition-all duration-300"}`}>
      {translated}
    </Tag>
  );
}
