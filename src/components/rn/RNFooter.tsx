"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mail, Send, Building2, ArrowRight } from "lucide-react";
import RNLogo from "./RNLogo";
import RNButton from "./RNButton";

export default function RNFooter() {
  const currentYear = new Date().getFullYear();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail("");
  };

  const links = {
    services: [
      { label: "Company Registration", href: "/services/pvt-ltd" },
      { label: "LLP Incorporation", href: "/services/llp" },
      { label: "GST Setup & Filing", href: "/services/gst-registration" },
      { label: "Trademark Registration", href: "/services/trademark" },
      { label: "FSSAI Food License", href: "/services/fssai" },
      { label: "IEC Registration", href: "/services/iec" },
    ],
    company: [
      { label: "All Services", href: "/services" },
      { label: "Contact Us", href: "/contact" },
      { label: "FAQs Desk", href: "/#faq" },
      { label: "Sign In", href: "/auth/login" },
    ],
    legal: [
      { label: "Privacy Policy", href: "#privacy" },
      { label: "Terms of Service", href: "#terms" },
      { label: "Legal Disclaimer", href: "#disclaimer" },
      { label: "Support", href: "/contact" },
    ],
  };

  return (
    <footer
      className="mt-auto"
      style={{
        background: "#080d18",
        borderTop: "1px solid rgba(255,255,255,0.07)",
      }}
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">

          {/* Brand & Newsletter */}
          <div className="lg:col-span-2 space-y-6">
            <RNLogo size="sm" link={true} />
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              India&apos;s premier AI-powered LegalTech platform. We automate the complexities of corporate law, tax setups, and compliance filings — so founders can focus on building.
            </p>

            {/* Newsletter form */}
            <div className="space-y-3">
              <h5 className="text-xs font-bold text-white uppercase tracking-wider">
                Subscribe to Legal Updates
              </h5>
              {subscribed ? (
                <p className="text-xs text-emerald-400 font-semibold flex items-center gap-1.5">
                  ✓ Thank you for subscribing!
                </p>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2 max-w-sm">
                  <input
                    type="email"
                    required
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="flex-grow rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-colors"
                    style={{
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(255,255,255,0.08)",
                    }}
                  />
                  <RNButton type="submit" variant="emerald" className="px-3.5 py-2 flex-shrink-0">
                    <Send className="h-3.5 w-3.5" />
                  </RNButton>
                </form>
              )}
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-2 pt-1">
              {["MCA Registered", "GSTIN Verified", "ISO 27001"].map((badge) => (
                <span
                  key={badge}
                  className="text-[10px] font-bold text-emerald-400 px-2.5 py-1 rounded-full uppercase tracking-wide"
                  style={{ background: "rgba(16,185,129,0.10)", border: "1px solid rgba(16,185,129,0.20)" }}
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>

          {/* Services column */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-5">
              Popular Services
            </h4>
            <ul className="space-y-2.5 text-xs">
              {links.services.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-slate-400 hover:text-emerald-400 transition-colors flex items-center gap-1 group"
                  >
                    <ArrowRight className="h-3 w-3 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-200 text-emerald-400" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company column */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-5">
              Company
            </h4>
            <ul className="space-y-2.5 text-xs">
              {links.company.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-slate-400 hover:text-emerald-400 transition-colors flex items-center gap-1 group"
                  >
                    <ArrowRight className="h-3 w-3 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-200 text-emerald-400" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal column */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-5">
              Legal
            </h4>
            <ul className="space-y-2.5 text-xs">
              {links.legal.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-slate-400 hover:text-emerald-400 transition-colors flex items-center gap-1 group"
                  >
                    <ArrowRight className="h-3 w-3 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-200 text-emerald-400" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div
          className="pt-8 flex flex-col md:flex-row md:items-center justify-between gap-6"
          style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
        >
          <div className="flex flex-wrap gap-6 items-center">
            <a
              href="mailto:support@registrationnetwork.in"
              className="text-slate-500 hover:text-emerald-400 flex items-center gap-1.5 text-xs font-medium transition-colors"
            >
              <Mail className="h-3.5 w-3.5" />
              support@registrationnetwork.in
            </a>
          </div>

          {/* Social Icons */}
          <div className="flex gap-4">
            {/* X (Twitter) */}
            <a
              href="#"
              aria-label="X (Twitter)"
              className="h-8 w-8 rounded-lg flex items-center justify-center text-slate-500 hover:text-white hover:border-white/15 transition-all"
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}
            >
              <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            {/* LinkedIn */}
            <a
              href="#"
              aria-label="LinkedIn"
              className="h-8 w-8 rounded-lg flex items-center justify-center text-slate-500 hover:text-white hover:border-white/15 transition-all"
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}
            >
              <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.8v8.37h2.8v-4.67c0-.25.02-.5.1-.68a1.14 1.14 0 0 1 1-.77c.76 0 1 .52 1 1.29v4.83h2.8M6.5 8.37a1.37 1.37 0 1 0 0-2.75 1.37 1.37 0 0 0 0 2.75M8 18.5V10.13H5V18.5h3z" />
              </svg>
            </a>
            {/* GitHub */}
            <a
              href="https://github.com/jawaduddin470-coder/RegistrationNetwork"
              aria-label="GitHub"
              target="_blank"
              rel="noopener noreferrer"
              className="h-8 w-8 rounded-lg flex items-center justify-center text-slate-500 hover:text-white hover:border-white/15 transition-all"
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}
            >
              <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Disclaimer */}
        <div
          className="text-center text-[10px] text-slate-600 mt-8 space-y-2 leading-relaxed"
          style={{ borderTop: "1px solid rgba(255,255,255,0.04)", paddingTop: "2rem" }}
        >
          <p>
            <strong className="text-slate-500">Disclaimer:</strong> RegistrationNetwork is a technology platform and does not directly constitute a law firm or Chartered Accountant agency. Legal services, audits, or structural reviews are coordinated through our certified affiliates network of licensed professionals.
          </p>
          <p>
            © {currentYear} RegistrationNetwork. All rights reserved. Made with ❤️ for Indian Startups.
          </p>
        </div>
      </div>
    </footer>
  );
}
