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
    <section id="contact" className="scroll-mt-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Column: Direct Channels */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <h2 className="font-serif text-3xl font-bold text-[#062457] dark:text-white tracking-tight mb-2">
              Direct Contact
            </h2>
            <p className="text-sm md:text-base font-sans text-[#062457]/90 dark:text-slate-300 leading-relaxed">
              Get in touch regarding board governance appointments, regulatory advisory, speaking engagements, or media inquiries.
            </p>
          </div>

          <div className="space-y-5">
            <a
              href="tel:+254726140245"
              className="group flex items-start gap-4 py-1.5 hover:pl-1 transition-all"
            >
              <div className="pt-1 text-[#062457] dark:text-[#FF851B] shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-[10px] font-sans text-[#062457]/70 dark:text-[#FF851B] uppercase tracking-widest font-bold">
                  Telephone
                </span>
                <span className="block font-serif text-xl font-bold text-[#062457] dark:text-white mt-0.5 tabular-nums group-hover:text-[#F26D00] transition-colors">
                  +254 726 140 245
                </span>
              </div>
            </a>

            <a
              href={prefilledWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-4 py-1.5 hover:pl-1 transition-all"
            >
              <div className="pt-1 text-[#F26D00] dark:text-[#FF851B] shrink-0">
                <MessageSquare className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-[10px] font-sans text-[#062457]/70 dark:text-[#FF851B] uppercase tracking-widest font-bold">
                  WhatsApp
                </span>
                <span className="block font-serif text-xl font-bold text-[#062457] dark:text-white mt-0.5 group-hover:text-[#F26D00] transition-colors">
                  Message via WhatsApp
                </span>
              </div>
            </a>

            <a
              href="mailto:info@leakeyokello.com"
              className="group flex items-start gap-4 py-1.5 hover:pl-1 transition-all"
            >
              <div className="pt-1 text-[#062457] dark:text-[#FF851B] shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-[10px] font-sans text-[#062457]/70 dark:text-[#FF851B] uppercase tracking-widest font-bold">
                  Email
                </span>
                <span className="block font-serif text-xl font-bold text-[#062457] dark:text-white mt-0.5 group-hover:text-[#F26D00] transition-colors">
                  info@leakeyokello.com
                </span>
              </div>
            </a>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-[#062457]/12 dark:border-white/15">
            <span className="text-xs font-sans text-[#062457]/70 dark:text-slate-300 pt-3">
              Profiles
            </span>
            <div className="flex items-center gap-5 pt-3">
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
            Send a Message
          </h3>
          <p className="text-sm md:text-base font-sans text-[#062457]/90 dark:text-slate-300 leading-relaxed mb-5">
            Use the form below for advisory consultations, speaking invitations, or institutional correspondence.
          </p>

          {isSuccess ? (
            <div className="p-8 bg-[#041B42] text-white">
              <h4 className="font-serif text-xl font-bold mb-2 text-[#FF851B]">Message Received</h4>
              <p className="text-sm text-slate-200 leading-relaxed">
                Thank you. Your inquiry has been received by Philip Leakey Okello&apos;s office in Nairobi.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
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
                    placeholder="Your full name"
                    className="w-full px-3.5 py-2.5 bg-[#F5F7FA] dark:bg-white/5 text-[#062457] dark:text-white text-sm focus:outline-none focus:ring-1 focus:ring-[#F26D00]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-sans text-[#062457] dark:text-slate-200 font-semibold mb-1.5">
                    Organization / Institution *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.affiliation}
                    onChange={(e) => setFormData({ ...formData, affiliation: e.target.value })}
                    placeholder="Organization name"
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
                  placeholder="name@organization.com"
                  className="w-full px-3.5 py-2.5 bg-[#F5F7FA] dark:bg-white/5 text-[#062457] dark:text-white text-sm focus:outline-none focus:ring-1 focus:ring-[#F26D00]"
                />
              </div>

              <div>
                <label className="block text-xs font-sans text-[#062457] dark:text-slate-200 font-semibold mb-1.5">
                  Subject *
                </label>
                <select
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-[#F5F7FA] dark:bg-white/5 text-[#062457] dark:text-white text-sm focus:outline-none focus:ring-1 focus:ring-[#F26D00] cursor-pointer"
                >
                  <option value="Executive Advisory">Executive Advisory Consultation</option>
                  <option value="Governance / Board Seat">Board Governance Appointment</option>
                  <option value="Policy formulation / Regulatory Analysis">Policy &amp; Regulatory Consultation</option>
                  <option value="Media Comment / Panel Keynote">Speaking &amp; Media Inquiry</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-sans text-[#062457] dark:text-slate-200 font-semibold mb-1.5">
                  Message
                </label>
                <textarea
                  rows={4}
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Share details of your inquiry..."
                  className="w-full px-3.5 py-2.5 bg-[#F5F7FA] dark:bg-white/5 text-[#062457] dark:text-white text-sm focus:outline-none focus:ring-1 focus:ring-[#F26D00] resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-[#062457] dark:bg-[#F26D00] hover:bg-[#F26D00] dark:hover:bg-[#D45B00] text-white text-[11px] font-sans font-bold tracking-wider uppercase py-2.5 transition-colors cursor-pointer"
              >
                <span>Send Message</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
