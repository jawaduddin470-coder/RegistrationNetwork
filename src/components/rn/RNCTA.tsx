import React from "react";
import Link from "next/link";
import { cn } from "@/utils";
import RNButton from "./RNButton";
import RNContainer from "./RNContainer";

interface RNCTAProps {
  title: string;
  description: string;
  actionLabel: string;
  actionLink: string;
  secondaryActionLabel?: string;
  secondaryActionLink?: string;
  className?: string;
}

export default function RNCTA({
  title,
  description,
  actionLabel,
  actionLink,
  secondaryActionLabel,
  secondaryActionLink,
  className,
}: RNCTAProps) {
  return (
    <div
      className={cn("rounded-3xl p-8 md:p-12 text-white relative overflow-hidden shadow-2xl", className)}
      style={{ background: "linear-gradient(135deg, #0d1424 0%, #0a0f1d 100%)", border: "1px solid rgba(255,255,255,0.07)" }}
    >
      {/* Background glow effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[300px] w-[300px] rounded-full bg-emerald-500/5 blur-[80px] pointer-events-none" />

      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div className="space-y-4 max-w-xl">
          <h2 className="text-xl md:text-2xl lg:text-3xl font-extrabold tracking-tight font-heading leading-tight">
            {title}
          </h2>
          <p className="text-xs md:text-sm text-slate-400 leading-relaxed font-sans">
            {description}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 flex-shrink-0">
          {secondaryActionLabel && secondaryActionLink && (
            <Link href={secondaryActionLink}>
              <RNButton variant="outline" className="w-full sm:w-auto border-slate-800 text-slate-200 hover:bg-slate-900">
                {secondaryActionLabel}
              </RNButton>
            </Link>
          )}
          <Link href={actionLink}>
            <RNButton variant="emerald" className="w-full sm:w-auto">
              {actionLabel}
            </RNButton>
          </Link>
        </div>
      </div>
    </div>
  );
}
