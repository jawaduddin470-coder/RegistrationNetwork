import React from "react";
import { cn } from "@/utils";

interface RNBadgeProps {
  variant?: "emerald" | "navy" | "warning" | "error" | "neutral";
  children: React.ReactNode;
  className?: string;
}

export default function RNBadge({
  variant = "neutral",
  children,
  className,
}: RNBadgeProps) {
  const styles = {
    emerald: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 border-emerald-100 dark:border-emerald-900/30",
    navy: "bg-navy-50 text-navy-800 dark:bg-navy-900/40 dark:text-navy-300 border-navy-100 dark:border-navy-800/30",
    warning: "bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400 border-amber-100 dark:border-amber-900/30",
    error: "bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-400 border-red-100 dark:border-red-900/30",
    neutral: "bg-slate-50 text-slate-600 dark:bg-slate-900/40 dark:text-slate-400 border-slate-100 dark:border-slate-800/30",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] md:text-xs font-semibold tracking-wide uppercase",
        styles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
