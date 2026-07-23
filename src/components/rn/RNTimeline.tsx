"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, Calendar, ArrowRight, Zap, Target, Flame } from "lucide-react";
import Link from "next/link";
import RNButton from "./RNButton";

interface PhaseDetail {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: any;
  steps: {
    title: string;
    description: string;
    timeline: string;
  }[];
}

export default function RNTimeline() {
  const [activeTab, setActiveTab] = useState<string>("start");

  const phases: PhaseDetail[] = [
    {
      id: "start",
      title: "1. Start",
      subtitle: "Corporate Incorporation",
      description: "Establish your legal entity foundation to formalize ownership, protect founders with limited liability, and get ready to raise capital.",
      icon: Zap,
      steps: [
        {
          title: "Select Business Entity type",
          description: "Choose Private Limited, LLP, OPC, or Partnership depending on fundraising goals.",
          timeline: "Day 1",
        },
        {
          title: "DSC & DIN Applications",
          description: "Get Digital Signatures and Director Identification Numbers for all key founders.",
          timeline: "Day 2-3",
        },
        {
          title: "Name Approval (RUN)",
          description: "Reserve your company name with the Ministry of Corporate Affairs (MCA).",
          timeline: "Day 4-6",
        },
        {
          title: "Incorporation Filing (SPICe+)",
          description: "Final submission of MoA, AoA, and PAN/TAN allocations.",
          timeline: "Day 7-10",
        },
      ],
    },
    {
      id: "build",
      title: "2. Build",
      subtitle: "Operational Readiness",
      description: "Get tax-compliant, protect intellectual assets, acquire business licenses, and open business bank accounts to begin billing customers.",
      icon: Target,
      steps: [
        {
          title: "GST Registration",
          description: "Required to invoice clients and claim input credit offsets.",
          timeline: "Day 2-4",
        },
        {
          title: "Corporate Bank Account Setup",
          description: "Coordinate with partner banks (HDFC, ICICI, etc.) for instant account activation.",
          timeline: "Day 4-5",
        },
        {
          title: "Trademark Filing (™)",
          description: "Register your brand name and logo class to prevent duplication.",
          timeline: "Day 6",
        },
        {
          title: "MSME & IEC Certification",
          description: "Gain subsidies and Import/Export licenses if shipping across borders.",
          timeline: "Day 7-8",
        },
      ],
    },
    {
      id: "grow",
      title: "3. Grow",
      subtitle: "Continuous Compliance",
      description: "Ensure error-free annual corporate compliance, ROC filings, director checks, and monthly tax fillings to stay inspection-ready.",
      icon: Flame,
      steps: [
        {
          title: "Commencement of Business",
          description: "File MCA Form INC-20A within 180 days of incorporation.",
          timeline: "Month 1-6",
        },
        {
          title: "Monthly GSTR Filings",
          description: "Submit sales records (GSTR-1) and claim credits (GSTR-3B).",
          timeline: "Monthly",
        },
        {
          title: "Director KYC Filing",
          description: "Annual validation of Director credentials via Form DIR-3 KYC.",
          timeline: "Annually (Sept)",
        },
        {
          title: "ROC Audits & Income Tax",
          description: "Draft balance sheet statements and submit corporate income returns.",
          timeline: "Annually",
        },
      ],
    },
  ];

  const currentPhase = phases.find((p) => p.id === activeTab) || phases[0];

  return (
    <div className="w-full">
      {/* Tab Triggers */}
      <div className="flex justify-center border-b border-navy-100 dark:border-navy-900 mb-12">
        <div className="flex gap-2 p-1.5 rounded-2xl bg-navy-50/50 dark:bg-navy-950/40 glass-effect border border-navy-100/50 dark:border-navy-900/30">
          {phases.map((phase) => {
            const Icon = phase.icon;
            const isActive = activeTab === phase.id;
            return (
              <button
                key={phase.id}
                onClick={() => setActiveTab(phase.id)}
                className={`relative flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-premium cursor-pointer ${
                  isActive ? "text-navy-950 dark:text-white" : "text-slate-400 hover:text-slate-600"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-timeline-tab"
                    className="absolute inset-0 z-0 rounded-xl bg-white shadow-sm dark:bg-navy-900"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <Icon className={`relative z-10 h-4 w-4 ${isActive ? "text-emerald-500" : "text-slate-400"}`} />
                <span className="relative z-10">{phase.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start"
        >
          {/* Phase Summary card */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-500 border border-emerald-100 dark:border-emerald-900/20">
              {React.createElement(currentPhase.icon, { className: "h-6 w-6" })}
            </div>
            
            <div>
              <span className="text-xs font-bold text-emerald-500 uppercase tracking-widest">{currentPhase.subtitle}</span>
              <h3 className="text-2xl font-extrabold tracking-tight mt-1 text-navy-950 dark:text-white font-heading">
                {currentPhase.title.split(". ")[1]} Your Venture
              </h3>
              <p className="mt-4 text-sm text-slate-400 leading-relaxed font-sans">
                {currentPhase.description}
              </p>
            </div>

            <div className="pt-4">
              <Link href="/auth/login">
                <RNButton variant="emerald" className="gap-2 group">
                  Begin Journey <ArrowRight className="h-4 w-4 transition-premium group-hover:translate-x-1" />
                </RNButton>
              </Link>
            </div>
          </div>

          {/* Phase steps checklist */}
          <div className="lg:col-span-3 space-y-4">
            <div className="relative border-l border-navy-100 dark:border-navy-900 pl-6 ml-4 space-y-8">
              {currentPhase.steps.map((step, idx) => (
                <div key={idx} className="relative group">
                  {/* Bullet */}
                  <span className="absolute -left-[31px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-white border-2 border-emerald-500 dark:bg-navy-950 group-hover:scale-110 transition-premium">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  </span>
                  
                  {/* Step content */}
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <h4 className="text-sm md:text-base font-bold text-navy-950 dark:text-white group-hover:text-emerald-500 transition-premium">
                        {step.title}
                      </h4>
                      <span className="inline-flex items-center gap-1 rounded-full bg-navy-50 dark:bg-navy-900/60 border border-navy-100 dark:border-navy-800 px-2 py-0.5 text-[10px] font-semibold text-slate-400">
                        <Calendar className="h-3 w-3" /> {step.timeline}
                      </span>
                    </div>
                    <p className="mt-1 text-xs md:text-sm text-slate-400 leading-relaxed font-sans">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
