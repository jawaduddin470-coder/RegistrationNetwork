"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Building2,
  FileCheck,
  Scale,
  CalendarRange,
  ArrowRight,
  Sparkles,
  ChevronRight,
  MessageSquare,
} from "lucide-react";

interface RNMegaMenuProps {
  onItemClick?: () => void;
}

export default function RNMegaMenu({ onItemClick }: RNMegaMenuProps) {
  const categories = [
    {
      title: "Business Registration",
      icon: Building2,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
      border: "border-emerald-200",
      items: [
        { name: "Private Limited Company", slug: "pvt-ltd", desc: "Standard structure for equity funding" },
        { name: "Limited Liability Partnership (LLP)", slug: "llp", desc: "Low compliance for partner firms" },
        { name: "One Person Company (OPC)", slug: "opc", desc: "100% solo founder ownership" },
        { name: "Partnership Firm", slug: "partnership-firm", desc: "Traditional deed registration" },
        { name: "Proprietorship", slug: "proprietorship", desc: "Easiest setup for solo merchants" },
      ],
    },
    {
      title: "Licenses & Registrations",
      icon: FileCheck,
      color: "text-blue-600",
      bg: "bg-blue-50",
      border: "border-blue-200",
      items: [
        { name: "GST Registration", slug: "gst-registration", desc: "Mandatory tax registration for sales" },
        { name: "FSSAI Registration", slug: "fssai", desc: "Food safety license & Swiggy/Zomato listing" },
        { name: "Udyam / MSME Registration", slug: "msme-udyam", desc: "Govt subsidies & bank credit lines" },
        { name: "Import Export Code (IEC)", slug: "iec", desc: "Essential DGFT code for global trade" },
      ],
    },
    {
      title: "Legal & Intellectual Property",
      icon: Scale,
      color: "text-purple-600",
      bg: "bg-purple-50",
      border: "border-purple-200",
      items: [
        { name: "Trademark Registration", slug: "trademark", desc: "Protect brand name & logo rights (™)" },
        { name: "Legal Documentation & Advisory", slug: "legal-drafting", desc: "Custom contracts & legal advisory" },
        { name: "Founders' Agreement", slug: "founders-agreement", desc: "Equity vesting & co-founder terms" },
        { name: "Service Agreement", slug: "service-agreement", desc: "B2B client contracts & SLAs" },
        { name: "DPIIT Recognition", slug: "dpiit-recognition", desc: "3-year income tax exemption" },
        { name: "Startup India Registration", slug: "startup-india", desc: "Official Startup India profile" },
      ],
    },
    {
      title: "Compliance & Taxation",
      icon: CalendarRange,
      color: "text-amber-600",
      bg: "bg-amber-50",
      border: "border-amber-200",
      items: [
        { name: "GST Return Filing", slug: "gst-returns", desc: "Monthly & quarterly GSTR-1 / 3B" },
        { name: "Income Tax & Annual Compliances", slug: "income-tax-filing", desc: "Corporate ITR & Tax Audit" },
        { name: "ROC Annual Filing", slug: "roc-filing", desc: "MCA annual balance sheet & MGT-7" },
      ],
    },
    {
      title: "Additional Services",
      icon: Sparkles,
      color: "text-rose-600",
      bg: "bg-rose-50",
      border: "border-rose-200",
      items: [
        { name: "GeM Seller Onboarding", slug: "gem-registration", desc: "Sell products to Govt departments" },
        { name: "BIS & Hallmark Registration", slug: "bis-hallmark", desc: "Quality standards & hallmark" },
        { name: "Grant Application Support", slug: "grant-application", desc: "SISFS & Govt startup grants" },
        { name: "Trade & Labour License", slug: "trade-labour-license", desc: "Municipal shop permit" },
        { name: "Swiggy & Zomato Onboarding", slug: "swiggy-zomato-onboarding", desc: "Food startup delivery setup" },
      ],
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 8, scale: 0.98 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="absolute top-full left-1/2 -translate-x-1/2 w-[94vw] max-w-6xl mt-3 rounded-[24px] bg-white border border-slate-200 shadow-2xl p-6 md:p-8 z-50 overflow-hidden text-slate-900"
    >
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {categories.map((cat) => {
          const Icon = cat.icon;
          return (
            <div key={cat.title} className="space-y-3.5">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                <div className={`flex h-7 w-7 items-center justify-center rounded-lg ${cat.bg} border ${cat.border} ${cat.color}`}>
                  <Icon className="h-3.5 w-3.5" />
                </div>
                <h4 className="text-[11px] font-extrabold text-slate-900 font-heading tracking-tight uppercase">
                  {cat.title}
                </h4>
              </div>

              <div className="space-y-1">
                {cat.items.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/services/${item.slug}`}
                    onClick={onItemClick}
                    className="group block p-2 rounded-xl hover:bg-slate-50 transition-all border border-transparent hover:border-slate-100"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-800 group-hover:text-emerald-600 transition-colors">
                        {item.name}
                      </span>
                      <ChevronRight className="h-3 w-3 text-slate-400 group-hover:text-emerald-600 group-hover:translate-x-0.5 transition-all" />
                    </div>
                    <p className="text-[10px] text-slate-500 line-clamp-1 mt-0.5 font-sans">
                      {item.desc}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Banner */}
      <div className="relative z-10 mt-6 pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs text-slate-600">
          <Sparkles className="h-4 w-4 text-emerald-600 flex-shrink-0" />
          <span>Need custom business filing assistance? Get instant pricing & guidance on WhatsApp.</span>
        </div>
        <a
          href="https://wa.me/919876501234?text=Hello%20RegistrationNetwork!%20I%20need%20custom%20service%20pricing%20and%20consultation."
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-bold text-emerald-700 hover:text-emerald-800 bg-emerald-50 border border-emerald-200 px-3.5 py-1.5 rounded-xl flex items-center gap-1.5 transition-all flex-shrink-0"
        >
          <MessageSquare className="h-3.5 w-3.5 text-emerald-600" />
          Request Pricing on WhatsApp
        </a>
      </div>
    </motion.div>
  );
}
