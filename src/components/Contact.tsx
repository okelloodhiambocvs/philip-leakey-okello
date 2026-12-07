/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from "react";
import { Phone, Mail, Linkedin, Facebook, Send, MessageSquare } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    affiliation: "",
    subject: "Executive Advisory",
    notes: "",
  });
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      setFormData({
        name: "",
        email: "",
        affiliation: "",
        subject: "Executive Advisory",
        notes: "",
      });
    }, 4000);
  };

  const prefilledWhatsappUrl =
    "https://wa.me/254726140245?text=Hello%20Philip%2C%20I%20visited%20your%20website%20and%20would%20like%20to%20connect.";

  return (
    <section id="contact" className="scroll-mt-32">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Direct Channels (Contact icons retained per user instruction) */}
        <div className="lg:col-span-5 space-y-8">
          <div>
            <p className="text-xs font-sans tracking-[0.2em] text-[#F26D00] font-bold uppercase mb-2">
              DIRECT CHANNELS
            </p>
            <h2 className="font-serif text-3xl font-bold text-[#062457] dark:text-white tracking-tight mb-2">
              Connect Directly
            </h2>
            <p className="text-sm font-sans text-[#2D3748] dark:text-slate-300 leading-relaxed">
              Initiate dialogues on regulatory structure, parastatal evaluations, governance board assignments, or press comments.
            </p>
          </div>

          <div className="space-y-6">
            <a
              href="tel:+254726140245"
              className="group flex items-start gap-4 py-2 hover:pl-1 transition-all"
            >
              <div className="pt-1 text-[#062457] dark:text-[#FF851B] shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-[10px] font-sans text-[#64748B] dark:text-[#FF851B] uppercase tracking-widest font-bold">
                  Official Hotline (Kenya)
                </span>
                <span className="block font-serif text-xl font-bold text-[#062457] dark:text-white mt-0.5 tabular-nums group-hover:text-[#F26D00] transition-colors">
                  +254 726 140 245
                </span>
                <span className="block text-xs text-[#062457]/80 dark:text-slate-300 mt-0.5">
                  Initiate direct voice call
                </span>
              </div>
            </a>

            <a
              href={prefilledWhatsappUrl}
              target="_blank"
              rel="noreferrer referrer"
              className="group flex items-start gap-4 py-2 hover:pl-1 transition-all"
            >
              <div className="pt-1 text-emerald-700 dark:text-emerald-400 shrink-0">
                <MessageSquare className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-[10px] font-sans text-[#64748B] dark:text-[#FF851B] uppercase tracking-widest font-bold">
                  WhatsApp Channel
                </span>
                <span className="block font-serif text-xl font-bold text-[#062457] dark:text-white mt-0.5 group-hover:text-[#F26D00] transition-colors">
                  Start Mobile Chat
                </span>
                <span className="block text-xs text-emerald-700 dark:text-emerald-400 mt-0.5">
                  Opens direct message thread
                </span>
              </div>
            </a>

            <a
              href="mailto:info@leakeyokello.com"
              className="group flex items-start gap-4 py-2 hover:pl-1 transition-all"
            >
              <div className="pt-1 text-[#062457] dark:text-[#FF851B] shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-[10px] font-sans text-[#64748B] dark:text-[#FF851B] uppercase tracking-widest font-bold">
                  Advisory Inbox
                </span>
                <span className="block font-serif text-xl font-bold text-[#062457] dark:text-white mt-0.5 group-hover:text-[#F26D00] transition-colors">
                  info@leakeyokello.com
                </span>
                <span className="block text-xs text-[#64748B] dark:text-slate-400 mt-0.5">
                  Typical reply within 24 hours
                </span>
              </div>
            </a>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs font-sans text-[#64748B] dark:text-slate-400">
              Connect With Me
            </span>
            <div className="flex items-center gap-5">
              <a
                href="https://www.linkedin.com/in/phillip-leakey/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs font-sans text-[#062457] dark:text-white hover:text-[#F26D00] uppercase font-bold transition-colors"
              >
                <Linkedin className="w-4 h-4 text-[#F26D00]" />
                <span>LinkedIn</span>
              </a>
              <a
                href="https://www.facebook.com/spartacus.jamach"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs font-sans text-[#062457] dark:text-white hover:text-[#F26D00] uppercase font-bold transition-colors"
              >
                <Facebook className="w-4 h-4 text-[#F26D00]" />
                <span>Facebook</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Formal Inquiry Form */}
        <div className="lg:col-span-7">
          <h3 className="font-serif text-2xl font-bold text-[#062457] dark:text-white tracking-tight mb-2">
            Executive Registry Contact
          </h3>
          <p className="text-xs font-sans text-[#2D3748] dark:text-slate-300 leading-relaxed mb-6">
            Complete the inquiry form below to request an advisory appointment, parastatal strategic plan review, or panel participation.
          </p>

          {isSuccess ? (
            <div className="p-8 bg-[#041B42] text-white">
              <h4 className="font-serif text-xl font-bold mb-2 text-[#FF851B]">Inquiry Registered</h4>
              <p className="text-sm text-slate-200 leading-relaxed">
                Thank you. Your institutional inquiry has been formally logged for Philip Leakey Okello&apos;s administrative office in Nairobi.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-sans text-[#062457] dark:text-slate-200 font-semibold mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g., Dr. Arthur Vance"
                    className="w-full px-3.5 py-2.5 bg-[#F5F7FA] dark:bg-white/5 text-[#062457] dark:text-white text-sm focus:outline-none focus:ring-1 focus:ring-[#F26D00]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-sans text-[#062457] dark:text-slate-200 font-semibold mb-1.5">
                    Institutional Affiliation *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.affiliation}
                    onChange={(e) => setFormData({ ...formData, affiliation: e.target.value })}
                    placeholder="e.g., Ministry of Defense"
                    className="w-full px-3.5 py-2.5 bg-[#F5F7FA] dark:bg-white/5 text-[#062457] dark:text-white text-sm focus:outline-none focus:ring-1 focus:ring-[#F26D00]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-sans text-[#062457] dark:text-slate-200 font-semibold mb-1.5">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="e.g., representation@alliance.org"
                  className="w-full px-3.5 py-2.5 bg-[#F5F7FA] dark:bg-white/5 text-[#062457] dark:text-white text-sm focus:outline-none focus:ring-1 focus:ring-[#F26D00]"
                />
              </div>

              <div>
                <label className="block text-xs font-sans text-[#062457] dark:text-slate-200 font-semibold mb-1.5">
                  Inquiry Subject *
                </label>
                <select
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-[#F5F7FA] dark:bg-white/5 text-[#062457] dark:text-white text-sm focus:outline-none focus:ring-1 focus:ring-[#F26D00] cursor-pointer"
                >
                  <option value="Executive Advisory">Executive Advisory Consultation</option>
                  <option value="Governance / Board Seat">Board Governance Selection</option>
                  <option value="Policy formulation / Regulatory Analysis">Policy Drafting &amp; Auditing</option>
                  <option value="Media Comment / Panel Keynote">Press Booking &amp; Panel Speaking</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-sans text-[#062457] dark:text-slate-200 font-semibold mb-1.5">
                  Operational Brief / Notes
                </label>
                <textarea
                  rows={4}
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Detail the scope of the governance inquiry, timeline constraints, and board expectations..."
                  className="w-full px-3.5 py-2.5 bg-[#F5F7FA] dark:bg-white/5 text-[#062457] dark:text-white text-sm focus:outline-none focus:ring-1 focus:ring-[#F26D00] resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2.5 bg-[#062457] dark:bg-[#F26D00] hover:bg-[#F26D00] dark:hover:bg-[#D45B00] text-white text-xs font-sans font-bold tracking-wider uppercase py-3.5 transition-colors cursor-pointer"
              >
                <span>Submit Inquiry</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
