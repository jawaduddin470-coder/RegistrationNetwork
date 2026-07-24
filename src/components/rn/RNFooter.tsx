"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mail, Send, ArrowRight, Phone, MapPin, Clock } from "lucide-react";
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
      { label: "About Us", href: "/about" },
      { label: "Book Consultation", href: "/book-consultation" },
      { label: "Contact Us", href: "/contact" },
      { label: "FAQs Desk", href: "/#faq" },
      { label: "Sign In", href: "/auth/login" },
    ],
    legal: [
      { label: "Privacy Policy", href: "#privacy" },
      { label: "Terms of Service", href: "#terms" },
      { label: "Legal Disclaimer", href: "#disclaimer" },
      { label: "Support Desk", href: "/contact" },
    ],
  };

  return (
    <footer className="mt-auto bg-slate-50 border-t border-slate-200 font-sans text-slate-900">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">

          {/* Brand & Office Address Info */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <RNLogo size="sm" link={true} />
              <p className="text-xs font-semibold text-emerald-700 mt-2">
                RegistrationNetwork — Founded by Mohammed Bilal Ahmed
              </p>
            </div>
            
            <p className="text-xs text-slate-600 leading-relaxed max-w-sm">
              India&apos;s premier LegalTech platform simplifying corporate registrations, GST, trademark filings, and statutory compliance for startups & entrepreneurs.
            </p>

            {/* Office Address & Timings */}
            <div className="space-y-2.5 pt-1 text-xs text-slate-600 border-t border-slate-200">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                <span>
                  <strong className="text-slate-900 font-bold">RegistrationNetwork</strong><br />
                  Beside NMDC – Vijaya Nagar Colony Road, NMDC Colony, Venkatadri Colony, Masab Tank, Hyderabad, Telangana – 500006
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 text-emerald-600 flex-shrink-0" />
                <span>Mon – Sun: 10:00 AM – 9:00 PM (IST)</span>
              </div>
            </div>

            {/* Newsletter form */}
            <div className="space-y-3 pt-2">
              <h5 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                Subscribe to Legal Updates
              </h5>
              {subscribed ? (
                <p className="text-xs text-emerald-600 font-semibold flex items-center gap-1.5">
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
                    className="flex-grow rounded-xl px-3.5 py-2 text-xs text-slate-900 bg-white border border-slate-200 placeholder-slate-400 focus:outline-none focus:border-emerald-500 shadow-xs transition-colors"
                  />
                  <RNButton type="submit" variant="emerald" className="px-3.5 py-2 flex-shrink-0">
                    <Send className="h-3.5 w-3.5" />
                  </RNButton>
                </form>
              )}
            </div>
          </div>

          {/* Services column */}
          <div>
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-5">
              Popular Services
            </h4>
            <ul className="space-y-2.5 text-xs">
              {links.services.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-slate-600 hover:text-emerald-600 transition-colors flex items-center gap-1 group font-medium"
                  >
                    <ArrowRight className="h-3 w-3 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-200 text-emerald-600" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company column */}
          <div>
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-5">
              Company
            </h4>
            <ul className="space-y-2.5 text-xs">
              {links.company.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-slate-600 hover:text-emerald-600 transition-colors flex items-center gap-1 group font-medium"
                  >
                    <ArrowRight className="h-3 w-3 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-200 text-emerald-600" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal column */}
          <div>
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-5">
              Legal Desk
            </h4>
            <ul className="space-y-2.5 text-xs">
              {links.legal.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-slate-600 hover:text-emerald-600 transition-colors flex items-center gap-1 group font-medium"
                  >
                    <ArrowRight className="h-3 w-3 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-200 text-emerald-600" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer Bottom Contact Strip */}
        <div className="pt-8 flex flex-col md:flex-row md:items-center justify-between gap-6 border-t border-slate-200">
          <div className="flex flex-wrap gap-6 items-center">
            <a
              href="mailto:registrationnetwork@gmail.com"
              className="text-slate-600 hover:text-emerald-600 flex items-center gap-1.5 text-xs font-medium transition-colors"
            >
              <Mail className="h-3.5 w-3.5 text-emerald-600" />
              registrationnetwork@gmail.com
            </a>
            <a
              href="tel:+919010588450"
              className="text-slate-600 hover:text-emerald-600 flex items-center gap-1.5 text-xs font-medium transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-emerald-600" />
              +91 9010588450
            </a>
          </div>

          {/* Social Icons — Strictly Instagram and LinkedIn only */}
          <div className="flex gap-3 items-center">
            {/* Instagram */}
            <a
              href="https://www.instagram.com/registrationnetwork.com_/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="h-9 w-9 rounded-xl flex items-center justify-center text-slate-600 hover:text-pink-600 hover:bg-pink-50 bg-white border border-slate-200 transition-all shadow-xs"
            >
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>
            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/mohammed-bilal-ahmed-057bab37a"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="h-9 w-9 rounded-xl flex items-center justify-center text-slate-600 hover:text-blue-600 hover:bg-blue-50 bg-white border border-slate-200 transition-all shadow-xs"
            >
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.8v8.37h2.8v-4.67c0-.25.02-.5.1-.68a1.14 1.14 0 0 1 1-.77c.76 0 1 .52 1 1.29v4.83h2.8M6.5 8.37a1.37 1.37 0 1 0 0-2.75 1.37 1.37 0 0 0 0 2.75M8 18.5V10.13H5V18.5h3z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Disclaimer & Branding Line */}
        <div className="text-center text-[10px] text-slate-500 mt-8 space-y-2 leading-relaxed border-t border-slate-200 pt-6">
          <p>
            <strong className="text-slate-700">Disclaimer:</strong> RegistrationNetwork is an AI legal-tech platform founded by Mohammed Bilal Ahmed. Services are coordinated with our network of certified legal & accounting professionals.
          </p>
          <p>
            © {currentYear} RegistrationNetwork — Founded by Mohammed Bilal Ahmed. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
