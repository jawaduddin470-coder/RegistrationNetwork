import React from "react";
import { Star } from "lucide-react";
import RNCard from "./RNCard";

interface RNTestimonialCardProps {
  quote: string;
  authorName: string;
  authorRole: string;
  companyName: string;
  rating?: number;
  className?: string;
}

export default function RNTestimonialCard({
  quote,
  authorName,
  authorRole,
  companyName,
  rating = 5,
  className,
}: RNTestimonialCardProps) {
  return (
    <RNCard className={className}>
      <div className="space-y-4">
        {/* Rating */}
        <div className="flex gap-1">
          {Array.from({ length: rating }).map((_, idx) => (
            <Star key={idx} className="h-4.5 w-4.5 fill-amber-400 text-amber-400" />
          ))}
        </div>

        {/* Quote */}
        <p className="text-xs md:text-sm text-slate-400 italic leading-relaxed">
          &ldquo;{quote}&rdquo;
        </p>

        {/* Author info */}
        <div className="border-t border-slate-50 dark:border-navy-900/50 pt-4 mt-6 flex items-center gap-3">
          <div className="h-8 w-8 rounded-full bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400 flex items-center justify-center text-xs font-bold font-heading uppercase">
            {authorName.charAt(0)}
          </div>
          <div>
            <span className="block text-xs font-bold text-navy-950 dark:text-white">
              {authorName}
            </span>
            <span className="block text-[10px] text-slate-400 font-medium">
              {authorRole}, <strong className="text-slate-300 font-semibold">{companyName}</strong>
            </span>
          </div>
        </div>
      </div>
    </RNCard>
  );
}
