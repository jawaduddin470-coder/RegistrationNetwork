"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  MessageSquare,
  FileCheck2,
  ShieldCheck,
  Send,
  Award,
  Download,
  ArrowRight,
} from "lucide-react";

interface TimelineStep {
  stepNumber: number;
  title: string;
  description: string;
  icon: any;
}

export default function RNProcessTimeline() {
  const steps: TimelineStep[] = [
    {
      stepNumber: 1,
      title: "Consultation",
      description: "Discuss business goals & select appropriate filing category with our Chartered Accountant.",
      icon: MessageSquare,
    },
    {
      stepNumber: 2,
      title: "Document Collection",
      description: "Upload soft copies of identity proof, registered office address & photos to your vault.",
      icon: FileCheck2,
    },
    {
      stepNumber: 3,
      title: "Verification",
      description: "Legal experts verify documents, prepare MoA/AoA drafts & generate Digital Signature (DSC).",
      icon: ShieldCheck,
    },
    {
      stepNumber: 4,
      title: "Government Filing",
      description: "Application submitted to MCA/GST/FSSAI portal with DIN & name approval reservation.",
      icon: Send,
    },
    {
      stepNumber: 5,
      title: "Approval",
      description: "Government authorities review, process & grant official statutory registration.",
      icon: Award,
    },
    {
      stepNumber: 6,
      title: "Certificate Delivery",
      description: "Official Incorporation Certificate, PAN, TAN & GST details delivered to dashboard.",
      icon: Download,
    },
  ];

  return (
    <div className="rounded-3xl bg-white border border-slate-200 p-6 md:p-10 space-y-8 shadow-xs">
      <div className="text-center space-y-2 max-w-2xl mx-auto">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3.5 py-1 text-xs font-bold text-emerald-700 uppercase tracking-widest">
          End-to-End Workflow
        </span>
        <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 font-heading">
          Transparent 6-Step Registration Process
        </h3>
        <p className="text-xs text-slate-600 font-sans">
          Real-time tracking available on your dashboard at every stage of government approval.
        </p>
      </div>

      {/* Grid Timeline */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative">
        {steps.map((step, index) => {
          const Icon = step.icon;
          return (
            <motion.div
              key={step.stepNumber}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="rounded-2xl bg-slate-50 border border-slate-200 p-6 relative flex flex-col justify-between space-y-4 hover:border-emerald-300 hover:bg-white hover:shadow-sm transition-all group"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 font-black text-sm font-heading">
                  0{step.stepNumber}
                </span>
                <div className="h-10 w-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-500 group-hover:text-emerald-600 transition-colors">
                  <Icon className="h-5 w-5" />
                </div>
              </div>

              <div className="space-y-1.5">
                <h4 className="text-base font-extrabold text-slate-900 font-heading group-hover:text-emerald-600 transition-colors">
                  {step.title}
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed font-sans">
                  {step.description}
                </p>
              </div>

              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-10 text-slate-300">
                  <ArrowRight className="h-4 w-4" />
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
