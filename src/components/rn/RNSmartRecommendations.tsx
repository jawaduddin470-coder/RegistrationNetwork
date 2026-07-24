"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, Clock, MessageSquare } from "lucide-react";
import { STATIC_SERVICES } from "@/config/services";

interface RNSmartRecommendationsProps {
  currentServiceSlug: string;
}

export default function RNSmartRecommendations({
  currentServiceSlug,
}: RNSmartRecommendationsProps) {
  // Recommend complementary services based on current service
  const relatedServices = STATIC_SERVICES.filter((s) => s.slug !== currentServiceSlug).slice(0, 3);

  if (relatedServices.length === 0) return null;

  return (
    <div className="rounded-3xl bg-white border border-slate-200 p-6 md:p-8 space-y-6 shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 uppercase tracking-widest">
            <Sparkles className="h-3 w-3 text-emerald-600" /> Recommended Add-ons
          </span>
          <h3 className="text-xl font-extrabold text-slate-900 font-heading mt-0.5">
            Complementary Business Filings
          </h3>
        </div>
        <p className="text-xs text-slate-600 font-sans">
          92% of founders pair these services together for complete statutory compliance.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {relatedServices.map((service) => (
          <div
            key={service.id}
            className="rounded-2xl bg-slate-50 border border-slate-200 p-5 flex flex-col justify-between space-y-4 hover:border-emerald-300 hover:bg-white transition-all group shadow-2xs"
          >
            <div className="space-y-2">
              <h4 className="text-base font-extrabold text-slate-900 font-heading group-hover:text-emerald-600 transition-colors">
                {service.title}
              </h4>
              <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed font-sans">
                {service.description}
              </p>
              <div className="flex items-center gap-3 text-[11px] text-slate-500 pt-1">
                <span className="text-emerald-700 font-semibold flex items-center gap-1">
                  <Clock className="h-3 w-3 text-emerald-600" /> {service.processingTime}
                </span>
              </div>
            </div>

            <Link
              href={`/services/${service.slug}`}
              className="w-full py-2.5 px-4 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-900 font-bold text-xs flex items-center justify-between transition-all"
            >
              <span>Explore Add-on</span>
              <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform text-emerald-600" />
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
