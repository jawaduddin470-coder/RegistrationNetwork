"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/utils";

interface RNButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "emerald" | "dark";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
  loading?: boolean;
}

export default function RNButton({
  variant = "primary",
  size = "md",
  className,
  children,
  loading = false,
  disabled,
  ...props
}: RNButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center rounded-xl font-bold transition-all duration-200 cubic-bezier(0.16,1,0.3,1) focus:outline-none focus:ring-2 focus:ring-emerald-500/30 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none cursor-pointer select-none";

  const variants: Record<string, string> = {
    primary:
      "bg-slate-900 text-white hover:bg-slate-800 border border-transparent shadow-sm",
    secondary:
      "bg-slate-100 text-slate-900 hover:bg-slate-200 border border-transparent",
    outline:
      "bg-white text-slate-800 border border-slate-200 hover:bg-slate-50 hover:text-slate-900 shadow-sm",
    ghost: "bg-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-100",
    dark: "bg-slate-900 text-white hover:bg-slate-800 border border-transparent",
    emerald:
      "bg-emerald-500 text-slate-950 hover:bg-emerald-400 border border-transparent shadow-sm shadow-emerald-500/20 font-extrabold",
  };

  const sizes: Record<string, string> = {
    sm: "px-3.5 py-1.5 text-xs",
    md: "px-5 py-2.5 text-sm",
    lg: "px-7 py-3.5 text-base",
  };

  return (
    <motion.button
      whileHover={loading ? {} : { y: -1 }}
      whileTap={loading ? {} : { scale: 0.98 }}
      disabled={disabled || loading}
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...(props as any)}
    >
      {loading && (
        <svg
          className="animate-spin -ml-1 mr-2 h-3.5 w-3.5 text-current"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      )}
      {children}
    </motion.button>
  );
}
