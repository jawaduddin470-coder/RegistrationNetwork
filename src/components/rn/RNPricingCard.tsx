"use client";

import React from "react";
import { Check, ArrowRight } from "lucide-react";
import Link from "next/link";
import RNCard from "./RNCard";
import RNButton from "./RNButton";
import RNBadge from "./RNBadge";

interface RNPricingCardProps {
  name: string;
  price: string;
  description: string;
  features: string[];
  ctaLabel: string;
  ctaLink: string;
  popular?: boolean;
  className?: string;
}

export default function RNPricingCard({
  name,
  price,
  description,
  features,
  ctaLabel,
  ctaLink,
  popular = false,
  className,
}: RNPricingCardProps) {
  return (
    <RNCard
      className={
        popular 
          ? "border-2 border-emerald-500/30 p-6 flex flex-col justify-between" 
          : "border border-navy-100 dark:border-navy-900 p-6 flex flex-col justify-between"
      }
    >
      <div>
        <div className="flex justify-between items-start gap-4">
          <h3 className="font-bold text-navy-950 dark:text-white text-sm md:text-base font-heading">
            {name}
          </h3>
          {popular && <RNBadge variant="emerald">Popular</RNBadge>}
        </div>
        
        <div className="my-5">
          <span className="text-3xl font-black text-navy-950 dark:text-white font-heading">
            {price}
          </span>
          <span className="text-xs text-slate-400"> / One-time</span>
        </div>

        <p className="text-xs text-slate-400 mb-6 leading-relaxed">
          {description}
        </p>

        <ul className="space-y-3 border-t border-slate-50 dark:border-navy-900/50 pt-5 mb-8">
          {features.map((feature, idx) => (
            <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-400">
              <Check className="h-4 w-4 text-emerald-500 mt-0.5 flex-shrink-0" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      <Link href={ctaLink}>
        <RNButton variant={popular ? "emerald" : "primary"} className="w-full gap-1.5 text-xs md:text-sm">
          {ctaLabel} <ArrowRight className="h-4 w-4" />
        </RNButton>
      </Link>
    </RNCard>
  );
}
