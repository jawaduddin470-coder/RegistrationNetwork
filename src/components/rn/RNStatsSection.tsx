"use client";

import React from "react";
import { motion } from "framer-motion";
import { Building2, Award, Clock, FileCheck } from "lucide-react";

export default function RNStatsSection() {
  const stats = [
    {
      label: "Businesses Served",
      value: "5,000+",
      desc: "Private Ltd, LLPs & MSMEs incorporated nationwide",
      icon: Building2,
      color: "text-emerald-600",
    },
    {
      label: "Filing Success Rate",
      value: "99%",
      desc: "First-time Approval across MCA & GST portals",
      icon: Award,
      color: "text-blue-600",
    },
    {
      label: "Average Response Time",
      value: "24 Hours",
      desc: "Instant CA consultation & document validation",
      icon: Clock,
      color: "text-amber-600",
    },
    {
      label: "Business Services",
      value: "50+",
      desc: "End-to-end legal, tax, trademark & ROC compliance",
      icon: FileCheck,
      color: "text-purple-600",
    },
  ];

  return (
    <section className="py-12 border-y border-slate-200 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="space-y-2 text-center sm:text-left p-4 rounded-2xl bg-slate-50 border border-slate-200 shadow-2xs"
              >
                <div className="flex items-center justify-center sm:justify-start gap-2">
                  <Icon className={`h-5 w-5 ${stat.color}`} />
                  <span className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 font-heading tracking-tight">
                    {stat.value}
                  </span>
                </div>
                <p className="text-xs font-bold text-slate-800 font-heading">
                  {stat.label}
                </p>
                <p className="text-[11px] text-slate-600 leading-relaxed font-sans">
                  {stat.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
