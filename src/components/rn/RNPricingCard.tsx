"use client";

import React from "react";
import { Check, ArrowRight, MessageSquare } from "lucide-react";
import Link from "next/link";
import RNCard from "./RNCard";
import RNButton from "./RNButton";
import RNBadge from "./RNBadge";

interface RNPricingCardProps {
  name: string;
  price?: string;
  description: string;
  features: string[];
  ctaLabel?: string;
  ctaLink?: string;
  popular?: boolean;
  className?: string;
}

export default function RNPricingCard({
  name,
  description,
  features,
  ctaLabel = "Request Pricing on WhatsApp",
  ctaLink = "https://wa.me/919876501234",
  popular = false,
  className,
}: RNPricingCardProps) {
  const handleWhatsApp = () => {
    const text = encodeURIComponent(
      `Hello RegistrationNetwork! I need custom pricing for package: ${name}`
    );
    window.open(`https://wa.me/919876501234?text=${text}`, "_blank");
  };

  return (
    <RNCard
      className={
        popular 
          ? "border-2 border-emerald-500 p-6 flex flex-col justify-between bg-white shadow-md" 
          : "border border-slate-200 p-6 flex flex-col justify-between bg-white shadow-xs"
      }
    >
      <div>
        <div className="flex justify-between items-start gap-4">
          <h3 className="font-extrabold text-slate-900 text-base md:text-lg font-heading">
            {name}
          </h3>
          {popular && <RNBadge variant="emerald">Recommended</RNBadge>}
        </div>
        
        <div className="my-4">
          <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full uppercase tracking-wider">
            Custom Pricing On WhatsApp
          </span>
        </div>

        <p className="text-xs text-slate-600 mb-6 leading-relaxed">
          {description}
        </p>

        <ul className="space-y-3 border-t border-slate-100 pt-5 mb-8">
          {features.map((feature, idx) => (
            <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-700">
              <Check className="h-4 w-4 text-emerald-600 mt-0.5 flex-shrink-0" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      <button
        onClick={handleWhatsApp}
        className={`w-full py-3 px-4 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-all ${
          popular
            ? "bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-xs"
            : "bg-slate-900 hover:bg-slate-800 text-white"
        }`}
      >
        <MessageSquare className="h-4 w-4" /> {ctaLabel}
      </button>
    </RNCard>
  );
}
