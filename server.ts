/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import "dotenv/config";
import express from "express";
import { GoogleGenAI, Type } from "@google/genai";
import path from "path";
import { createServer as createViteServer } from "vite";
import PDFDocument from "pdfkit";

// Explicitly retrieve raw biography, achievements, and timeline to avoid ES module client-only imports
const biographyIntro = "I am Philip Leakey Okello, a strategic executive leader and governance expert with over a decade of experience steering financial management, policy development, and institutional transformation across regulated public and private sectors. Combining ACCA and IIAK professional credentials with ongoing PhD research in Business Management (Finance) at Moi University, I drive policy reforms, strengthen governance frameworks, and oversee multi-billion-shilling operations with institutional accountability.";

const biographyJourney = [
  {
    phase: "Financial Oversight & Resource Optimization (2013 - 2018)",
    title: "NGO Coordination Board: Assistant Accountant to Accountant",
    description: "Managed annual budgeting processes exceeding KSh 500 million under IPSAS and government reporting cycles. Engineered automated financial systems cutting month-end closing timelines by 10 business days, accelerated supplier payments by 12 business days, supported donor negotiations, and served on the taskforce implementing the Public Benefit Organization Act 2013."
  },
  {
    phase: "Board Governance & Cooperative Resilience (2016 - 2023)",
    title: "Non-Executive Director & Audit/Risk Chair, Hazina Sacco Society Ltd",
    description: "Oversaw governance, risk management, and audit functions for a financial institution managing over KSh 10 billion in assets across 10 core branches. Served as Chair of the Audit and Risk Committee, guided financial restructuring delivering KSh 50 million in two-year cost savings, and championed SASRA compliance reforms."
  },
  {
    phase: "Institutional Transformation & Executive Authority (2019 - Present)",
    title: "Head of Finance & Corporate Services to Director General / CEO, PSRA",
    description: "Advanced across four executive mandates over seven years at the Private Security Regulatory Authority (PSRA)—from Head of Accounts and Finance (KSh 800M+ budgets), to Director of Corporate Services (150+ staff & Technical Working Group on Private Security Regulations 2024), to Acting CEO (KSh 1B+ budget, five-county forums, 40+ audit gaps closed), to substantive CEO overseeing 3,000+ licensed providers and KSh 1.2B+ annual budgets."
  }
];

const legacyQuote = "I am passionate about driving strategic initiatives that strengthen governance, improve policy outcomes, and enable sustainable public and private sector growth.";

const achievements = [
  { metric: "3,000+", label: "Licensed Providers", context: "Private security service providers regulated nationwide under the Private Security Regulations 2024." },
  { metric: "KSh 1.2B+", label: "PSRA Budget Oversight", context: "Annual operational budget managed as Accounting Officer with full IPSAS and PFM Act compliance." },
  { metric: "KSh 10B+", label: "Sacco Assets Overseen", context: "Board governance & Audit Committee Chairmanship delivering KSh 50M in savings at Hazina Sacco." },
  { metric: "150+", label: "Personnel Led", context: "Cross-functional leadership across Finance, ICT, Procurement, HR, Compliance, and Communications." }
];

const timeline = [
  {
    role: "Director General / Chief Executive Officer",
    organization: "Private Security Regulatory Authority (PSRA)",
    period: "May 2025 - Present",
    description: "Serving as Accounting Officer and Secretary to the Board of Management, leading national policies aligned with the Private Security Regulations 2024 across over 3,000 licensed providers.",
    keyImpacts: [
      "Leading development, implementation, and review of national policies under Private Security Regulations 2024 across 3,000+ licensed service providers.",
      "Managing an annual operational budget exceeding KSh 1.2 billion across five functional departments under strict PFM Act controls.",
      "Facilitating strategic Board sessions and governance documentation for over 20 formal annual board engagements as Board Secretary.",
      "Mentoring over 100 personnel and aligning institutional KPIs through performance contracting and multi-agency partnerships."
    ]
  },
  {
    role: "Acting Chief Executive Officer",
    organization: "Private Security Regulatory Authority (PSRA)",
    period: "July 2024 - May 2025",
    description: "Spearheaded internal system modernization, annual statutory budgets exceeding KSh 1 billion, five-county public engagement forums, and risk-based regulatory audits.",
    keyImpacts: [
      "Oversaw end-to-end preparation of annual budget proposals and statutory submissions exceeding KSh 1 billion.",
      "Designed and facilitated large-scale public engagement forums across five counties to strengthen policy acceptance.",
      "Led risk-based regulatory audits closing over 40 procedural and compliance gaps across operational departments."
    ]
  },
  {
    role: "Director Corporate Services & Head of Accounts and Finance",
    organization: "Private Security Regulatory Authority (PSRA)",
    period: "May 2023 - June 2024",
    description: "Led integrated operations across Finance, ICT, Procurement, HR, and Communications for 150+ staff while serving on the Technical Working Group on Private Security Regulations 2024.",
    keyImpacts: [
      "Key member of the Technical Working Group on Private Security Regulations 2024, bridging legal and operational gaps.",
      "Directed financial policy reforms and audit strengthening eliminating significant audit exceptions under the PFM Act.",
      "Redesigned procurement vendor tracking and supervised enterprise ICT adoption to digitize processes and strengthen cybersecurity."
    ]
  },
  {
    role: "Head of Accounts and Finance",
    organization: "Private Security Regulatory Authority (PSRA)",
    period: "2019 - April 2023",
    description: "Designed PSRA's integrated financial control framework, directing annual budgets exceeding KSh 800 million and structured quarterly audits.",
    keyImpacts: [
      "Directed annual budget management exceeding KSh 800 million aligned with National Treasury multi-year fiscal plans.",
      "Delivered targeted IPSAS and financial compliance training elevating departmental standards across PSRA.",
      "Strengthened inter-agency partnerships with the National Treasury, law enforcement, and security agencies."
    ]
  },
  {
    role: "Non-Executive Director & Audit/Risk Chair",
    organization: "Hazina Sacco Society Limited",
    period: "April 2016 - February 2023",
    description: "Oversaw governance, risk management, and audit controls for a cooperative managing over KSh 10 billion in assets across 10 core branches.",
    keyImpacts: [
      "Served as Chair of the Audit and Risk Committee overseeing internal controls and external audit execution.",
      "Guided financial restructuring strategies delivering KSh 50 million in cost reductions over two years across 10 branches.",
      "Championed SASRA compliance reforms and co-developed HR succession planning and digital finance partnerships."
    ]
  },
  {
    role: "Accountant & Assistant Accountant",
    organization: "Non-Governmental Organization (NGO) Coordination Board",
    period: "March 2013 - August 2018",
    description: "Managed annual budgets exceeding KSh 500 million under IPSAS, automated financial systems, and participated in implementing the PBO Act 2013.",
    keyImpacts: [
      "Implemented automated financial systems cutting month-end close by 10 business days and supplier payment timelines by 12 business days.",
      "Served on the multi-stakeholder taskforce implementing the Public Benefit Organization Act 2013.",
      "Coordinated financial system data migration and supported senior leadership in donor funding negotiations."
    ]
  }
];

// In-memory newsletter subscribers list for brief retention (can be expanded later)
const newsletterSubscribers = new Set<string>();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Newsletter subscription brief endpoint
  app.post("/api/newsletter-subscribe", (req, res) => {
    const { email } = req.body;
    if (!email || typeof email !== "string" || !email.includes("@")) {
      return res.status(400).json({ success: false, message: "A valid email address is required." });
    }
    const cleanEmail = email.trim().toLowerCase();
    
    // Add to our persistent database / set
    newsletterSubscribers.add(cleanEmail);
    console.log(`[NEWSLETTER] New executive subscriber registered: ${cleanEmail}`);
    
    return res.status(200).json({ 
      success: true, 
      message: "Successfully registered to the Office executive briefs." 
    });
  });

  // Lazy-initialization helper for Gemini client to prevent crashes if key is initially absent
  let aiClient: GoogleGenAI | null = null;
  function getGeminiClient(): GoogleGenAI | null {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return null;
    }
    if (!aiClient) {
      aiClient = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });
    }
    return aiClient;
  }

  // Translation Service Proxy powered by Google Cloud Translation API & Gemini for Global Strategic Outreach
  app.post("/api/translate", async (req, res) => {
    const { text, texts, targetLanguage } = req.body;
    
    const target = targetLanguage || "en";
    if (target !== "en" && target !== "sw" && target !== "fr") {
      return res.status(400).json({ success: false, message: "Unsupported target language." });
    }

    const langMapping: Record<string, string> = {
      en: "English",
      sw: "Swahili (Kiswahili)",
      fr: "French (Français)"
    };
    const targetLangName = langMapping[target];

    const googleApiKey = process.env.GOOGLE_TRANSLATION_API_KEY;

    // Case 1: Batch translation request
    if (Array.isArray(texts)) {
      if (texts.length === 0) {
        return res.status(200).json({ success: true, translatedTexts: [] });
      }

      // Try Google Cloud Translation API first if the user configured a key
      if (googleApiKey) {
        try {
          const url = `https://translation.googleapis.com/language/translate/v2?key=${encodeURIComponent(googleApiKey)}`;
          const response = await fetch(url, {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              q: texts,
              target: target,
              format: "html"
            })
          });

          if (response.ok) {
            const data = await response.json();
            if (data && data.data && Array.isArray(data.data.translations)) {
              const finalTranslations = data.data.translations.map((t: any) => t.translatedText);
              return res.status(200).json({ success: true, translatedTexts: finalTranslations });
            }
          } else {
            const errText = await response.text();
            console.warn("[WARN] Google Cloud Translation API failed, falling back to Gemini:", response.status, errText);
          }
        } catch (err: any) {
          console.warn("[WARN] Google Cloud Translation API error, falling back to Gemini:", err.message);
        }
      }

      // Fallback: Gemini Batch Translation
      const ai = getGeminiClient();
      if (!ai) {
        return res.status(503).json({
          success: false,
          message: "Translation service is not configured. Please add GEMINI_API_KEY in Settings > Secrets."
        });
      }

      try {
        const prompt = `You are an expert diplomatic translator specialized in global governance, policy framework, public sector administration, and East African parastatals.
Translate the following array of texts accurately, professionally, and eloquently into ${targetLangName} (ISO code: ${target}).
Maintain the exact professional tone (academic, authoritative, and elegant) of the original texts.
If there are HTML, React JSX tags, or markdown formatting tags in any text, keep them completely unchanged and preserve them perfectly.
Return a JSON array of strings of the exact same length where each element is the translation of the corresponding original text. Keep the translations in the exact same array index order.

Original Texts to Translate (as a JSON array of strings):
${JSON.stringify(texts)}`;

        const response = await ai.models.generateContent({
          model: "gemini-4-hydrogen",
          contents: prompt,
          config: {
            responseMimeType: "application/json",
            responseSchema: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          }
        });

        const translatedText = response.text || "[]";
        let translatedTexts: string[] = [];
        try {
          translatedTexts = JSON.parse(translatedText.trim());
        } catch (parseErr) {
          console.error("Failed to parse batch JSON response from Gemini:", parseErr);
          return res.status(502).json({
            success: false,
            message: "Translation service returned an invalid response format."
          });
        }

        // Fill length mismatch with original values
        const finalTranslations = texts.map((original, index) => {
          return translatedTexts[index] !== undefined ? translatedTexts[index] : original;
        });

        return res.status(200).json({ success: true, translatedTexts: finalTranslations });
      } catch (error: any) {
        console.error("[ERROR] Batch translation service failed:", error.message);
        return res.status(502).json({
          success: false,
          message: error.message || "Failed to contact translation service."
        });
      }
    }

    // Case 2: Single translation request
    if (!text || typeof text !== "string") {
      return res.status(400).json({ success: false, message: "Valid text or texts array is required for translation." });
    }

    // Try Google Cloud Translation API first if a key is provided
    if (googleApiKey) {
      try {
        const url = `https://translation.googleapis.com/language/translate/v2?key=${encodeURIComponent(googleApiKey)}`;
        const response = await fetch(url, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            q: [text],
            target: target,
            format: "html"
          })
        });

        if (response.ok) {
          const data = await response.json();
          if (data && data.data && Array.isArray(data.data.translations) && data.data.translations[0]) {
            const translated = data.data.translations[0].translatedText;
            return res.status(200).json({ success: true, translatedText: translated });
          }
        } else {
          const errText = await response.text();
          console.warn("[WARN] Google Cloud Translation API single translation failed, falling back to Gemini:", response.status, errText);
        }
      } catch (err: any) {
        console.warn("[WARN] Google Cloud Translation API single translation error, falling back to Gemini:", err.message);
      }
    }

    // Fallback: Gemini Single Translation
    const ai = getGeminiClient();
    if (!ai) {
      return res.status(503).json({
        success: false,
        message: "Translation service is not configured. Please add GEMINI_API_KEY in Settings > Secrets."
      });
    }

    try {
      const prompt = `You are an expert diplomatic translator specialized in global governance, policy framework, public sector administration, and East African parastatals.
Translate the following text accurately, professionally, and eloquently into ${targetLangName} (ISO code: ${target}).
Maintain the exact professional tone (academic, authoritative, and elegant) of the original text.
If there are HTML, React JSX tags, or markdown formatting tags, keep them completely unchanged and preserve them perfectly.
Only deliver the translated text itself without any introduction, explanations, notes, or meta-commentary.

Original Text to Translate:
${text}`;

      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: prompt,
      });

      const translated = response.text || text;
      return res.status(200).json({ success: true, translatedText: translated.trim() });
    } catch (error: any) {
      console.error("[ERROR] Translation service failed:", error.message);
      return res.status(502).json({
        success: false,
        message: error.message || "Failed to contact translation service."
      });
    }
  });

  // Server-side PDF generation endpoint with robust layout design
  app.get(["/api/download-cv", "/api/generate-cv-pdf"], (req, res) => {
    try {
      const doc = new PDFDocument({
        size: "A4",
        margins: { top: 56, bottom: 56, left: 56, right: 56 },
        bufferPages: true
      });

      // Setup HTTP response headers for PDF streaming download
      res.setHeader("Content-Disposition", "attachment; filename=Philip_Leakey_Okello_CV.pdf");
      res.setHeader("Content-Type", "application/pdf");

      doc.pipe(res);

      // Design Palette Definitions (aligned with official brand logo)
      const colorNavy = "#062457";
      const colorGold = "#F26D00";
      const colorCharcoal = "#333333";
      const colorGray = "#555555";
      const colorLightGray = "#EEEEEE";

      // 1. Elegant Letterhead Top Border Accent
      doc.rect(0, 0, doc.page.width, 10).fill(colorNavy);
      doc.rect(0, 10, doc.page.width, 4).fill(colorGold);

      // 2. Main Executive Header
      doc.moveDown(1.5);
      doc.fillColor(colorNavy)
         .font("Times-Bold")
         .fontSize(24)
         .text("PHILIP LEAKEY OKELLO, ACCA, IIAK", { characterSpacing: 1 });

      doc.moveDown(0.2);
      doc.fillColor(colorGold)
         .font("Times-Bold")
         .fontSize(10)
         .text("DIRECTOR GENERAL / CEO, PSRA  |  STRATEGY, GOVERNANCE & POLICY LEADER", { characterSpacing: 1.5 });

      doc.moveDown(0.4);
      doc.fillColor(colorCharcoal)
         .font("Helvetica-Oblique")
         .fontSize(9)
         .text("Nairobi County, Kenya   |   +254 726 140 245   |   info@leakeyokello.com   |   linkedin.com/in/phillip-leakey");

      // Header separation line
      doc.moveDown(0.6);
      doc.strokeColor(colorGold).lineWidth(1).moveTo(56, doc.y).lineTo(doc.page.width - 56, doc.y).stroke();
      doc.moveDown(1);

      // Executive Summary
      doc.fillColor(colorNavy).font("Times-Bold").fontSize(12).text("EXECUTIVE PROFILE & LEADERSHIP STATURE", { underline: false });
      doc.moveDown(0.4);
      doc.fillColor(colorCharcoal).font("Helvetica").fontSize(9.5).lineGap(4).text(biographyIntro, { align: "justify" });
      doc.moveDown(0.8);

      // Legacy Quote callout
      const quoteY = doc.y;
      doc.rect(56, quoteY, doc.page.width - 112, 45).fill("#FAF9F6");
      doc.strokeColor(colorGold).lineWidth(2).moveTo(56, quoteY).lineTo(56, quoteY + 45).stroke();
      doc.fillColor(colorNavy)
         .font("Times-Italic")
         .fontSize(10)
         .text(`"${legacyQuote}"`, 70, quoteY + 12, { width: doc.page.width - 140, align: "center", lineGap: 3 });
      
      doc.y = quoteY + 55; // Reset doc.y manually after fixed-size rect positioning
      doc.moveDown(0.6);

      // Key Institutional Achievements
      doc.fillColor(colorNavy).font("Times-Bold").fontSize(12).text("KEY INSTITUTIONAL ACHIEVEMENTS");
      doc.moveDown(0.5);

      // Render Achievements in a 2-Column Table Grid
      let startY = doc.y;
      const colWidth = (doc.page.width - 112 - 20) / 2;

      achievements.forEach((ach, index) => {
        const isSecondCol = index % 2 === 1;
        const xPos = isSecondCol ? 56 + colWidth + 20 : 56;
        const yPos = isSecondCol ? startY : doc.y;

        // Custom container background for high-contrast presentation
        doc.rect(xPos, yPos, colWidth, 48).fill("#F7F9FC");
        doc.strokeColor(colorNavy + "15").lineWidth(0.5).rect(xPos, yPos, colWidth, 48).stroke();

        doc.fillColor(colorGold).font("Helvetica-Bold").fontSize(12).text(ach.metric, xPos + 10, yPos + 8);
        doc.fillColor(colorNavy).font("Helvetica-Bold").fontSize(8.5).text(ach.label, xPos + 10, yPos + 22);
        doc.fillColor(colorCharcoal).font("Helvetica").fontSize(7.5).lineGap(1).text(ach.context, xPos + 10, yPos + 32, { width: colWidth - 20 });

        if (!isSecondCol) {
          // Keep track of the top coordinate before progressing to second column rendering
        } else {
          doc.y = yPos + 48; // Push document down after matching each row pair
          doc.moveDown(0.2);
        }
      });

      doc.moveDown(0.8);

      // Professional Chronology
      doc.fillColor(colorNavy).font("Times-Bold").fontSize(12).text("PROFESSIONAL CHRONOLOGY & SYSTEMIC IMPACT");
      doc.moveDown(0.5);

      timeline.forEach((role) => {
        // Prevent orphaned headings by checking available page depth
        if (doc.y > doc.page.height - 120) {
          doc.addPage();
          // Re-draw elegant border header on successive pages
          doc.rect(0, 0, doc.page.width, 10).fill(colorNavy);
          doc.rect(0, 10, doc.page.width, 4).fill(colorGold);
          doc.moveDown(2);
        }

        // Role title & Period header
        doc.fillColor(colorNavy).font("Times-Bold").fontSize(11).text(role.role);
        const periodY = doc.y - doc.currentLineHeight() - 1;
        doc.fillColor(colorGold)
           .font("Helvetica-Bold")
           .fontSize(8.5)
           .text(role.period, doc.page.width - 56 - 100, periodY, { width: 100, align: "right" });

        doc.fillColor(colorCharcoal).font("Helvetica-Bold").fontSize(9).text(role.organization);
        doc.moveDown(0.2);
        
        doc.fillColor(colorGray).font("Helvetica-Oblique").fontSize(8.5).lineGap(3).text(role.description);
        doc.moveDown(0.3);

        // Core Impacts Bullet points
        role.keyImpacts.forEach((imp) => {
          if (doc.y > doc.page.height - 40) {
            doc.addPage();
            // Re-draw elegant border header on successive pages
            doc.rect(0, 0, doc.page.width, 10).fill(colorNavy);
            doc.rect(0, 10, doc.page.width, 4).fill(colorGold);
            doc.moveDown(2);
          }

          doc.fillColor(colorGold).font("Helvetica-Bold").fontSize(10).text("• ", 68, doc.y);
          const bulletTextY = doc.y - doc.currentLineHeight() + 1;
          doc.fillColor(colorCharcoal)
             .font("Helvetica")
             .fontSize(8.5)
             .lineGap(2)
             .text(imp, 78, bulletTextY, { width: doc.page.width - 134, align: "justify" });
          doc.moveDown(0.15);
        });

        doc.moveDown(0.6);
        doc.strokeColor(colorGold + "30").lineWidth(0.5).moveTo(56, doc.y).lineTo(doc.page.width - 56, doc.y).stroke();
        doc.moveDown(0.6);
      });

      // Biography Journey Milestones
      if (doc.y > doc.page.height - 100) {
        doc.addPage();
        doc.rect(0, 0, doc.page.width, 10).fill(colorNavy);
        doc.rect(0, 10, doc.page.width, 4).fill(colorGold);
        doc.moveDown(2);
      }

      doc.fillColor(colorNavy).font("Times-Bold").fontSize(12).text("REGULATORY JOURNEY & KEY HIGHLIGHTS");
      doc.moveDown(0.5);

      biographyJourney.forEach((phase) => {
        if (doc.y > doc.page.height - 80) {
          doc.addPage();
          doc.rect(0, 0, doc.page.width, 10).fill(colorNavy);
          doc.rect(0, 10, doc.page.width, 4).fill(colorGold);
          doc.moveDown(2);
        }

        doc.fillColor(colorGold).font("Helvetica-Bold").fontSize(8.5).text(phase.phase.toUpperCase(), { characterSpacing: 1 });
        doc.fillColor(colorNavy).font("Times-Bold").fontSize(10.5).text(phase.title);
        doc.moveDown(0.2);
        doc.fillColor(colorCharcoal).font("Helvetica").fontSize(8.5).lineGap(3).text(phase.description, { align: "justify" });
        doc.moveDown(0.5);
      });

      // Dynamic Footer Page Numbers for all generated pages
      const range = doc.bufferedPageRange();
      for (let i = range.start; i < range.start + range.count; i++) {
        doc.switchToPage(i);
        doc.fillColor(colorGray)
           .font("Helvetica-Oblique")
           .fontSize(7.5)
           .text(
             `Philip Leakey Okello  |  Curriculum Vitae  |  Nairobi, Kenya`,
             56,
             doc.page.height - 38,
             { width: doc.page.width - 112, align: "left" }
           );
        
        doc.fillColor(colorNavy)
           .font("Helvetica-Bold")
           .fontSize(7.5)
           .text(
             `Page ${i + 1} of ${range.count}`,
             56,
             doc.page.height - 38,
             { width: doc.page.width - 112, align: "right" }
           );
      }

      doc.end();
    } catch (error) {
      console.error("[ERROR] Failed to generate CV PDF:", error);
      res.status(500).send("Executive dossier rendering encountered a serious failure.");
    }
  });

  // Vite integration
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server successfully started. Listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
