"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, LucideIcon } from "lucide-react";
import RNCard from "./RNCard";
import RNBadge from "./RNBadge";

interface RNServiceCardProps {
  title: string;
  description: string;
  slug: string;
  price: number;
  timeline: string;
  icon?: LucideIcon;
  className?: string;
}

export default function RNServiceCard({
  title,
  description,
  slug,
  price,
  timeline,
  icon: IconComponent,
  className,
}: RNServiceCardProps) {
  return (
    <RNCard className={className}>
      <div className="flex flex-col h-full justify-between min-h-[220px]">
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            {IconComponent && (
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-500 dark:bg-emerald-950/40">
                <IconComponent className="h-5 w-5" />
              </span>
            )}
            <RNBadge variant="emerald">{timeline}</RNBadge>
          </div>

          <div>
            <h3 className="text-base font-bold text-navy-950 dark:text-white font-heading hover:text-emerald-500 transition-premium">
              <Link href={`/services/${slug}`}>{title}</Link>
            </h3>
            <p className="mt-2 text-xs md:text-sm text-slate-400 leading-relaxed line-clamp-3">
              {description}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-slate-50 dark:border-navy-900/50 pt-4 mt-6">
          <div>
            <span className="block text-[9px] text-slate-400 font-bold uppercase tracking-wider">Starting from</span>
            <span className="text-sm font-extrabold text-navy-950 dark:text-white font-heading">
              ₹{price.toLocaleString("en-IN")}
            </span>
          </div>
          <Link href={`/services/${slug}`} className="group inline-flex items-center gap-1.5 text-xs font-bold text-emerald-500 hover:text-emerald-600">
            Learn More <ArrowRight className="h-3.5 w-3.5 transition-premium group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </RNCard>
  );
}
