"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Phone, MessageSquare, ShieldCheck, X, 
  Download, ArrowRight, Star, Clock, Gift, Award
} from "lucide-react";
import RNButton from "@/components/rn/RNButton";
import RNInput from "@/components/rn/RNInput";
import RNCard from "@/components/rn/RNCard";

export default function RNCROManager() {
  const [showExitIntent, setShowExitIntent] = useState(false);
  const [showWidget, setShowWidget] = useState(false);
  const [widgetOpen, setWidgetOpen] = useState(false);

  // Form states inside Exit Intent
  const [exitForm, setExitForm] = useState({ name: "", phone: "", email: "" });
  const [exitSubmitted, setExitSubmitted] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    // 1. Monitor scroll to display floating consultation widget
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowWidget(true);
      } else {
        setShowWidget(false);
      }
    };

    // 2. Desktop exit-intent detection
    const handleMouseLeave = (e: MouseEvent) => {
      // Trigger if cursor leaves top edge (e.clientY < 20)
      if (e.clientY < 20) {
        const exitShown = sessionStorage.getItem("regnet_exit_shown");
        if (!exitShown) {
          setShowExitIntent(true);
          sessionStorage.setItem("regnet_exit_shown", "true");
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  const handleExitSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!exitForm.phone || !exitForm.email) return;
    setExitSubmitted(true);
    setTimeout(() => {
      setShowExitIntent(false);
    }, 2000);
  };

  return (
    <>
      {/* 1. Scroll-Triggered Floating Consultation Widget */}
      <AnimatePresence>
        {showWidget && (
          <div className="fixed bottom-24 right-6 z-40 flex flex-col items-end gap-3">
            {/* Widget Card overlay */}
            <AnimatePresence>
              {widgetOpen && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 10 }}
                  className="w-72 rounded-2xl bg-white dark:bg-navy-950 border border-navy-100 dark:border-navy-900 p-5 shadow-2xl space-y-4"
                >
                  <div className="flex justify-between items-center border-b dark:border-navy-900 pb-3 mb-2">
                    <div>
                      <h4 className="font-bold text-xs text-navy-950 dark:text-white font-heading">Talk to a Legal Expert</h4>
                      <span className="block text-[8px] text-emerald-500 font-bold uppercase tracking-wider">Free 15-Min Consultation</span>
                    </div>
                    <button 
                      onClick={() => setWidgetOpen(false)}
                      className="text-slate-400 hover:text-navy-950 dark:hover:text-white cursor-pointer"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="space-y-2 text-[10px] text-slate-400 font-sans">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="h-4 w-4 text-emerald-500" />
                      <span>Verified corporate lawyers and CAs</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-emerald-500" />
                      <span>Instant callback within 10 minutes</span>
                    </div>
                  </div>

                  <div className="space-y-2 pt-2 border-t dark:border-navy-900">
                    <a 
                      href="tel:+919010588450"
                      className="rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 px-4 py-2.5 text-xs font-bold text-slate-700 transition-all flex items-center justify-center gap-1.5"
                    >
                      <Phone className="h-4 w-4 text-slate-600" /> Direct Call
                    </a>
                    <a 
                      href="https://wa.me/919010588450"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-center gap-2 rounded-xl border border-navy-200 dark:border-navy-800 text-xs font-bold text-slate-500 py-2.5 hover:bg-slate-50 dark:hover:bg-navy-900 cursor-pointer transition-premium"
                    >
                      <MessageSquare className="h-4 w-4 text-emerald-500" /> WhatsApp Chat
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Trigger Button */}
            <button
              onClick={() => setWidgetOpen(!widgetOpen)}
              className="flex items-center gap-2 bg-navy-950 text-white border border-slate-800 rounded-full py-2 px-4 shadow-lg hover:bg-slate-900 cursor-pointer transition-premium text-xs font-bold"
            >
              <Phone className="h-4 w-4 text-emerald-500 animate-pulse" />
              <span>Talk to Expert</span>
            </button>
          </div>
        )}
      </AnimatePresence>

      {/* 2. Desktop Exit-Intent Lead Modal */}
      <AnimatePresence>
        {showExitIntent && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/60 backdrop-blur-sm p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl dark:bg-navy-950 border dark:border-navy-900 space-y-6"
            >
              <div className="flex justify-between items-start border-b dark:border-navy-900 pb-4">
                <div className="flex gap-2.5 items-center">
                  <Gift className="h-5 w-5 text-emerald-500 animate-bounce" />
                  <div>
                    <h3 className="font-bold text-sm text-navy-950 dark:text-white font-heading">Wait! Grab Your Free Startup Kit</h3>
                    <span className="block text-[8px] text-slate-400 uppercase tracking-widest mt-0.5">Valued at ₹4,999 • Free Download</span>
                  </div>
                </div>
                <button 
                  onClick={() => setShowExitIntent(false)} 
                  className="text-slate-400 hover:text-navy-950 dark:hover:text-white cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {exitSubmitted ? (
                <div className="text-center py-8 space-y-4">
                  <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-emerald-50 text-emerald-500">
                    <ShieldCheck className="h-5 w-5" />
                  </span>
                  <div>
                    <h4 className="font-bold text-navy-950 dark:text-white font-heading">Filing Kit Dispatched</h4>
                    <p className="text-xs text-slate-400 mt-1">Download links sent to {exitForm.email}. Check inbox.</p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleExitSubmit} className="space-y-4">
                  <p className="text-xs text-slate-400 leading-relaxed font-sans">
                    Leave your contact details to download our **100% compliant Indian Corporate Law Checklist** and schedule a free callback with a CA.
                  </p>

                  <div className="space-y-3">
                    <RNInput
                      label="Your Email"
                      required
                      type="email"
                      placeholder="founder@spacex-india.co"
                      value={exitForm.email}
                      onChange={(e) => setExitForm({ ...exitForm, email: e.target.value })}
                    />
                    <RNInput
                      label="Phone Number"
                      required
                      type="tel"
                      placeholder="9876501234"
                      value={exitForm.phone}
                      onChange={(e) => setExitForm({ ...exitForm, phone: e.target.value })}
                    />
                  </div>

                  <RNButton type="submit" variant="emerald" className="w-full gap-2 text-xs font-bold uppercase tracking-wider">
                    <Download className="h-4.5 w-4.5" /> Download Toolkit
                  </RNButton>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
