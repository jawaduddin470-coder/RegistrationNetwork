"use client";

import React from "react";
import { MessageSquare, Phone, Calendar, Sparkles, ShieldCheck } from "lucide-react";
import RNButton from "./RNButton";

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
    <section id="lead-gen" className="py-16 md:py-20 bg-navy-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-gradient-to-r from-slate-900 via-navy-900 to-slate-900 border border-slate-800 p-8 md:p-12 overflow-hidden shadow-2xl space-y-8">
          {/* Ambient Glow */}
          <div className="absolute top-0 right-0 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 px-3.5 py-1 text-xs font-bold text-emerald-400 uppercase tracking-widest">
                <Sparkles className="h-3.5 w-3.5" /> Free CA & Legal Strategy Call
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-white font-heading tracking-tight leading-tight">
                Need Expert Guidance?<br />
                <span className="text-emerald-400">Book Your Free Consultation</span>
              </h2>
              <p className="text-sm text-slate-300 font-sans leading-relaxed max-w-xl">
                Get 1-on-1 advice from experienced Chartered Accountants & Corporate Lawyers to choose the best business structure, tax plan & statutory licenses.
              </p>
              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 pt-2">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="h-4 w-4 text-emerald-400" /> 100% Confidential Call
                </span>
                <span className="flex items-center gap-1">
                  <ShieldCheck className="h-4 w-4 text-emerald-400" /> No Sales Push Guarantee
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
                className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-navy-950 font-black text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-xl shadow-emerald-500/20 transition-all cursor-pointer"
              >
                <Calendar className="h-5 w-5" /> Book Free Consultation
              </button>

              <button
                onClick={handleWhatsApp}
                className="w-full py-3.5 px-6 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-emerald-500/30 text-emerald-300 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <MessageSquare className="h-4 w-4 text-emerald-400" /> Talk on WhatsApp
              </button>

              <button
                onClick={handleCall}
                className="w-full py-3.5 px-6 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <Phone className="h-4 w-4 text-blue-400" /> Direct Call: +91 98765 01234
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
