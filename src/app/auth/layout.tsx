"use client";

import React, { useEffect } from "react";
import { Building2, Sparkles, ShieldCheck, Zap } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { COLORS } from "@/config/design-tokens";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  // Ensure light background on body while on auth pages
  useEffect(() => {
    const prev = document.body.style.background;
    document.body.style.background = "#f8fafc";
    return () => { document.body.style.background = prev; };
  }, []);

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-slate-50">

      {/* Left Pane — Brand + Founder Profile */}
      <div className="hidden lg:flex lg:col-span-5 xl:col-span-4 text-slate-900 p-10 xl:p-12 flex-col justify-between relative overflow-hidden border-r border-slate-200 bg-white min-h-screen">

        {/* Glow ambients */}
        <div className="absolute top-1/4 left-1/4 h-[350px] w-[350px] rounded-full pointer-events-none bg-emerald-500/5 blur-3xl" />
        <div className="absolute bottom-1/4 right-0 h-[250px] w-[250px] rounded-full pointer-events-none bg-emerald-500/5 blur-2xl" />

        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 z-10">
          <div
            className="flex h-10 w-10 items-center justify-center font-bold rounded-xl shadow-sm text-slate-950"
            style={{ backgroundColor: COLORS.emerald[500] }}
          >
            <Building2 className="h-5 w-5 text-white" />
          </div>
          <span className="text-lg font-extrabold tracking-tight font-heading text-slate-900">
            Registration<span className="text-emerald-600">Network</span>
          </span>
        </Link>

        {/* Main promo copy */}
        <div className="space-y-8 z-10 my-auto py-8">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-4"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold bg-emerald-50 border border-emerald-200 text-emerald-700">
              <Sparkles className="h-3.5 w-3.5 text-emerald-600" /> India&apos;s Legal-Tech Platform
            </span>
            <h1 className="text-3xl xl:text-4xl font-extrabold tracking-tight font-heading leading-tight text-slate-900">
              Company incorporation,<br />
              <span className="text-emerald-600">simplified.</span>
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed font-sans max-w-sm">
              Manage Private Limited filings, GST registrations, state taxes,
              and intellectual property — all in one secure dashboard.
            </p>
          </motion.div>

          {/* Trust badges */}
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: "Fast Filings", sub: "24–48 hr turnaround" },
              { label: "100% Accurate", sub: "Expert-verified forms" },
              { label: "Secure Data", sub: "256-bit encrypted" },
              { label: "PAN India", sub: "All 28 states covered" },
            ].map((item) => (
              <div key={item.label} className="rounded-xl p-3 bg-slate-50 border border-slate-200">
                <p className="text-xs font-bold text-slate-900">{item.label}</p>
                <p className="text-[10px] text-slate-500 mt-0.5">{item.sub}</p>
              </div>
            ))}
          </div>

          {/* Founder Profile Card */}
          <div className="border-t border-slate-200 pt-6 space-y-3">
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
              Built by
            </p>
            <div className="flex items-start gap-4 rounded-2xl p-4 bg-slate-50 border border-slate-200">
              <div className="flex-shrink-0 h-11 w-11 rounded-xl flex items-center justify-center shadow-md bg-emerald-500 text-slate-950 font-black text-lg">
                <span>M</span>
              </div>
              <div className="flex-1 min-w-0 space-y-0.5">
                <p className="text-sm font-black text-slate-900 font-heading">Mohammed Bilal Ahmed</p>
                <p className="text-[11px] font-semibold text-emerald-700">
                  Founder, RegistrationNetwork
                </p>
                <a
                  href="https://www.linkedin.com/in/mohammed-bilal-ahmed-057bab37a/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[10px] text-slate-500 hover:text-blue-600 transition-colors mt-1 font-medium"
                >
                  <svg className="h-3 w-3 fill-current" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                  linkedin.com/in/mohammed-bilal-ahmed-057bab37a
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Footer brand values */}
        <div className="flex gap-6 z-10 text-[10px] text-slate-500 font-semibold">
          <span className="flex items-center gap-1">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" /> SECURE DATA
          </span>
          <span className="flex items-center gap-1">
            <Zap className="h-3.5 w-3.5 text-emerald-600" /> 100% ACCURATE
          </span>
        </div>
      </div>

      {/* Right Pane — Light SaaS Theme */}
      <div className="lg:col-span-7 xl:col-span-8 flex flex-col justify-center items-center px-4 sm:px-8 lg:px-12 py-10 relative overflow-y-auto min-h-screen bg-slate-50">
        <div className="w-full max-w-lg mx-auto my-auto relative z-10">
          {children}
        </div>
      </div>
    </div>
  );
}
