/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

interface LegalPageProps {
  type: "privacy-policy" | "terms";
  onNavigate: (page: string) => void;
}

export default function LegalPage({ type, onNavigate }: LegalPageProps) {
  if (type === "privacy-policy") {
    return (
      <div className="space-y-10">
        <section id="privacy-overview" className="scroll-mt-32 space-y-6">
          <div>
            <p className="text-xs font-sans tracking-[0.2em] text-[#F26D00] font-bold uppercase mb-2">
              STATUTORY PRIVACY &amp; DATA PROTECTION
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#062457] dark:text-white tracking-tight">
              Privacy Policy
            </h2>
          </div>

          <p className="text-base md:text-lg font-serif text-[#062457] dark:text-slate-100 leading-relaxed">
            In alignment with the Data Protection Act of the Republic of Kenya and institutional information security standards, the executive website of Philip Leakey Okello is committed to safeguarding personal contact information, correspondence, and stakeholder inquiries submitted through this portal.
          </p>
        </section>

        <section id="privacy-collection" className="scroll-mt-32 space-y-4">
          <h3 className="font-serif text-2xl font-bold text-[#062457] dark:text-white">
            Information Collected &amp; Purpose of Processing
          </h3>
          <p className="text-sm md:text-base font-sans text-[#2D3748] dark:text-slate-300 leading-relaxed">
            We collect only the information you voluntarily provide when submitting contact forms, subscribing to executive briefings, or sending official correspondence regarding board appointments, regulatory consultations, or speaking engagements. This typically includes your name, institution, email address, and message details.
          </p>
          <p className="text-sm md:text-base font-sans text-[#2D3748] dark:text-slate-300 leading-relaxed">
            Submitted information is used strictly to respond to your inquiry, manage requested executive communications, and maintain secure administrative records. Personal contact records are never sold, rented, or distributed to third-party marketing organizations.
          </p>
        </section>

        <section id="privacy-security" className="scroll-mt-32 space-y-4">
          <h3 className="font-serif text-2xl font-bold text-[#062457] dark:text-white">
            Cookies, Session Preferences &amp; Data Security
          </h3>
          <p className="text-sm md:text-base font-sans text-[#2D3748] dark:text-slate-300 leading-relaxed">
            Essential browser storage is used solely to remember display preferences such as Light or Dark mode and active page navigation state. We do not deploy third-party advertising trackers or cross-site behavioral profiling beacons.
          </p>
          <p className="text-sm md:text-base font-sans text-[#2D3748] dark:text-slate-300 leading-relaxed">
            You may request access to, correction of, or deletion of personal contact records held from your correspondence at any time by writing to{" "}
            <a href="mailto:info@leakeyokello.com" className="text-[#F26D00] hover:underline font-semibold">
              info@leakeyokello.com
            </a>{" "}
            or reaching our{" "}
            <button
              onClick={() => onNavigate("contact")}
              className="text-[#F26D00] hover:underline font-semibold cursor-pointer"
            >
              Contact page
            </button>.
          </p>
        </section>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      <section id="terms-overview" className="scroll-mt-32 space-y-6">
        <div>
          <p className="text-xs font-sans tracking-[0.2em] text-[#F26D00] font-bold uppercase mb-2">
            PUBLIC CHARTER &amp; WEBSITE GOVERNANCE
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#062457] dark:text-white tracking-tight">
            Terms &amp; Conditions
          </h2>
        </div>

        <p className="text-base md:text-lg font-serif text-[#062457] dark:text-slate-100 leading-relaxed">
          By accessing and using the official website of Philip Leakey Okello, you agree to observe these Terms and Conditions governing informational resources, published policy papers, downloadable profile materials, and official communication channels.
        </p>
      </section>

      <section id="terms-informational" className="scroll-mt-32 space-y-4">
        <h3 className="font-serif text-2xl font-bold text-[#062457] dark:text-white">
          Informational Scope &amp; Institutional Accuracy
        </h3>
        <p className="text-sm md:text-base font-sans text-[#2D3748] dark:text-slate-300 leading-relaxed">
          All biographical records, governance perspectives, policy papers, and thought leadership articles presented on this platform are provided for public informational, academic, and executive reference purposes. Formal regulatory directives, statutory filings, and official licensing communications remain governed exclusively by applicable Kenyan statutory instruments and gazetted authorities.
        </p>
      </section>

      <section id="terms-ip" className="scroll-mt-32 space-y-4">
        <h3 className="font-serif text-2xl font-bold text-[#062457] dark:text-white">
          Intellectual Property &amp; Acceptable Use
        </h3>
        <p className="text-sm md:text-base font-sans text-[#2D3748] dark:text-slate-300 leading-relaxed">
          Original executive photography, brand identity assets, policy monographs, and editorial publications hosted on this website are the intellectual property of Philip Leakey Okello or are published with appropriate official attribution. Excerpts may be cited for academic, journalistic, or policy analysis purposes with clear attribution.
        </p>
        <p className="text-sm md:text-base font-sans text-[#2D3748] dark:text-slate-300 leading-relaxed">
          Visitors agree not to engage in automated scraping, unauthorized framing, or disruptive traffic against site services. For inquiries regarding permissions, official speaking engagements, or media releases, please visit our{" "}
          <button
            onClick={() => onNavigate("contact")}
            className="text-[#F26D00] hover:underline font-semibold cursor-pointer"
          >
            Contact page
          </button>.
        </p>
      </section>
    </div>
  );
}
