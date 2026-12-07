/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { useLanguage } from "../context/LanguageContext";

export default function NewsletterBrief() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const { language } = useLanguage();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus("loading");
    try {
      const response = await fetch("/api/newsletter-subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();
      if (response.ok && data.success) {
        setStatus("success");
        setMessage(data.message || "Your credentials have been verified. You are now registered.");
        setEmail("");
      } else {
        setStatus("error");
        setMessage(data.message || "Registration failed. Please provide a valid email.");
      }
    } catch {
      setStatus("error");
      setMessage("Connection interrupted. Please try again.");
    }
  };

  return (
    <section
      id="executive-newsletter"
      className="scroll-mt-32 pt-4"
    >
      <div className="py-2">
        <div className="mb-6">
          <p className="text-xs font-sans tracking-[0.2em] text-[#F26D00] font-bold uppercase mb-2">
            {language === "sw"
              ? "UTUMAJI WA KIKAKATI"
              : language === "fr"
              ? "DÉPÊCHE DE RENSEIGNEMENT"
              : "EXECUTIVE DISPATCH"}
          </p>
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#062457] dark:text-white tracking-tight">
            {language === "sw"
              ? "Muhtasari wa Utendaji"
              : language === "fr"
              ? "Le Bulletin Exécutif"
              : "Subscribe to The Executive Brief"}
          </h2>
          <p className="text-sm font-sans text-[#2D3748] dark:text-slate-300 mt-2 leading-relaxed">
            {language === "sw"
              ? "Pokea muhtasari wa robo mwaka wa udhibiti, ufahamu wa kisheria wa mashirika ya umma ya Afrika Mashariki, ukaguzi wa utawala wa sekta ya umma, na waraka za uongozi zilizojumuishwa na Ofisi ya Philip Leakey Okello."
              : language === "fr"
              ? "Recevez les synthèses réglementaires trimestrielles, les analyses législatives sur les parastataux d'Afrique de l'Est, les audits de gouvernance publique et les circulaires de direction compilés par le Cabinet de Philip Leakey Okello."
              : "Receive quarterly regulatory digests, legislative insights on East African parastatals, public sector governance audits, and leadership circulars compiled by the Office of Philip Leakey Okello."}
          </p>
        </div>

        {status === "success" ? (
          <div className="py-2">
            <h3 className="text-xs font-sans font-bold text-emerald-700 dark:text-emerald-300 uppercase tracking-wider">
              {language === "sw"
                ? "Usajili Umekamilika"
                : language === "fr"
                ? "Inscription Enregistrée"
                : "Subscription Registered"}
            </h3>
            <p className="text-xs text-[#2D3748] dark:text-slate-200 font-sans mt-1">
              {language === "sw"
                ? "Asante. Barua pepe yako imesajiliwa kikamilifu katika hifadhidata yetu ya kiutendaji ya serikali."
                : language === "fr"
                ? "Merci. Votre adresse e-mail a été enregistrée avec succès."
                : "Thank you. Your email was enrolled in the quarterly executive brief."}
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 w-full max-w-2xl">
            <div className="flex-1">
              <input
                type="email"
                required
                value={email}
                disabled={status === "loading"}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={
                  language === "sw"
                    ? "Ingiza barua pepe yako"
                    : language === "fr"
                    ? "Entrez votre adresse e-mail"
                    : "Enter official email address"
                }
                aria-label="Official Email Address"
                className="w-full px-4 py-3 bg-[#F5F7FA] dark:bg-white/5 text-sm font-sans text-[#062457] dark:text-white focus:outline-none focus:ring-1 focus:ring-[#F26D00]"
              />
            </div>

            <button
              type="submit"
              disabled={status === "loading"}
              className="bg-[#062457] hover:bg-[#F26D00] dark:bg-[#F26D00] dark:hover:bg-[#D45B00] text-white text-xs font-sans font-semibold tracking-wider uppercase px-7 py-3 transition-colors flex items-center justify-center cursor-pointer disabled:opacity-50 whitespace-nowrap"
            >
              <span>
                {status === "loading"
                  ? language === "sw"
                    ? "Inasindika..."
                    : language === "fr"
                    ? "Traitement..."
                    : "Processing..."
                  : language === "sw"
                  ? "Jiunge"
                  : language === "fr"
                  ? "S'inscrire"
                  : "Subscribe"}
              </span>
            </button>
          </form>
        )}

        {status === "error" && (
          <p className="text-xs font-sans text-red-700 dark:text-red-400 mt-3">{message}</p>
        )}

        <div className="mt-4 text-xs font-sans text-[#64748B] dark:text-slate-400">
          <span>Confidential correspondence. Unsubscribe at any time.</span>
        </div>
      </div>
    </section>
  );
}
