"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, X, Send, ShieldAlert, ArrowUpRight } from "lucide-react";
import RNButton from "@/components/rn/RNButton";

export default function RNCopilotFloating() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [chatLog, setChatLog] = useState<Array<{ sender: "user" | "copilot"; text: string }>>([
    { sender: "copilot", text: "Hello! I am your AI Business Copilot. What business venture are you building today?" }
  ]);

  const handleChatSubmit = (e: React.FormEvent, customQuery?: string) => {
    if (e) e.preventDefault();
    const text = customQuery || query;
    if (!text) return;

    const newHistory = [...chatLog, { sender: "user", text } as const];
    setChatLog(newHistory);
    setQuery("");

    setTimeout(() => {
      let reply = "";
      const lower = text.toLowerCase();
      
      if (lower.includes("restaurant") || lower.includes("food")) {
        reply = "For food businesses, you require FSSAI licenses, Shop & Establishment clearances, and GST filings. I recommend our FSSAI Basic Setup (₹1,999).";
      } else if (lower.includes("gst")) {
        reply = "GST is mandatory for sales exceeding ₹20L/₹40L, or interstate cargo commerce. Our GST registration plan starts at ₹1,499.";
      } else if (lower.includes("pvt") || lower.includes("incorporate")) {
        reply = "IT and high-growth companies require Private Limited incorporation (₹5,999) to support VC equity distribution.";
      } else {
        reply = "I suggest initiating an Entity Advisor diagnostic test inside our full workspace to evaluate corporate options.";
      }

      setChatLog([...newHistory, { sender: "copilot", text: reply }]);
    }, 800);
  };

  return (
    <>
      {/* 1. Floating Circle Trigger Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500 text-navy-950 shadow-lg hover:bg-emerald-400 cursor-pointer transition-premium hover:-translate-y-0.5"
          aria-label="Ask AI Copilot"
        >
          <Sparkles className="h-5 w-5" />
        </button>
      </div>

      {/* 2. Slide-out Side Drawer Panel */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex justify-end">
            {/* Backdrop overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-navy-950/40 backdrop-blur-sm"
            />

            {/* Panel box */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 350, damping: 35 }}
              className="relative w-full max-w-sm bg-white dark:bg-navy-950 border-l border-navy-100 dark:border-navy-900 h-full flex flex-col justify-between p-6 shadow-xl"
            >
              <div>
                {/* Header */}
                <div className="flex justify-between items-center border-b dark:border-navy-900 pb-4 mb-4">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4.5 w-4.5 text-emerald-500" />
                    <div>
                      <h3 className="font-bold text-xs text-navy-950 dark:text-white font-heading">AI Business Copilot</h3>
                      <span className="block text-[8px] text-slate-400">Operations Companion</span>
                    </div>
                  </div>
                  <button 
                    onClick={() => setIsOpen(false)} 
                    className="text-slate-400 hover:text-navy-950 dark:hover:text-white cursor-pointer"
                  >
                    <X className="h-4.5 w-4.5" />
                  </button>
                </div>

                {/* Dialog text logs */}
                <div className="space-y-4 max-h-[50vh] overflow-y-auto pr-1">
                  {chatLog.map((msg, idx) => (
                    <div key={idx} className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}>
                      <span className="block text-[8px] text-slate-400 font-bold uppercase tracking-wider mb-0.5">
                        {msg.sender === "user" ? "You" : "Copilot"}
                      </span>
                      <div className={`p-3 text-[11px] leading-relaxed font-sans rounded-xl max-w-[240px] ${
                        msg.sender === "user"
                          ? "bg-emerald-500 text-navy-950 font-bold rounded-tr-none"
                          : "bg-slate-50 dark:bg-navy-900 text-navy-950 dark:text-slate-200 rounded-tl-none border dark:border-navy-800"
                      }`}>
                        {msg.text}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Footer controls */}
              <div className="space-y-4 pt-4 border-t dark:border-navy-900">
                {/* Shortcuts */}
                {chatLog.length === 1 && (
                  <div className="flex flex-col gap-1.5">
                    {[
                      { label: "I want to open a restaurant", query: "I want to open a restaurant" },
                      { label: "Difference between LLP and Pvt Ltd", query: "LLP vs Pvt Ltd" }
                    ].map((btn, idx) => (
                      <button
                        key={idx}
                        onClick={(e) => handleChatSubmit(e, btn.query)}
                        className="w-full text-left rounded-lg border border-navy-100 bg-white hover:border-emerald-500 hover:text-emerald-500 dark:border-navy-900 dark:bg-navy-950 text-[10px] text-slate-400 py-1.5 px-3 cursor-pointer transition-premium"
                      >
                        {btn.label}
                      </button>
                    ))}
                  </div>
                )}

                {/* Warning note */}
                <div className="flex gap-2 items-start text-[9px] text-slate-400 leading-normal bg-slate-50 dark:bg-navy-900/50 p-2.5 rounded-lg border dark:border-navy-900">
                  <ShieldAlert className="h-4 w-4 text-emerald-500 flex-shrink-0" />
                  <span>Guidance is informational. Check details with CAs before filing.</span>
                </div>

                {/* Open Full Workspace button */}
                <Link href="/copilot" onClick={() => setIsOpen(false)} className="block">
                  <RNButton variant="outline" className="w-full gap-1 text-[10px] font-bold uppercase py-2">
                    Open Full Workspace <ArrowUpRight className="h-3.5 w-3.5" />
                  </RNButton>
                </Link>

                {/* Chat input form */}
                <form onSubmit={handleChatSubmit} className="flex gap-2">
                  <input
                    type="text"
                    required
                    placeholder="Ask about GST or company types..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="flex-grow rounded-xl border border-navy-200 bg-white px-3 py-2 text-[11px] text-navy-950 focus:outline-none focus:border-emerald-500 dark:border-navy-800 dark:bg-navy-950 dark:text-white"
                  />
                  <button type="submit" className="rounded-xl bg-emerald-500 p-2 text-navy-950 hover:bg-emerald-400 cursor-pointer">
                    <Send className="h-3.5 w-3.5" />
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
