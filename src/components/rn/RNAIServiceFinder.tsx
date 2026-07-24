"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Search,
  ArrowRight,
  Clock,
  FileCheck,
  MessageSquare,
  Calendar,
  ExternalLink,
  ChevronRight,
  CheckCircle2,
} from "lucide-react";
import { STATIC_SERVICES } from "@/config/services";
import { ServiceItem } from "@/types";

// Intent mapping dictionary for natural language processing
const INTENT_MAPPINGS: { keywords: string[]; serviceIds: string[]; reasoning: string }[] = [
  {
    keywords: ["startup", "register my startup", "incorporate", "company", "private limited", "pvt ltd", "business entity"],
    serviceIds: ["pvt-ltd", "llp", "opc", "startup-india"],
    reasoning: "Recommended legal structures & DPIIT startup status for high-growth ventures.",
  },
  {
    keywords: ["gst", "gst registration", "tax id", "goods and service tax", "gst return"],
    serviceIds: ["gst-registration", "gst-returns"],
    reasoning: "Essential tax registration required for commercial sales, invoicing & GST input credit.",
  },
  {
    keywords: ["gem", "government e-marketplace", "sell to govt", "tenders"],
    serviceIds: ["gem-registration"],
    reasoning: "GeM registration enables selling products & services directly to Indian Govt departments.",
  },
  {
    keywords: ["fssai", "food", "restaurant", "cloud kitchen", "cafe", "food business", "eating"],
    serviceIds: ["fssai"],
    reasoning: "Mandatory food safety license & registration required by FSSAI for food businesses.",
  },
  {
    keywords: ["trademark", "brand", "logo", "copyright", "ip", "protect brand"],
    serviceIds: ["trademark"],
    reasoning: "Legal protection for your brand name, logo (™) and intellectual property rights.",
  },
  {
    keywords: ["compliance", "annual", "roc", "mca", "filing", "audit", "director"],
    serviceIds: ["roc-filing", "accounting"],
    reasoning: "Mandatory annual statutory compliance & MCA filings to avoid heavy penalty fines.",
  },
  {
    keywords: ["legal", "document", "contract", "agreement", "deed", "terms"],
    serviceIds: ["legal-drafting"],
    reasoning: "Custom legal drafting for partnership deeds, co-founder agreements & NDAs.",
  },
  {
    keywords: ["iec", "import", "export", "import export code", "customs", "foreign trade"],
    serviceIds: ["iec"],
    reasoning: "10-digit Import Export Code issued by DGFT for international trade & clearance.",
  },
  {
    keywords: ["msme", "udyam", "small business", "subsidy", "loan"],
    serviceIds: ["msme-udyam"],
    reasoning: "Government MSME Udyam certificate for priority banking loans & govt subsidies.",
  },
];

interface RNAIServiceFinderProps {
  onSelectService?: (service: ServiceItem) => void;
  onOpenConsultation?: (serviceName?: string) => void;
  placeholder?: string;
  autoFocus?: boolean;
}

export default function RNAIServiceFinder({
  onOpenConsultation,
  placeholder = "Describe what you need (e.g. 'I want to register my restaurant' or 'I need GST')",
  autoFocus = false,
}: RNAIServiceFinderProps) {
  const [query, setQuery] = useState("");

  // Natural language query matcher
  const searchResults = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return [];

    // 1. Check intent dictionary
    let matchedServiceIds: string[] = [];
    let matchedReasoning = "";

    for (const intent of INTENT_MAPPINGS) {
      if (intent.keywords.some((k) => trimmed.includes(k) || k.includes(trimmed))) {
        matchedServiceIds.push(...intent.serviceIds);
        if (!matchedReasoning) matchedReasoning = intent.reasoning;
      }
    }

    // 2. Direct string & keyword matching in STATIC_SERVICES
    const directMatches = STATIC_SERVICES.filter(
      (s) =>
        s.title.toLowerCase().includes(trimmed) ||
        s.description.toLowerCase().includes(trimmed) ||
        s.categoryId.toLowerCase().includes(trimmed) ||
        s.benefits.some((b) => b.toLowerCase().includes(trimmed))
    );

    // Merge matched IDs
    const finalServicesMap = new Map<string, { service: ServiceItem; reasoning?: string }>();

    // Add intent matched first
    matchedServiceIds.forEach((id) => {
      const s = STATIC_SERVICES.find((serv) => serv.id === id || serv.slug === id);
      if (s && !finalServicesMap.has(s.id)) {
        finalServicesMap.set(s.id, { service: s, reasoning: matchedReasoning });
      }
    });

    // Add direct matches
    directMatches.forEach((s) => {
      if (!finalServicesMap.has(s.id)) {
        finalServicesMap.set(s.id, {
          service: s,
          reasoning: `Matches query keyword "${trimmed}"`,
        });
      }
    });

    return Array.from(finalServicesMap.values());
  }, [query]);

  // Suggested quick intent prompts
  const samplePrompts = [
    "I want to register my startup",
    "I need GST for my business",
    "I want FSSAI for my restaurant",
    "I want trademark registration",
    "I want to sell on GeM",
    "I need Import Export Code (IEC)",
  ];

  const handleWhatsAppPricing = (serviceName: string) => {
    const text = encodeURIComponent(
      `Hello RegistrationNetwork team, I want pricing & guidance for ${serviceName}. Please share details.`
    );
    window.open(`https://wa.me/919876501234?text=${text}`, "_blank");
  };

  return (
    <div className="w-full space-y-4">
      {/* Search Input Box */}
      <div className="relative">
        <div className="relative flex items-center rounded-2xl bg-navy-900/90 border border-slate-800 focus-within:border-emerald-500/80 focus-within:ring-2 focus-within:ring-emerald-500/20 shadow-2xl transition-all overflow-hidden">
          <div className="flex items-center pl-4 text-emerald-400">
            <Sparkles className="h-5 w-5 animate-pulse" />
          </div>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={placeholder}
            autoFocus={autoFocus}
            className="w-full bg-transparent py-4 pl-3 pr-10 text-sm md:text-base text-white placeholder-slate-400 focus:outline-none font-sans"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="pr-4 text-xs text-slate-400 hover:text-white font-bold"
            >
              CLEAR
            </button>
          )}
        </div>
      </div>

      {/* Suggested Quick Intents (Shown when query is empty) */}
      {!query && (
        <div className="space-y-2">
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
            <Sparkles className="h-3 w-3 text-emerald-400" /> Or try asking our AI Assistant:
          </p>
          <div className="flex flex-wrap gap-2">
            {samplePrompts.map((prompt) => (
              <button
                key={prompt}
                onClick={() => setQuery(prompt)}
                className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-slate-800/80 text-slate-300 hover:text-emerald-400 transition-all cursor-pointer flex items-center gap-1.5"
              >
                <span>{prompt}</span>
                <ChevronRight className="h-3 w-3 text-slate-500" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Real-time AI Search Results */}
      <AnimatePresence>
        {query && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="space-y-4 pt-2"
          >
            {/* Header Status */}
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
              <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4" /> AI Found {searchResults.length} Relevant Service{searchResults.length === 1 ? "" : "s"}
              </span>
              <span className="text-[10px] text-slate-400 uppercase tracking-wider">
                Instant NLP Search
              </span>
            </div>

            {/* Results Grid */}
            {searchResults.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[500px] overflow-y-auto pr-1">
                {searchResults.map(({ service, reasoning }) => (
                  <motion.div
                    key={service.id}
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="rounded-2xl bg-slate-900/90 border border-slate-800 p-5 hover:border-emerald-500/40 transition-all flex flex-col justify-between space-y-4 group"
                  >
                    <div className="space-y-2.5">
                      {reasoning && (
                        <div className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-full">
                          <Sparkles className="h-2.5 w-2.5" /> {reasoning}
                        </div>
                      )}
                      <h4 className="text-base font-extrabold text-white font-heading group-hover:text-emerald-400 transition-colors">
                        {service.title}
                      </h4>
                      <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                        {service.description}
                      </p>

                      {/* Timeline & Document Stats */}
                      <div className="flex flex-wrap items-center gap-4 text-[11px] text-slate-400 pt-1">
                        <span className="flex items-center gap-1 text-emerald-400 font-semibold">
                          <Clock className="h-3.5 w-3.5" /> {service.processingTime}
                        </span>
                        <span className="flex items-center gap-1 font-semibold text-slate-300">
                          <FileCheck className="h-3.5 w-3.5 text-blue-400" /> {service.documentsRequired?.length || 4} Required Docs
                        </span>
                      </div>
                    </div>

                    {/* 3 Required Action Buttons */}
                    <div className="pt-2 border-t border-slate-800/80 grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <Link
                        href={`/services/${service.slug}`}
                        className="w-full py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-[11px] flex items-center justify-center gap-1 transition-all text-center"
                      >
                        Learn More <ArrowRight className="h-3 w-3" />
                      </Link>

                      <button
                        onClick={() => handleWhatsAppPricing(service.title)}
                        className="w-full py-2 px-3 rounded-xl bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-500/30 text-emerald-300 font-bold text-[11px] flex items-center justify-center gap-1 transition-all cursor-pointer text-center"
                      >
                        <MessageSquare className="h-3 w-3 text-emerald-400" /> WhatsApp
                      </button>

                      <button
                        onClick={() => {
                          if (onOpenConsultation) {
                            onOpenConsultation(service.title);
                          } else {
                            const el = document.getElementById("lead-gen") || document.getElementById("contact");
                            if (el) el.scrollIntoView({ behavior: "smooth" });
                          }
                        }}
                        className="w-full py-2 px-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-bold text-[11px] flex items-center justify-center gap-1 transition-all cursor-pointer text-center shadow-md shadow-emerald-500/10"
                      >
                        <Calendar className="h-3 w-3" /> Book Free
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl bg-slate-900/60 border border-slate-800 p-8 text-center space-y-3">
                <p className="text-sm font-semibold text-slate-300">
                  No exact match found for &quot;{query}&quot;
                </p>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  Our legal experts can process custom incorporation, compliance, or licenses for your business.
                </p>
                <button
                  onClick={() => handleWhatsAppPricing(`Custom Inquiry: ${query}`)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500 text-navy-950 font-bold text-xs hover:bg-emerald-400 transition-all cursor-pointer mt-2"
                >
                  <MessageSquare className="h-4 w-4" /> Ask Expert on WhatsApp
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
