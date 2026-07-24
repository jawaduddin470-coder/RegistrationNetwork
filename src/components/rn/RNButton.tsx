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
      "text-white border border-white/10 hover:bg-slate-700",
    secondary:
      "text-slate-300 border border-white/8 hover:border-white/15 hover:text-white",
    outline:
      "bg-transparent text-slate-300 border border-white/15 hover:border-emerald-500/50 hover:text-emerald-400",
    ghost: "bg-transparent text-slate-400 hover:text-white hover:bg-white/5",
    dark: "text-white border border-white/8 hover:border-white/15",
    emerald:
      "bg-emerald-500 text-[#0a0f1d] hover:bg-emerald-400 border border-transparent shadow-lg shadow-emerald-500/20 font-extrabold",
  };

  const variantStyles: Record<string, React.CSSProperties> = {
    primary: { background: "#1e293b" },
    secondary: { background: "rgba(255,255,255,0.05)" },
    outline: { background: "transparent" },
    ghost: { background: "transparent" },
    dark: { background: "rgba(255,255,255,0.04)" },
    emerald: {},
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
      style={variantStyles[variant]}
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
