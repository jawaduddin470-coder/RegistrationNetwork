"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Command, Search, Sparkles } from "lucide-react";
import RNAIServiceFinder from "./RNAIServiceFinder";

interface RNGlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenConsultation?: (serviceName?: string) => void;
}

export default function RNGlobalSearchModal({
  isOpen,
  onClose,
  onOpenConsultation,
}: RNGlobalSearchModalProps) {
  // Lock scroll & handle ESC key / Cmd+K toggle
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (isOpen) onClose();
      }
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-0 sm:p-4 md:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-md"
          />

          {/* Modal Container — Fullscreen on mobile, modal on desktop */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.2 }}
            className="relative w-full h-full sm:h-auto sm:max-w-3xl rounded-none sm:rounded-3xl bg-white border-0 sm:border border-slate-200 p-5 sm:p-7 shadow-2xl z-10 flex flex-col justify-between overflow-y-auto max-h-screen sm:max-h-[90vh]"
          >
            {/* Top Bar */}
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div className="flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-600">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-extrabold text-slate-900 font-heading">
                      AI LegalTech Search Assistant
                    </h3>
                    <p className="text-[11px] text-slate-500 font-sans">
                      Search services, compliance requirements, or ask in natural language
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="hidden sm:inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2 py-1 text-[10px] font-bold text-slate-600 border border-slate-200">
                    <Command className="h-3 w-3" /> K
                  </span>
                  <button
                    onClick={onClose}
                    className="rounded-xl p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-800 transition-colors cursor-pointer"
                    aria-label="Close search"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {/* Embedded AI Service Finder */}
              <RNAIServiceFinder
                autoFocus={true}
                onOpenConsultation={(serviceName) => {
                  onClose();
                  if (onOpenConsultation) onOpenConsultation(serviceName);
                }}
              />
            </div>

            {/* Footer Notice */}
            <div className="pt-6 border-t border-slate-100 mt-6 flex items-center justify-between text-[11px] text-slate-500">
              <span className="flex items-center gap-1.5 font-medium">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                Powered by RegistrationNetwork NLP Assistant
              </span>
              <button
                onClick={onClose}
                className="text-emerald-700 font-bold hover:underline cursor-pointer"
              >
                Press ESC to close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
