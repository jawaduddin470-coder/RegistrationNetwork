"use client";

import React from "react";
import { MessageSquare, Phone, Calendar, Sparkles, ShieldCheck } from "lucide-react";

interface RNConsultationSectionProps {
  onOpenConsultation?: () => void;
}

export default function RNConsultationSection({
  onOpenConsultation,
}: RNConsultationSectionProps) {
  const handleWhatsApp = () => {
    const text = encodeURIComponent(
      "Hello RegistrationNetwork! I need legal guidance for my business."
    );
    window.open(`https://wa.me/919876501234?text=${text}`, "_blank");
  };

  const handleCall = () => {
    window.location.href = "tel:+919876501234";
  };

  return (
    <section id="lead-gen" className="py-16 md:py-20 bg-white border-y border-slate-200 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-slate-50 border border-slate-200 p-8 md:p-12 overflow-hidden shadow-sm space-y-8">
          {/* Ambient Glow */}
          <div className="absolute top-0 right-0 h-96 w-96 rounded-full bg-emerald-500/5 blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3.5 py-1 text-xs font-bold text-emerald-700 uppercase tracking-widest">
                <Sparkles className="h-3.5 w-3.5 text-emerald-600" /> Free CA & Legal Strategy Call
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 font-heading tracking-tight leading-tight">
                Need Expert Guidance?<br />
                <span className="text-emerald-600">Book Your Free Consultation</span>
              </h2>
              <p className="text-sm text-slate-600 font-sans leading-relaxed max-w-xl">
                Get 1-on-1 advice from experienced Chartered Accountants & Corporate Lawyers to choose the best business structure, tax plan & statutory licenses.
              </p>
              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 pt-2">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="h-4 w-4 text-emerald-600" /> 100% Confidential Call
                </span>
                <span className="flex items-center gap-1">
                  <ShieldCheck className="h-4 w-4 text-emerald-600" /> No Sales Push Guarantee
                </span>
              </div>
            </div>

            {/* Right Action Buttons */}
            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3.5 relative z-10">
              <button
                onClick={() => {
                  if (onOpenConsultation) onOpenConsultation();
                  else {
                    const formEl = document.getElementById("consultation-form");
                    if (formEl) formEl.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                className="w-full py-4 px-6 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-md shadow-emerald-500/15 transition-all cursor-pointer"
              >
                <Calendar className="h-5 w-5" /> Book Free Consultation
              </button>

              <button
                onClick={handleWhatsApp}
                className="w-full py-3.5 px-6 rounded-2xl bg-white hover:bg-slate-100 border border-emerald-300 text-emerald-800 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs"
              >
                <MessageSquare className="h-4 w-4 text-emerald-600" /> Talk on WhatsApp
              </button>

              <button
                onClick={handleCall}
                className="w-full py-3.5 px-6 rounded-2xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 hover:text-slate-900 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs"
              >
                <Phone className="h-4 w-4 text-blue-600" /> Direct Call: +91 98765 01234
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
