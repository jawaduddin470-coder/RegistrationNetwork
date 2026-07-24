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
  ShieldCheck,
  Sparkles,
  ChevronRight,
  Coins,
  Calculator,
} from "lucide-react";
import { STATIC_CATEGORIES, STATIC_SERVICES } from "@/config/services";

interface RNMegaMenuProps {
  onItemClick?: () => void;
}

export default function RNMegaMenu({ onItemClick }: RNMegaMenuProps) {
  const categories = [
    {
      title: "Business Registration",
      icon: Building2,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
      border: "border-emerald-500/20",
      slug: "business-registration",
      items: [
        { name: "Private Limited Company", slug: "pvt-ltd", desc: "Most popular for high-growth startups" },
        { name: "Limited Liability Partnership (LLP)", slug: "llp", desc: "Ideal for partners & consultancy firms" },
        { name: "One Person Company (OPC)", slug: "opc", desc: "100% solo founder ownership structure" },
        { name: "Partnership Firm", slug: "partnership-firm", desc: "Simple registration for co-founders" },
      ],
    },
    {
      title: "Licenses & Registrations",
      icon: FileCheck,
      color: "text-blue-400",
      bg: "bg-blue-500/10",
      border: "border-blue-500/20",
      slug: "government-registrations",
      items: [
        { name: "GST Registration", slug: "gst-registration", desc: "Mandatory tax registration for sales" },
        { name: "FSSAI Food License", slug: "fssai", desc: "Required for restaurants & cloud kitchens" },
        { name: "Udyam MSME Certificate", slug: "msme-udyam", desc: "Govt subsidies & priority bank loans" },
        { name: "Import Export Code (IEC)", slug: "iec", desc: "Essential DGFT code for overseas trade" },
      ],
    },
    {
      title: "Legal & Intellectual Property",
      icon: Scale,
      color: "text-purple-400",
      bg: "bg-purple-500/10",
      border: "border-purple-500/20",
      slug: "trademark-ip",
      items: [
        { name: "Trademark Filing (™)", slug: "trademark", desc: "Protect your brand name & logo rights" },
        { name: "Legal Document Drafting", slug: "legal-drafting", desc: "Co-founder deeds, NDAs & Contracts" },
        { name: "Startup India DPIIT", slug: "startup-india", desc: "Tax exemption & govt seed funding" },
      ],
    },
    {
      title: "Compliance & Taxation",
      icon: CalendarRange,
      color: "text-amber-400",
      bg: "bg-amber-500/10",
      border: "border-amber-500/20",
      slug: "compliance",
      items: [
        { name: "ROC Annual Filing", slug: "roc-filing", desc: "MCA director logs & annual balance sheets" },
        { name: "GST Return Filing", slug: "gst-returns", desc: "Monthly & quarterly GSTR-1 / GSTR-3B" },
        { name: "Accounting & Virtual CFO", slug: "accounting", desc: "Outsourced financial bookkeeping" },
      ],
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.2 }}
      className="absolute top-full left-1/2 -translate-x-1/2 w-full max-w-6xl mt-2 rounded-3xl bg-navy-950 border border-slate-800/90 shadow-2xl p-6 md:p-8 z-50 overflow-hidden"
    >
      {/* Background ambient glows */}
      <div className="absolute top-0 right-0 h-64 w-64 rounded-full bg-emerald-500/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-blue-500/5 blur-3xl pointer-events-none" />

      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {categories.map((cat) => {
          const Icon = cat.icon;
          return (
            <div key={cat.title} className="space-y-4">
              <div className="flex items-center gap-2.5 border-b border-slate-800 pb-3">
                <div className={`flex h-8 w-8 items-center justify-center rounded-xl ${cat.bg} border ${cat.border} ${cat.color}`}>
                  <Icon className="h-4 w-4" />
                </div>
                <h4 className="text-sm font-black text-white font-heading tracking-tight">
                  {cat.title}
                </h4>
              </div>

              <div className="space-y-2">
                {cat.items.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/services/${item.slug}`}
                    onClick={onItemClick}
                    className="group block p-2.5 rounded-xl hover:bg-slate-900/90 transition-all border border-transparent hover:border-slate-800"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-200 group-hover:text-emerald-400 transition-colors">
                        {item.name}
                      </span>
                      <ChevronRight className="h-3 w-3 text-slate-600 group-hover:text-emerald-400 group-hover:translate-x-0.5 transition-all" />
                    </div>
                    <p className="text-[10px] text-slate-400 line-clamp-1 mt-0.5 font-sans">
                      {item.desc}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Mega Menu Footer Banner */}
      <div className="relative z-10 mt-6 pt-4 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <Sparkles className="h-4 w-4 text-emerald-400 flex-shrink-0" />
          <span>Need custom business filing assistance? Talk with our senior Chartered Accountants.</span>
        </div>
        <Link
          href="/services"
          onClick={onItemClick}
          className="text-xs font-bold text-emerald-400 hover:text-emerald-300 flex items-center gap-1 transition-colors flex-shrink-0"
        >
          View All 50+ Business Services <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </motion.div>
  );
}
