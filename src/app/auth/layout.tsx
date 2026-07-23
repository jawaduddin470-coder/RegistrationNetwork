"use client";

import React from "react";
import { Building2, Sparkles, ShieldCheck, Zap } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { COLORS } from "@/config/design-tokens";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-slate-50 dark:bg-navy-950">

      {/* Left Pane — Brand + Founder Profile (Dark Navy Brand Sidebar) */}
      <div className="hidden lg:flex lg:col-span-5 xl:col-span-4 bg-navy-950 text-white p-10 xl:p-12 flex-col justify-between relative overflow-hidden border-r border-slate-800 min-h-screen">

        {/* Glow ambient */}
        <div className="absolute top-1/4 left-1/4 h-[300px] w-[300px] rounded-full bg-emerald-500/10 blur-[100px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 h-[250px] w-[250px] rounded-full bg-emerald-500/10 blur-[80px] pointer-events-none" />

        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 z-10">
          <div
            className="flex h-10 w-10 items-center justify-center font-bold text-navy-950 rounded-xl shadow-md"
            style={{ backgroundColor: COLORS.emerald[500] }}
          >
            <Building2 className="h-5 w-5" />
          </div>
          <span className="text-lg font-extrabold tracking-tight font-heading text-white">
            Registration<span style={{ color: COLORS.emerald[500] }}>Network</span>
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
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-400">
              <Sparkles className="h-3.5 w-3.5" /> India&apos;s Legal-Tech Platform
            </span>
            <h1 className="text-3xl xl:text-4xl font-extrabold tracking-tight font-heading leading-tight">
              Company incorporation,<br />
              <span className="text-emerald-400">simplified.</span>
            </h1>
            <p className="text-xs text-slate-400 leading-relaxed font-sans max-w-sm">
              Manage Private Limited filings, GST registrations, state taxes,
              and intellectual property — all in one secure dashboard.
            </p>
          </motion.div>

          {/* Founder Profile Card */}
          <div className="border-t border-slate-800/80 pt-6 space-y-3">
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
              Built by
            </p>
            <div className="flex items-start gap-4 bg-slate-900/60 border border-slate-800/80 rounded-2xl p-4">
              {/* Avatar */}
              <div className="flex-shrink-0 h-11 w-11 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg">
                <span className="text-base font-black text-white font-heading">M</span>
              </div>
              <div className="flex-1 min-w-0 space-y-0.5">
                <p className="text-sm font-black text-white font-heading">Mohammed Bilal Ahmed</p>
                <p className="text-[11px] text-emerald-400 font-semibold">
                  Founder, RegistrationNetwork
                </p>
                <a
                  href="https://www.linkedin.com/in/mohammed-bilal-ahmed-057bab37a/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[10px] text-slate-400 hover:text-blue-400 transition-colors mt-1"
                >
                  <svg className="h-3 w-3 fill-current" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                  linkedin.com/in/mohammed-bilal-ahmed-057bab37a
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Footer brand values */}
        <div className="flex gap-6 z-10 text-[10px] text-slate-500">
          <span className="flex items-center gap-1">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" /> SECURE DATA
          </span>
          <span className="flex items-center gap-1">
            <Zap className="h-3.5 w-3.5 text-emerald-500" /> 100% ACCURATE
          </span>
        </div>
      </div>

      {/* Right Pane — Crisp Light Theme Container */}
      <div className="lg:col-span-7 xl:col-span-8 flex flex-col justify-center items-center px-4 sm:px-8 lg:px-12 py-10 relative overflow-y-auto min-h-screen bg-slate-50 dark:bg-navy-950">
        <div className="w-full max-w-3xl mx-auto my-auto">
          {children}
        </div>
      </div>
    </div>
  );
}
