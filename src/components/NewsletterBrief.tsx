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
        setMessage(data.message || "Thank you. You are subscribed to quarterly updates.");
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
      className="scroll-mt-24 pt-4 border-t border-[#062457]/12 dark:border-white/15"
    >
      <div className="pt-4">
        <div className="mb-5">
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#062457] dark:text-white tracking-tight">
            {language === "sw"
              ? "Muhtasari wa Utendaji"
              : language === "fr"
              ? "Le Bulletin Exécutif"
              : "The Executive Brief"}
          </h2>
          <p className="text-sm md:text-base font-sans text-[#062457]/90 dark:text-slate-300 mt-2 leading-relaxed">
            {language === "sw"
              ? "Pokea muhtasari wa robo mwaka wa udhibiti, ufahamu wa kisheria na waraka za uongozi kutoka Ofisi ya Philip Leakey Okello."
              : language === "fr"
              ? "Recevez les synthèses réglementaires trimestrielles et les circulaires de direction du Cabinet de Philip Leakey Okello."
              : "Receive quarterly regulatory digests, policy updates, and governance briefs from the Office of Philip Leakey Okello."}
          </p>
        </div>

        {status === "success" ? (
          <div className="py-2">
            <h3 className="text-xs font-sans font-bold text-[#F26D00] dark:text-[#FF851B] uppercase tracking-wider">
              {language === "sw"
                ? "Usajili Umekamilika"
                : language === "fr"
                ? "Inscription Enregistrée"
                : "Subscribed"}
            </h3>
            <p className="text-xs text-[#062457]/90 dark:text-slate-200 font-sans mt-1">
              {language === "sw"
                ? "Asante. Barua pepe yako imesajiliwa kwa muhtasari wa robo mwaka."
                : language === "fr"
                ? "Merci. Votre adresse e-mail a été enregistrée avec succès."
                : "Thank you. Your email is registered for the quarterly executive brief."}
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
                    : "Enter email address"
                }
                aria-label="Email Address"
                className="w-full px-4 py-2 bg-[#F5F7FA] dark:bg-white/5 text-sm font-sans text-[#062457] dark:text-white focus:outline-none focus:ring-1 focus:ring-[#F26D00]"
              />
            </div>

            <button
              type="submit"
              disabled={status === "loading"}
              className="bg-[#062457] hover:bg-[#F26D00] dark:bg-[#F26D00] dark:hover:bg-[#D45B00] text-white text-[11px] font-sans font-semibold tracking-wider uppercase px-5 py-2 transition-colors flex items-center justify-center cursor-pointer disabled:opacity-50 whitespace-nowrap"
            >
              <span>
                {status === "loading"
                  ? language === "sw"
                    ? "Inasindika..."
                    : language === "fr"
                    ? "Traitement..."
                    : "Subscribing..."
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

        <div className="mt-3 text-xs font-sans text-[#062457]/70 dark:text-slate-300">
          <span>Quarterly updates. Unsubscribe at any time.</span>
        </div>
      </div>
    </section>
  );
}
