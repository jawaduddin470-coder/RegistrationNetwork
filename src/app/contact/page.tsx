"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MessageSquare,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  Sparkles,
  Building2,
  ShieldCheck,
  HelpCircle,
} from "lucide-react";
import RNNavbar from "@/components/rn/RNNavbar";
import RNFooter from "@/components/rn/RNFooter";
import RNFloatingQuickMenu from "@/components/rn/RNFloatingQuickMenu";
import RNGlobalSearchModal from "@/components/rn/RNGlobalSearchModal";
import RNAccordion from "@/components/rn/RNAccordion";

export default function ContactPage() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Contact form state
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [serviceType, setServiceType] = useState("pvt-ltd");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 1000);
  };

  const contactFAQs = [
    {
      question: "How quickly will an expert contact me after submitting the form?",
      answer: "Our team of Chartered Accountants and filing experts responds within 15–30 minutes during business hours (9:30 AM to 7:00 PM IST, Mon–Sat).",
    },
    {
      question: "Can I get a personalized quote for multiple business filings?",
      answer: "Yes! If you need a bundle (e.g. Pvt Ltd + GST + Trademark + MSME), mention it in your query or talk to us directly on WhatsApp for discounted founder packages.",
    },
    {
      question: "Where is your registered office located?",
      answer: "Our corporate headquarters is in Hyderabad, Telangana, with associate branches across Bengaluru, Mumbai, and Delhi NCR.",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col justify-between">
      <RNNavbar />

      <main className="flex-1 py-12 md:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full space-y-16">
        {/* Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3.5 py-1 text-xs font-bold text-emerald-700 uppercase tracking-widest">
            <Sparkles className="h-3.5 w-3.5 text-emerald-600" /> 24/7 Founder Desk
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black font-heading tracking-tight text-slate-900 leading-tight">
            Talk to Our Legal & <span className="text-emerald-600">Compliance Experts</span>
          </h1>
          <p className="text-sm md:text-base text-slate-600 leading-relaxed font-medium">
            Have questions about company incorporation, trademark registration, or GST return filings? We&apos;re here to help.
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column — Contact Info Cards */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-white border border-slate-200 p-6 md:p-8 space-y-6 shadow-sm">
              <h3 className="text-xl font-extrabold text-slate-900 font-heading border-b border-slate-100 pb-4">
                Direct Contact Channels
              </h3>

              {/* Channels */}
              <div className="space-y-4">
                <a
                  href="https://wa.me/919876501234"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200 hover:border-emerald-500/50 transition-all group"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-200 group-hover:scale-105 transition-transform">
                    <MessageSquare className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 font-heading">
                      WhatsApp Support Desk
                    </h4>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Instant response • +91 98765 01234
                    </p>
                  </div>
                </a>

                <a
                  href="tel:+919876501234"
                  className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200 hover:border-blue-500/50 transition-all group"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 border border-blue-200 group-hover:scale-105 transition-transform">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 font-heading">
                      Direct Phone Call
                    </h4>
                    <p className="text-xs text-slate-600 mt-0.5">
                      +91 98765 01234 (Mon–Sat, 9:30 AM–7 PM)
                    </p>
                  </div>
                </a>

                <a
                  href="mailto:support@registrationnetwork.in"
                  className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200 hover:border-purple-500/50 transition-all group"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-50 text-purple-600 border border-purple-200 group-hover:scale-105 transition-transform">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 font-heading">
                      Official Email Inquiries
                    </h4>
                    <p className="text-xs text-slate-600 mt-0.5">
                      support@registrationnetwork.in
                    </p>
                  </div>
                </a>
              </div>

              {/* Office Details */}
              <div className="border-t border-slate-100 pt-6 space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                      Corporate Head Office
                    </h4>
                    <p className="text-xs text-slate-600 mt-0.5 leading-relaxed font-sans">
                      RegistrationNetwork Legal-Tech Hub, Cyber Towers, HITECH City, Hyderabad, Telangana 500081
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-amber-600 flex-shrink-0" />
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                      Operating Hours
                    </h4>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Monday to Saturday • 9:30 AM to 7:00 PM IST
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column — Interactive Contact & Callback Request Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-white border border-slate-200 p-6 md:p-10 shadow-sm space-y-6">
              <div>
                <h3 className="text-2xl font-extrabold text-slate-900 font-heading">
                  Book Free Consultation Call
                </h3>
                <p className="text-xs text-slate-600 mt-1 font-sans">
                  Fill out your business requirements and a senior CA will call you back within 30 minutes.
                </p>
              </div>

              {submitted ? (
                <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-8 text-center space-y-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600 mx-auto">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h4 className="text-xl font-extrabold text-slate-900 font-heading">
                    Consultation Request Received!
                  </h4>
                  <p className="text-xs text-slate-600 max-w-sm mx-auto leading-relaxed">
                    Thank you, <span className="font-bold text-emerald-700">{fullName}</span>. Our Chartered Accountant will call you shortly at <span className="font-bold text-slate-900">{phone}</span>.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFullName("");
                      setEmail("");
                      setPhone("");
                      setMessage("");
                    }}
                    className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition-colors cursor-pointer"
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold text-slate-600 uppercase tracking-widest">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Mohammed Bilal"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full h-11 rounded-xl bg-white border border-slate-200 px-4 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 shadow-xs"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold text-slate-600 uppercase tracking-widest">
                        Mobile Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="e.g. 9876501234"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full h-11 rounded-xl bg-white border border-slate-200 px-4 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 shadow-xs"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold text-slate-600 uppercase tracking-widest">
                        Business Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="founder@yourbusiness.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full h-11 rounded-xl bg-white border border-slate-200 px-4 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 shadow-xs"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold text-slate-600 uppercase tracking-widest">
                        Service Interested In
                      </label>
                      <select
                        value={serviceType}
                        onChange={(e) => setServiceType(e.target.value)}
                        className="w-full h-11 rounded-xl bg-white border border-slate-200 px-4 text-sm text-slate-900 focus:outline-none focus:border-emerald-500 cursor-pointer shadow-xs"
                      >
                        <option value="pvt-ltd">Private Limited Company</option>
                        <option value="llp">Limited Liability Partnership (LLP)</option>
                        <option value="gst">GST Registration & Filings</option>
                        <option value="trademark">Trademark & IP Registration</option>
                        <option value="fssai">FSSAI Food License</option>
                        <option value="iec">Import Export Code (IEC)</option>
                        <option value="roc">ROC Annual Statutory Compliance</option>
                        <option value="custom">Other Custom Legal Requirement</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-slate-600 uppercase tracking-widest">
                      How can we help your business?
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Briefly describe your company goals, entity type, or legal questions..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full rounded-xl bg-white border border-slate-200 p-4 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 resize-none shadow-xs"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 px-6 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-60 shadow-md shadow-emerald-500/10"
                  >
                    {isSubmitting ? (
                      <span>Submitting Request...</span>
                    ) : (
                      <>
                        <Send className="h-4 w-4" /> Request Callback Now
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Contact FAQ Section */}
        <div className="rounded-3xl bg-white border border-slate-200 p-6 md:p-10 space-y-6 shadow-sm">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-4">
            <HelpCircle className="h-5 w-5 text-emerald-600" />
            <h3 className="text-xl font-extrabold text-slate-900 font-heading">
              Frequently Asked Questions
            </h3>
          </div>

          <div className="space-y-3">
            {contactFAQs.map((faq, idx) => (
              <RNAccordion key={idx} title={faq.question} defaultOpen={idx === 0}>
                <p className="text-xs text-slate-600 leading-relaxed font-sans">
                  {faq.answer}
                </p>
              </RNAccordion>
            ))}
          </div>
        </div>
      </main>

      <RNFooter />

      {/* Floating Action FAB & Search Modal */}
      <RNFloatingQuickMenu
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenConsultation={() => {
          const formEl = document.getElementById("consultation-form");
          if (formEl) formEl.scrollIntoView({ behavior: "smooth" });
        }}
      />

      <RNGlobalSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />
    </div>
  );
}
