/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface TimelineEvent {
  id: string;
  role: string;
  organization: string;
  period: string;
  description: string;
  keyImpacts: string[];
}

export interface BoardCompetency {
  title: string;
  description: string;
  details: string[];
}

export interface PolicyDimension {
  title: string;
  description: string;
  stat: string;
  statLabel: string;
}

export interface AchievementItem {
  id: string;
  metric: string;
  suffix: string;
  label: string;
  context: string;
}

export interface PublicationItem {
  id: string;
  title: string;
  type: "Journal Article" | "Policy Paper" | "White Paper" | "Analysis" | "Opinion";
  publisher: string;
  date: string;
  authors?: string;
  url?: string;
  summary: string;
  tags: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  event: string;
  year: string;
  category: string;
  imageUrl: string;
}

export const profileIdentity = {
  fullName: "Philip Leakey Okello",
  credentialsLine: "ACCA, IIAK",
  displayNameWithCreds: "Philip Leakey Okello, ACCA, IIAK",
  headline: "Director General / CEO, Private Security Regulatory Authority (PSRA)",
  tagline: "Strategy, Governance & Policy Leader, Public Sector & Finance Expert, ACCA Certified",
  location: "Nairobi County, Kenya",
  linkedinUrl: "https://www.linkedin.com/in/phillip-leakey/",
  facebookUrl: "https://www.facebook.com/spartacus.jamach",
  phone: "+254 726 140 245",
  email: "info@leakeyokello.com",
  profilePdfUrl: "/assets/aistudio/Profile_a72a8082.pdf",
  portraitUrl: "/assets/aistudio/WhatsApp_Image_2026-12-07_at_7.10.11_PM_2b61b34d.jpeg",
  stateBriefingUrl: "/assets/aistudio/WhatsApp_Image_2026-12-07_at_7.10.09_PM__3__ad8f9215.jpeg",
  languages: [
    { name: "English", level: "Full Professional" },
    { name: "Swahili", level: "Professional Working" },
    { name: "Luo (Kenya and Tanzania)", level: "Native or Bilingual" },
  ],
  topSkills: ["Security Governance", "Cost Forecasting", "Report Preparation", "IPSAS & PFM Compliance"],
};

export const biographyNarrative = {
  intro:
    "I am Philip Leakey Okello, a strategic executive leader and governance expert with over a decade of experience steering financial management, policy development, and institutional transformation across regulated public and private sectors. Combining deep expertise in finance, regulatory compliance, and operational leadership, backed by ACCA and IIAK credentials and ongoing doctoral research in Business Management (Finance) at Moi University, I lead national policy reforms, strengthen governance frameworks, and deliver sustainable organizational impact across multi-billion-shilling portfolios.",
  fullBioParagraphs: [
    "Based in Nairobi County, Kenya, my career spans over a decade of public financial management, cooperative board stewardship, and national security regulation. Educated with an honours Bachelor of Science in Accounting and Business Management from Oxford Brookes University (2010 to 2014) and a Master of Business Administration in Accounting from Moi University (2017 to 2023), I am currently pursuing a Doctor of Philosophy in Business Administration and Management (Finance) at Moi University. Alongside executive leadership, I actively contribute to empirical finance scholarship, having co-authored the peer-reviewed journal study 'Liquidity Management Risks and Financial Performance of Tier-1 Savings and Credit Cooperatives (SACCOs) in Kenya' in the Journal of Finance, Accounting and Entrepreneurship (Vol. 3, No. 1, 2026).",
    "From April 2016 to February 2023, I served as a Non-Executive Director and Chair of the Audit and Risk Committee at Hazina Sacco Society Limited, guiding corporate governance, enterprise risk controls, and external audit execution for a leading financial cooperative overseeing significant member assets across 10 core branches. During this board tenure, we delivered structured multi-year cost reductions and earned regulatory benchmark recognition under SASRA.",
    "Since joining the Private Security Regulatory Authority (PSRA) in 2019, I have advanced through four progressive executive mandates: Head of Accounts and Finance (2019 to April 2023), Director of Corporate Services & Head of Accounts and Finance (May 2023 to June 2024), Acting Chief Executive Officer (July 2024 to May 2025), and currently substantive Director General / Chief Executive Officer from May 2025. Today I serve as Accounting Officer and Secretary to the Board of Management, overseeing national regulatory alignment with the Private Security Regulations 2024 across Kenya.",
  ],
  journey: [
    {
      phase: "Board Governance, Audit & Cooperative Resilience (2016 to 2023)",
      title: "Non-Executive Director & Audit Committee Chair, Hazina Sacco Society Ltd",
      description:
        "I served for nearly seven years as a Non-Executive Director and Chair of the Audit and Risk Committee at Hazina Sacco Society Limited, guiding corporate governance, risk management, and internal audit controls across 10 branches while championing SASRA compliance reforms and board succession frameworks.",
    },
    {
      phase: "Institutional Transformation & Executive Mandate (2019 to Present)",
      title: "Head of Finance & Corporate Services to Director General / CEO, PSRA",
      description:
        "Across seven progressive years at the Private Security Regulatory Authority (PSRA), I advanced from Head of Accounts and Finance to Director of Corporate Services, Acting Chief Executive Officer, and substantive Director General / Chief Executive Officer overseeing institutional governance, public finance controls, and national regulatory implementation.",
    },
  ],
  legacyQuote:
    "I am passionate about driving strategic initiatives that strengthen governance, improve policy outcomes, and enable sustainable public and private sector growth.",
};

export const careerTimeline: TimelineEvent[] = [
  {
    id: "role-ceo",
    role: "Director General / Chief Executive Officer",
    organization: "Private Security Regulatory Authority (PSRA)",
    period: "May 2025 to Present",
    description:
      "Serving as Accounting Officer and Secretary to the Board of Management, leading national policies and strategic frameworks aligned with the Private Security Regulations 2024 across Kenya's licensed private security sector.",
    keyImpacts: [
      "Leading the comprehensive development, implementation, and continuous review of national policies aligned with Private Security Regulations 2024.",
      "Directing financial oversight as Accounting Officer, enforcing PFM Act controls and resource accountability across five critical departments.",
      "Overseeing governance processes as Secretary to the Board of Management, facilitating strategic sessions and board engagements.",
      "Guiding personnel and spearheading performance contracting, KPI alignment, and multi-agency collaborations with law enforcement and national security organs.",
    ],
  },
  {
    id: "role-act-ceo",
    role: "Acting Chief Executive Officer",
    organization: "Private Security Regulatory Authority (PSRA)",
    period: "July 2024 to May 2025",
    description:
      "Spearheaded comprehensive transformation of internal systems, modernized regulatory frameworks, and directed statutory budget submissions while expanding nationwide stakeholder participation.",
    keyImpacts: [
      "Oversaw end-to-end preparation of annual budget proposals and statutory submissions in strict compliance with Public Financial Management regulations.",
      "Designed and facilitated large-scale public engagement forums across counties to strengthen policy acceptance, regulatory transparency, and stakeholder trust.",
      "Championed risk-based regulatory audits and monitoring tools that resolved procedural and compliance gaps across operational departments.",
      "Supervised cross-functional teams across ICT, HR, Finance, and Procurement and directed quarterly board reporting aligned with executive oversight protocols.",
    ],
  },
  {
    id: "role-dcs",
    role: "Director Corporate Services & Head of Accounts and Finance",
    organization: "Private Security Regulatory Authority (PSRA)",
    period: "May 2023 to June 2024",
    description:
      "Led integrated operations across Finance, ICT, Procurement, Human Resources, and Communications while helping architect the Private Security Regulations 2024.",
    keyImpacts: [
      "Key member of the Technical Working Group on Private Security Regulations 2024, designing actionable policies that bridged critical legal and operational enforcement gaps.",
      "Directed financial policy reforms and internal audit strengthening that eliminated audit exceptions and ensured full compliance with the PFM Act.",
      "Spearheaded procurement redesign with vendor performance tracking and supervised enterprise ICT adoption to digitize records and enhance cybersecurity compliance.",
      "Introduced robust HR performance management systems, recruitment protocols, and capacity-building frameworks aligned with long-term institutional goals.",
    ],
  },
  {
    id: "role-finance",
    role: "Head of Accounts and Finance",
    organization: "Private Security Regulatory Authority (PSRA)",
    period: "2019 to April 2023",
    description:
      "Designed and implemented PSRA's integrated financial control framework, directing annual budgets, quarterly internal audits, and inter-agency fiscal coordination.",
    keyImpacts: [
      "Directed preparation and management of annual budgets aligned with National Treasury fiscal frameworks and multi-year strategic planning.",
      "Introduced cost management and operational efficiency reforms yielding measurable departmental savings through rigorous expenditure analysis and forecasting.",
      "Maintained strategic partnerships with the National Treasury, law enforcement, and security agencies to strengthen PSRA's financial credibility.",
      "Developed and delivered targeted capacity-building programs on IPSAS and financial compliance across PSRA departments.",
    ],
  },
  {
    id: "role-hazina",
    role: "Non-Executive Director & Audit/Risk Chair",
    organization: "Hazina Sacco Society Limited",
    period: "April 2016 to February 2023",
    description:
      "Oversaw comprehensive governance, risk management, and audit functions for a premier cooperative financial institution across 10 core branches.",
    keyImpacts: [
      "Served as Chair of the Audit and Risk Committee, overseeing internal controls, enterprise risk assessments, and coordination with external auditors.",
      "Guided financial restructuring strategies that achieved sustained cost reductions while maintaining service quality across 10 branches.",
      "Championed SASRA regulatory compliance reforms that positioned Hazina Sacco as a benchmark cooperative for audit outcomes and governance.",
      "Co-developed HR succession planning and digital finance partnerships expanding financial inclusion for civil service members.",
    ],
  },
];

export const boardCompetencies: BoardCompetency[] = [
  {
    title: "Strategic Leadership & Corporate Governance",
    description:
      "As Secretary to the Board of Management at PSRA and former Non-Executive Director and Chair of the Audit & Risk Committee at Hazina Sacco Society Limited, I structure board charters, align executive performance contracting KPIs with national policy objectives, facilitate formal board engagements, guide succession planning compliant with SASRA and state corporation codes, and embed QMS ISO 9001 ethical governance safeguards.",
    details: [],
  },
  {
    title: "Financial Oversight, IPSAS & PFM Compliance",
    description:
      "As an ACCA-certified finance executive and Accounting Officer, I design integrated financial control frameworks anchored in the Public Financial Management (PFM) Act and international IPSAS standards. Through structured quarterly internal audits, expenditure variance controls, digital finance adoption, and multi-year fiscal planning, these frameworks eliminate audit exceptions and safeguard sustainable institutional operations.",
    details: [],
  },
  {
    title: "Enterprise Risk & Regulatory Audit Systems",
    description:
      "As a member of the Institute of Internal Auditors Kenya (IIAK), I champion risk-based monitoring frameworks that proactively resolve procedural vulnerabilities across operational departments, strengthen enterprise ICT and registry cybersecurity compliance, modernize public procurement vendor oversight, and coordinate statutory audits with the National Treasury and oversight committees.",
    details: [],
  },
  {
    title: "Policy Development & Multi-Agency Collaboration",
    description:
      "Experienced in translating national legislation into enforceable operational standards, I worked as a key member of the Technical Working Group on Private Security Regulations 2024 and previously supported the Public Benefit Organization (PBO) Act 2013 taskforce, building durable inter-agency alignment with the Ministry of Interior, the National Treasury, law enforcement agencies, licensed operators, and civil society.",
    details: [],
  },
];

export const policyImpacts: PolicyDimension[] = [
  {
    title: "Private Security Regulations 2024 Implementation",
    description:
      "As a key member of the Technical Working Group and now Director General / CEO at PSRA, I spearhead national policy development, regulatory alignment, and consistent operational compliance across Kenya's licensed private security sector.",
    stat: "",
    statLabel: "",
  },
  {
    title: "Public Participation & Stakeholder Consensus",
    description:
      "Designed and facilitated broad regional public engagement forums across counties, elevating transparency, policy acceptance, and collaborative compliance with national regulatory directives.",
    stat: "",
    statLabel: "",
  },
  {
    title: "Risk-Based Audits & Compliance Remediation",
    description:
      "Championed structured regulatory audits and risk-based monitoring tools across operational departments, closing procedural vulnerabilities and reinforcing accountability under the Public Financial Management Act.",
    stat: "",
    statLabel: "",
  },
  {
    title: "PFM Act Budgeting & Cooperative Cost Reform",
    description:
      "Guided institutional fiscal discipline, strategic resource allocation, and multi-year financial restructuring across national regulatory operations and cooperative financial governance, strengthening long-term institutional resilience.",
    stat: "",
    statLabel: "",
  },
];

export const keyAchievements: AchievementItem[] = [];

export const publicationsArchive: PublicationItem[] = [
  {
    id: "pub-jfae-156",
    title: "Liquidity Management Risks and Financial Performance of Tier-1 Savings and Credit Cooperatives (SACCOs) in Kenya",
    type: "Journal Article",
    publisher: "Journal of Finance, Accounting and Entrepreneurship (JFAE), Vol. 3, No. 1, pp. 27–41",
    date: "2026",
    authors: "Philip Leakey Okello & Peter Mwai Kinuthia",
    url: "https://jurnal.glowscien.com/index.php/JFAE/article/view/156",
    summary:
      "Co-authored peer-reviewed study evaluating how liquidity risk structures and financial indicators influence the long-term financial performance and stability of Tier-1 deposit-taking SACCOs in Kenya.",
    tags: ["Finance", "Journal Article", "Corporate Governance", "Risk Management"],
  },
  {
    id: "pub-1",
    title: "Operationalizing Private Security Regulations 2024: Compliance, Standards & National Synergy",
    type: "Policy Paper",
    publisher: "PSRA Regulatory Policy Series",
    date: "2025",
    summary:
      "An executive policy brief examining how structured regulatory frameworks, continuous inspection audits, and multi-agency coordination align licensed private security providers with national safety objectives.",
    tags: ["Regulation", "National Security", "Policy Design"],
  },
  {
    id: "pub-2",
    title: "IPSAS & Public Financial Management (PFM) Act Compliance in Regulatory Authorities",
    type: "White Paper",
    publisher: "ACCA & Public Sector Finance Forum",
    date: "2024",
    summary:
      "A practical governance guide for Accounting Officers and Audit Committees detailing internal control systems, multi-year fiscal planning, risk-based audits, and expenditure optimization across public budgets.",
    tags: ["Finance", "Auditing", "State Corporations", "PFM Act"],
  },
  {
    id: "pub-3",
    title: "Cooperative Governance & Risk Restructuring: Lessons from Sacco Portfolios",
    type: "Analysis",
    publisher: "Journal of Corporate Governance & Finance Studies",
    date: "2023",
    summary:
      "Grounded in nearly seven years of board audit leadership, this study explores how Audit & Risk Committees can deliver structural cost efficiencies while strengthening SASRA regulatory adherence and digital financial inclusion.",
    tags: ["Finance", "Corporate Governance", "Risk Management"],
  },
];

export const educatorMemberships = {
  education: [
    {
      degree: "Doctor of Philosophy (PhD), Business Administration and Management (Finance)",
      institution:
        "Moi University, advancing doctoral research in corporate governance, public sector financial architecture, and strategic institutional performance.",
      period: "Pursuing (In Progress)",
    },
    {
      degree: "Master of Business Administration (MBA), Accounting",
      institution:
        "Moi University, graduate study in strategic accounting, financial control systems, and organizational accountability.",
      period: "2017 to 2023",
    },
    {
      degree: "Bachelor of Science (BSc), Accounting and Business/Management",
      institution:
        "Oxford Brookes University, honours foundation in financial management, auditing principles, and corporate strategy.",
      period: "2010 to 2014",
    },
  ],
  memberships: [
    {
      title: "ACCA Certified Accountant (Association of Chartered Certified Accountants)",
      organization:
        "Global chartered accounting credential underpinning multi-billion-shilling financial oversight, IPSAS reporting, and PFM compliance.",
      idNumber: "ACCA Certified, Financial & Strategic Leadership",
    },
    {
      title: "Member, Institute of Internal Auditors Kenya (IIAK)",
      organization:
        "Professional internal audit and enterprise risk body guiding risk-based audit committees and institutional internal controls.",
    },
    {
      title: "Public Sector Advanced Leadership & PFM Act Specialist",
      organization:
        "Certified in Public Sector Advanced Leadership Programme as well as IPSAS and Requirements of the Public Financial Management (PFM) Act.",
    },
    {
      title: "ISO 9001 QMS Internal Auditor & ICDL I & II Certified",
      organization:
        "Trained in Quality Management System (QMS) ISO 9001:2008 Internal Auditing and International Computer Driving License (ICDL) I & II.",
    },
  ],
  peerReviewedResearch: {
    title: "Liquidity Management Risks and Financial Performance of Tier-1 Savings and Credit Cooperatives (SACCOs) in Kenya",
    authors: "Philip Leakey Okello & Peter Mwai Kinuthia (Moi University)",
    journal: "Journal of Finance, Accounting and Entrepreneurship (JFAE), Vol. 3, No. 1 (2026), pp. 27–41",
    summary:
      "Peer-reviewed empirical panel-data study examining how liquidity risk structures and financial ratios influence the financial performance, resilience, and sustainability of Tier-1 deposit-taking SACCOs in Kenya.",
    url: "https://jurnal.glowscien.com/index.php/JFAE/article/view/156",
  },
};

export const mediaSpeakingEvents = [
  {
    id: "event-1",
    title: "Inter-Agency State Security & Private Regulation Press Briefing",
    event: "Harambee House / Office of the President State Delegation",
    location: "Harambee House, Nairobi",
    date: "2025",
  },
  {
    id: "event-2",
    title: "Five-County Public Engagement Forums on Private Security Regulations 2024",
    event: "PSRA National Stakeholder & Community Outreach Series",
    location: "Five Counties Across Kenya",
    date: "2024 to 2025",
  },
  {
    id: "event-3",
    title: "Inter-Governmental & Regulatory Policy Deliberations",
    event: "Ministry of Interior & State Corporations Consultative Assembly",
    location: "Nairobi County, Kenya",
    date: "2024",
  },
];

export const professionalGallery: GalleryItem[] = [
  {
    id: "gal-new-1",
    title: "Bilateral Consultation with PS Raymond Omollo",
    event: "Ministry of Interior & National Administration",
    year: "2026",
    category: "Official",
    imageUrl: "/assets/aistudio/WhatsApp_Image_2026-12-07_at_7.10.09_PM__1__e2f6dd3e.jpeg",
  },
  {
    id: "gal-new-2",
    title: "Presidential State Security & National Forum",
    event: "National Address with H.E. President William Ruto & PS Raymond Omollo",
    year: "2026",
    category: "Official",
    imageUrl: "/assets/aistudio/WhatsApp_Image_2026-12-07_at_7.10.09_PM__3__ad8f9215.jpeg",
  },
  {
    id: "gal-new-3",
    title: "Executive Handshake with PS Raymond Omollo",
    event: "Ministry of Interior & PSRA Leadership Engagement",
    year: "2026",
    category: "Official",
    imageUrl: "/assets/aistudio/WhatsApp_Image_2026-12-07_at_7.10.10_PM__2__e65d2573.jpeg",
  },
  {
    id: "gal-new-4",
    title: "Parliamentary & Senate Oversight Committee Session",
    event: "Legislative & Regulatory Review, Parliament Chambers",
    year: "2026",
    category: "Boardroom",
    imageUrl: "/assets/aistudio/WhatsApp_Image_2026-12-07_at_7.10.10_PM__3__6ab9c248.jpeg",
  },
  {
    id: "gal-new-5",
    title: "Addressing the Regulatory Committee at Lectern",
    event: "PSRA Statutory Policy & Oversight Briefing",
    year: "2026",
    category: "Speaking",
    imageUrl: "/assets/aistudio/WhatsApp_Image_2026-12-07_at_7.10.11_PM__1__dae788b5.jpeg",
  },
  {
    id: "gal-new-6",
    title: "Boardroom Deliberations & Governance Review",
    event: "Executive Committee Session, Nairobi",
    year: "2026",
    category: "Boardroom",
    imageUrl: "/assets/aistudio/WhatsApp_Image_2026-12-07_at_7.10.10_PM__1__0d48cd21.jpeg",
  },
  {
    id: "gal-new-7",
    title: "Ministry Delegation Corridor Walkthrough",
    event: "Joint Inter-Agency Briefing with PS Raymond Omollo",
    year: "2026",
    category: "Official",
    imageUrl: "/assets/aistudio/WhatsApp_Image_2026-12-07_at_7.10.10_PM_bfae88da.jpeg",
  },
  {
    id: "gal-new-8",
    title: "Consultative Roundtable Remarks on Private Security Reform",
    event: "National Stakeholder Dialogue",
    year: "2026",
    category: "Speaking",
    imageUrl: "/assets/aistudio/WhatsApp_Image_2026-12-07_at_7.10.09_PM_09a4578c.jpeg",
  },
  {
    id: "gal-new-9",
    title: "MINA Inter-Agency Regulatory Press Briefing",
    event: "Ministry of Interior & National Administration (MINA)",
    year: "2026",
    category: "Speaking",
    imageUrl: "/assets/aistudio/WhatsApp_Image_2026-12-07_at_7.10.09_PM__2__0dacd77d.jpeg",
  },
  {
    id: "gal-new-10",
    title: "Public Participation & Stakeholder Forum Portrait",
    event: "Community & Sector Leadership Engagement",
    year: "2026",
    category: "Official",
    imageUrl: "/assets/aistudio/WhatsApp_Image_2026-12-07_at_7.10.11_PM_2b61b34d.jpeg",
  },
  {
    id: "gal-1",
    title: "Harambee House State Security & Multi-Agency Press Briefing",
    event: "Office of the President, Ministry of Interior Delegation",
    year: "2025",
    category: "Official",
    imageUrl: "/assets/aistudio/image_40d0235d.png",
  },
  {
    id: "gal-2",
    title: "Bilateral Consultative Meeting with PS Raymond Omollo",
    event: "Ministry of Interior & National Administration",
    year: "2025",
    category: "Official",
    imageUrl: "/assets/aistudio/image_08781dcd.png",
  },
  {
    id: "gal-3",
    title: "Addressing the Executive Committee & Oversight Session",
    event: "PSRA Board & Policy Deliberations",
    year: "2025",
    category: "Boardroom",
    imageUrl: "/assets/aistudio/image_713c9b56.png",
  },
  {
    id: "gal-4",
    title: "Keynote Remarks at Public & Stakeholder Engagement Forum",
    event: "County Public Participation Baraza",
    year: "2024",
    category: "Speaking",
    imageUrl: "/assets/aistudio/image_30ce7c18.png",
  },
  {
    id: "gal-5",
    title: "Executive Chambers Registry Signing with Principal Secretary",
    event: "PSRA Headquarters, Nairobi",
    year: "2025",
    category: "Official",
    imageUrl: "/assets/aistudio/image_a1d90ad6.png",
  },
  {
    id: "gal-6",
    title: "Inter-Agency Regulatory Symposium & Policy Review",
    event: "State Corporations & Regulatory Conference",
    year: "2024",
    category: "Boardroom",
    imageUrl: "/assets/aistudio/image_a0458a50.png",
  },
  {
    id: "gal-7",
    title: "PSRA & Ministry Leadership Delegation Portrait",
    event: "Private Security Regulatory Authority",
    year: "2025",
    category: "Official",
    imageUrl: "/assets/aistudio/image_6a7591a6.png",
  },
  {
    id: "gal-8",
    title: "Joint Security Forces & Correctional Leadership Inspection",
    event: "National Security Coordination Forum",
    year: "2025",
    category: "Official",
    imageUrl: "/assets/aistudio/image_7e58913e.png",
  },
  {
    id: "gal-9",
    title: "Executive Chambers Working Session Portrait",
    event: "Private Security Regulatory Authority Headquarters",
    year: "2025",
    category: "Boardroom",
    imageUrl: "/assets/aistudio/image_47168d8a.png",
  },
  {
    id: "gal-10",
    title: "Regional Community Outreach & Joint Leadership Forum",
    event: "Public Participation & Stakeholder Baraza",
    year: "2025",
    category: "Speaking",
    imageUrl: "/assets/aistudio/image_8bd35e29.png",
  },
  {
    id: "gal-11",
    title: "Official Facility Inspection with Principal Secretary",
    event: "Ministry of Interior & PSRA Oversight Visit",
    year: "2025",
    category: "Official",
    imageUrl: "/assets/aistudio/image_fe8bfee5.png",
  },
];

export interface SearchIndexItem {
  id: string;
  title: string;
  category: string;
  snippet: string;
  page: string;
  anchor?: string;
}

export const siteSearchIndex: SearchIndexItem[] = [
  {
    id: "search-about",
    title: "About Philip Leakey Okello",
    category: "Home · About Us",
    snippet: "Strategic executive leader and governance expert serving as Director General / CEO of PSRA with ACCA and IIAK credentials.",
    page: "home",
    anchor: "overview",
  },
  {
    id: "search-foundations",
    title: "Vision, Mission & Core Values",
    category: "Home · Foundations",
    snippet: "Driving Governance. Enabling Sustainable Growth across public financial management and institutional accountability.",
    page: "home",
    anchor: "foundations",
  },
  {
    id: "search-biography",
    title: "Full Executive Biography",
    category: "About Us · Biography",
    snippet: "Career journey from Oxford Brookes University and Moi University to Hazina Sacco board leadership and PSRA Director General / CEO.",
    page: "biography",
    anchor: "overview",
  },
  {
    id: "search-timeline",
    title: "Executive Career Timeline & Milestones",
    category: "About Us · Biography",
    snippet: "Chronological mandates across PSRA (2019 to Present) and Hazina Sacco Non-Executive Director (2016 to 2023).",
    page: "biography",
    anchor: "timeline",
  },
  {
    id: "search-gallery",
    title: "Public Engagements & Official Gallery",
    category: "About Us · Gallery",
    snippet: "Official photographs from Harambee House briefings, Ministry of Interior bilateral meetings, county forums, and board deliberations.",
    page: "gallery",
    anchor: "media-gallery",
  },
  {
    id: "search-governance",
    title: "Governance, Board Stewardship & Policy Impact",
    category: "About Us · Governance & Policy",
    snippet: "Secretary to the PSRA Board, Audit & Risk Committee leadership, Private Security Regulations 2024, PFM Act, and IPSAS compliance.",
    page: "governance",
    anchor: "governance",
  },
  {
    id: "search-policy",
    title: "National Policy & Regulatory Reforms",
    category: "About Us · Governance & Policy",
    snippet: "Private Security Regulations 2024 implementation, public participation consensus, risk-based audits, and cooperative cost reform.",
    page: "governance",
    anchor: "policy",
  },
  {
    id: "search-publications",
    title: "Policy Publications & Thought Leadership",
    category: "About Us · Governance & Policy",
    snippet: "Policy briefs and analysis on Private Security Regulations 2024, IPSAS & PFM Act compliance, and cooperative risk governance.",
    page: "governance",
    anchor: "publications",
  },
  {
    id: "search-credentials",
    title: "Academic Credentials, ACCA, IIAK & Published Research",
    category: "About Us · Credentials",
    snippet: "PhD Business Management (Finance) & MBA (Moi University), BSc (Oxford Brookes), ACCA, IIAK, QMS ISO 9001, and peer-reviewed JFAE journal publication on Tier-1 SACCO liquidity risk.",
    page: "credentials",
    anchor: "credentials",
  },
  {
    id: "search-jfae-journal",
    title: "Liquidity Management Risks and Financial Performance of Tier-1 SACCOs in Kenya (JFAE, 2026)",
    category: "Credentials · Peer-Reviewed Journal",
    snippet: "Co-authored by Philip Leakey Okello and Peter Mwai Kinuthia in the Journal of Finance, Accounting and Entrepreneurship (Vol. 3, No. 1, 2026).",
    page: "credentials",
    anchor: "published-research",
  },
  {
    id: "search-contact",
    title: "Contact & Official Inquiries",
    category: "Contact",
    snippet: "Direct executive correspondence channels, Nairobi office coordinates, LinkedIn, Facebook, and diplomatic inquiry form.",
    page: "contact",
    anchor: "contact",
  },
  {
    id: "search-privacy",
    title: "Privacy Policy",
    category: "Legal",
    snippet: "Statutory data protection, correspondence privacy, and security standards in alignment with the Kenya Data Protection Act.",
    page: "privacy-policy",
  },
  {
    id: "search-terms",
    title: "Terms & Conditions",
    category: "Legal",
    snippet: "Public charter terms, intellectual property accords, and acceptable use governing official executive materials.",
    page: "terms",
  },
];

