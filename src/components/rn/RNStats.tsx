import React from "react";
import { ShieldCheck, Award, ThumbsUp, Timer } from "lucide-react";

export default function RNStats() {
  const stats = [
    {
      value: "10,000+",
      label: "Startups Registered",
      description: "Indian entities incorporated across 28 states.",
      icon: Award,
    },
    {
      value: "7.2 Days",
      label: "Average Setup Time",
      description: "Quick name checks and incorporation filings.",
      icon: Timer,
    },
    {
      value: "99.4%",
      label: "Filing Accuracy",
      description: "Error-free submissions reviewed by specialists.",
      icon: ShieldCheck,
    },
    {
      value: "4.9/5",
      label: "Client Rating",
      description: "Top-rated by founders on Google reviews.",
      icon: ThumbsUp,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat, idx) => {
        const Icon = stat.icon;
        return (
          <div
            key={idx}
            className="rounded-2xl border border-navy-100 bg-white p-6 transition-premium hover:border-emerald-500/20 dark:border-navy-900 dark:bg-navy-950/40 glass-effect"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-500 border border-emerald-100 dark:border-emerald-900/10">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <span className="block text-2xl font-extrabold tracking-tight text-navy-950 dark:text-white font-heading">
                  {stat.value}
                </span>
                <span className="block text-xs font-bold text-slate-400 mt-0.5">
                  {stat.label}
                </span>
              </div>
            </div>
            <p className="mt-4 text-xs text-slate-400 leading-relaxed font-sans border-t border-slate-50 dark:border-navy-900/50 pt-3">
              {stat.description}
            </p>
          </div>
        );
      })}
    </div>
  );
}
