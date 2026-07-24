"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, LucideIcon, Clock, MessageSquare } from "lucide-react";
import RNCard from "./RNCard";
import RNBadge from "./RNBadge";
import { ServiceItem } from "@/types";

interface RNServiceCardProps {
  title?: string;
  description?: string;
  slug?: string;
  timeline?: string;
  icon?: LucideIcon;
  service?: ServiceItem;
  className?: string;
}

export default function RNServiceCard({
  title,
  description,
  slug,
  timeline,
  icon: IconComponent,
  service,
  className,
}: RNServiceCardProps) {
  const cardTitle = service?.title || title || "";
  const cardDesc = service?.description || description || "";
  const cardSlug = service?.slug || slug || "";
  const cardTimeline = service?.processingTime || timeline || "3-5 Days";

  const handleWhatsApp = (e: React.MouseEvent) => {
    e.stopPropagation();
    const text = encodeURIComponent(
      `Hello RegistrationNetwork! I would like to request custom pricing and consultation for: ${cardTitle}`
    );
    window.open(`https://wa.me/919010588450?text=${text}`, "_blank");
  };

  return (
    <RNCard className={className}>
      <div className="flex flex-col h-full justify-between min-h-[220px] p-1">
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            {IconComponent && (
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-200">
                <IconComponent className="h-5 w-5" />
              </span>
            )}
            <RNBadge variant="emerald">{cardTimeline}</RNBadge>
          </div>

          <div className="space-y-2">
            <h3 className="text-base font-extrabold text-slate-900 font-heading leading-snug">
              {cardTitle}
            </h3>
            <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed font-sans">
              {cardDesc}
            </p>
          </div>
        </div>

        <div className="border-t border-slate-100 pt-4 mt-4 flex items-center justify-between gap-2">
          <button
            onClick={handleWhatsApp}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-[11px] font-bold text-emerald-800 transition-colors cursor-pointer"
          >
            <MessageSquare className="h-3 w-3 text-emerald-600" />
            Request Pricing
          </button>

          <Link
            href={`/services/${cardSlug}`}
            className="inline-flex items-center gap-1 text-xs font-bold text-slate-800 hover:text-emerald-600 transition-colors"
          >
            <span>Explore</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </RNCard>
  );
}
