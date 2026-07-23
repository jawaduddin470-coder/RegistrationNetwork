import React from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/utils";

interface RNLoaderProps {
  size?: "sm" | "md" | "lg";
  variant?: "emerald" | "navy" | "white";
  fullPage?: boolean;
  label?: string;
  className?: string;
}

export default function RNLoader({
  size = "md",
  variant = "emerald",
  fullPage = false,
  label,
  className,
}: RNLoaderProps) {
  const sizes = {
    sm: "h-4 w-4 border-2",
    md: "h-8 w-8 border-3",
    lg: "h-12 w-12 border-4",
  };

  const colors = {
    emerald: "border-emerald-500",
    navy: "border-navy-950 dark:border-white",
    white: "border-white",
  };

  const loaderContent = (
    <div className={cn("flex flex-col items-center justify-center gap-3", className)}>
      <Loader2 
        className={cn(
          "animate-spin rounded-full border-t-transparent", 
          sizes[size], 
          colors[variant]
        )} 
      />
      {label && (
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          {label}
        </p>
      )}
    </div>
  );

  if (fullPage) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-50 dark:bg-navy-950">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[400px] w-[400px] rounded-full bg-emerald-500/5 blur-[120px] pointer-events-none" />
        {loaderContent}
      </div>
    );
  }

  return loaderContent;
}
