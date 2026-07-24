"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Users,
  Zap,
  Lock,
  MessageSquare,
  ShieldCheck,
  Eye,
  UserCheck,
  Sparkles,
} from "lucide-react";

export default function RNTrustSection() {
  const pillars = [
    {
      title: "Expert Legal & CA Team",
      desc: "Managed directly by experienced Chartered Accountants & Corporate Lawyers.",
      icon: Users,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
      border: "border-emerald-200",
    },
    {
      title: "Fast 24–48hr Processing",
      desc: "Rapid document validation & instant name availability verification.",
      icon: Zap,
      color: "text-amber-600",
      bg: "bg-amber-50",
      border: "border-amber-200",
    },
    {
      title: "256-bit Secure Vault",
      desc: "Bank-grade SSL encryption for all uploaded identity proof & DIN forms.",
      icon: Lock,
      color: "text-blue-600",
      bg: "bg-blue-50",
      border: "border-blue-200",
    },
    {
      title: "Instant WhatsApp Support",
      desc: "Direct access to real-time compliance updates via WhatsApp desk.",
      icon: MessageSquare,
      color: "text-teal-600",
      bg: "bg-teal-50",
      border: "border-teal-200",
    },
    {
      title: "100% Govt Compliance",
      desc: "Full adherence to Ministry of Corporate Affairs & GST Statutory rules.",
      icon: ShieldCheck,
      color: "text-indigo-600",
      bg: "bg-indigo-50",
      border: "border-indigo-200",
    },
    {
      title: "Transparent Pricing",
      desc: "Zero hidden professional charges or post-filing surprises.",
      icon: Eye,
      color: "text-purple-600",
      bg: "bg-purple-50",
      border: "border-purple-200",
    },
    {
      title: "Dedicated Account Manager",
      desc: "Personalized single point of contact from application to certificate issuance.",
      icon: UserCheck,
      color: "text-rose-600",
      bg: "bg-rose-50",
      border: "border-rose-200",
    },
  ];

  return (
    <section className="py-16 md:py-24 relative overflow-hidden bg-white border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3.5 py-1 text-xs font-bold text-emerald-700 uppercase tracking-widest">
            <Sparkles className="h-3.5 w-3.5 text-emerald-600" /> Built For Entrepreneurs
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 font-heading tracking-tight leading-tight">
            Why Choose <span className="text-emerald-600">RegistrationNetwork?</span>
          </h2>
          <p className="text-sm text-slate-600 font-sans leading-relaxed">
            The legal-tech operating system trusted by 5,000+ Indian founders to start, incorporate, and scale.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {pillars.map((pillar, i) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="rounded-3xl bg-slate-50 border border-slate-200 p-6 flex flex-col justify-between space-y-4 hover:border-emerald-300 hover:bg-white hover:shadow-md transition-all group"
              >
                <div className={`h-12 w-12 rounded-2xl ${pillar.bg} border ${pillar.border} ${pillar.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                  <Icon className="h-6 w-6" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-base font-extrabold text-slate-900 font-heading group-hover:text-emerald-600 transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed font-sans">
                    {pillar.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
