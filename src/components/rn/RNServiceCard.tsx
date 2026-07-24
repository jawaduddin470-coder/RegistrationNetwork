"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, LucideIcon, Clock } from "lucide-react";
import RNCard from "./RNCard";
import RNBadge from "./RNBadge";
import { ServiceItem } from "@/types";

interface RNServiceCardProps {
  title?: string;
  description?: string;
  slug?: string;
  price?: number;
  timeline?: string;
  icon?: LucideIcon;
  service?: ServiceItem;
  className?: string;
}

export default function RNServiceCard({
  title,
  description,
  slug,
  price,
  timeline,
  icon: IconComponent,
  service,
  className,
}: RNServiceCardProps) {
  const cardTitle = service?.title || title || "";
  const cardDesc = service?.description || description || "";
  const cardSlug = service?.slug || slug || "";
  const cardPrice = service?.pricingPlans?.[0]?.price || price || 4999;
  const cardTimeline = service?.processingTime || timeline || "3-5 Days";

  return (
    <RNCard className={className}>
      <div className="flex flex-col h-full justify-between min-h-[220px] p-1">
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            {IconComponent && (
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <IconComponent className="h-5 w-5" />
              </span>
            )}
            <RNBadge variant="emerald">{cardTimeline}</RNBadge>
          </div>

          <div className="space-y-2">
            <h3 className="text-base font-extrabold text-white font-heading leading-snug">
              {cardTitle}
            </h3>
            <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed font-sans">
              {cardDesc}
            </p>
          </div>
        </div>

        <div className="border-t border-slate-800/80 pt-4 mt-4 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">
              Package Starts
            </span>
            <span className="text-sm font-black text-emerald-400 font-heading">
              ₹{cardPrice.toLocaleString("en-IN")}
            </span>
          </div>

          <Link
            href={`/services/${cardSlug}`}
            className="inline-flex items-center gap-1 text-xs font-bold text-white hover:text-emerald-400 transition-colors"
          >
            <span>Details</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </RNCard>
  );
}
