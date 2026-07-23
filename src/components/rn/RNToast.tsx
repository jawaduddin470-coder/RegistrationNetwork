"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, AlertTriangle, AlertCircle, Info, X } from "lucide-react";
import { cn } from "@/utils";

export interface ToastItem {
  id: string;
  title: string;
  message?: string;
  type?: "success" | "warning" | "error" | "info";
  duration?: number;
}

interface RNToastProps extends ToastItem {
  onClose: (id: string) => void;
}

export default function RNToast({
  id,
  title,
  message,
  type = "info",
  duration = 4000,
  onClose,
}: RNToastProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose(id);
    }, duration);
    return () => clearTimeout(timer);
  }, [id, duration, onClose]);

  const icons = {
    success: <CheckCircle2 className="h-5 w-5 text-emerald-500" />,
    warning: <AlertTriangle className="h-5 w-5 text-amber-500" />,
    error: <AlertCircle className="h-5 w-5 text-red-500" />,
    info: <Info className="h-5 w-5 text-blue-500" />,
  };

  const borders = {
    success: "border-emerald-500/20",
    warning: "border-amber-500/20",
    error: "border-red-500/20",
    info: "border-blue-500/20",
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 15, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -15, scale: 0.95 }}
      transition={{ type: "spring", stiffness: 350, damping: 30 }}
      className={cn(
        "flex w-full max-w-sm gap-3 rounded-2xl border bg-white p-4 shadow-xl dark:bg-navy-950/95 glass-effect text-navy-950 dark:text-white pointer-events-auto",
        borders[type]
      )}
    >
      <span className="flex-shrink-0 mt-0.5">{icons[type]}</span>
      <div className="flex-grow space-y-0.5">
        <h4 className="text-xs font-bold font-heading">{title}</h4>
        {message && (
          <p className="text-[10px] text-slate-400 leading-relaxed">{message}</p>
        )}
      </div>
      <button
        onClick={() => onClose(id)}
        className="flex-shrink-0 self-start p-0.5 text-slate-400 hover:text-slate-600 dark:hover:text-white cursor-pointer transition-premium"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </motion.div>
  );
}
