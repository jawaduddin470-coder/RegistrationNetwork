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
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
      border: "border-emerald-500/20",
    },
    {
      title: "Fast 24–48hr Processing",
      desc: "Rapid document validation & instant name availability verification.",
      icon: Zap,
      color: "text-amber-400",
      bg: "bg-amber-500/10",
      border: "border-amber-500/20",
    },
    {
      title: "256-bit Secure Vault",
      desc: "Bank-grade SSL encryption for all uploaded identity proof & DIN forms.",
      icon: Lock,
      color: "text-blue-400",
      bg: "bg-blue-500/10",
      border: "border-blue-500/20",
    },
    {
      title: "Instant WhatsApp Support",
      desc: "Direct access to real-time compliance updates via WhatsApp desk.",
      icon: MessageSquare,
      color: "text-teal-400",
      bg: "bg-teal-500/10",
      border: "border-teal-500/20",
    },
    {
      title: "100% Govt Compliance",
      desc: "Full adherence to Ministry of Corporate Affairs & GST Statutory rules.",
      icon: ShieldCheck,
      color: "text-indigo-400",
      bg: "bg-indigo-500/10",
      border: "border-indigo-500/20",
    },
    {
      title: "Transparent Pricing",
      desc: "Zero hidden professional charges or post-filing surprises.",
      icon: Eye,
      color: "text-purple-400",
      bg: "bg-purple-500/10",
      border: "border-purple-500/20",
    },
    {
      title: "Dedicated Account Manager",
      desc: "Personalized single point of contact from application to certificate issuance.",
      icon: UserCheck,
      color: "text-rose-400",
      bg: "bg-rose-500/10",
      border: "border-rose-500/20",
    },
  ];

  return (
    <section className="py-16 md:py-24 relative overflow-hidden bg-navy-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 px-3.5 py-1 text-xs font-bold text-emerald-400 uppercase tracking-widest">
            <Sparkles className="h-3.5 w-3.5" /> Built For Entrepreneurs
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white font-heading tracking-tight leading-tight">
            Why Choose <span className="text-emerald-400">RegistrationNetwork?</span>
          </h2>
          <p className="text-sm text-slate-400 font-sans leading-relaxed">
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
                className="rounded-3xl bg-slate-900/80 border border-slate-800 p-6 flex flex-col justify-between space-y-4 hover:border-emerald-500/40 transition-all group"
              >
                <div className={`h-12 w-12 rounded-2xl ${pillar.bg} border ${pillar.border} ${pillar.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                  <Icon className="h-6 w-6" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-base font-extrabold text-white font-heading group-hover:text-emerald-400 transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed font-sans">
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
