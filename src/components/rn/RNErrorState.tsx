import React from "react";
import { AlertCircle, RotateCcw } from "lucide-react";
import { cn } from "@/utils";
import RNButton from "./RNButton";

interface RNErrorStateProps {
  title?: string;
  description?: string;
  onRetry?: () => void;
  className?: string;
}

export default function RNErrorState({
  title = "Something went wrong",
  description = "An unexpected error occurred while loading this section. Please try again or contact support if the issue persists.",
  onRetry,
  className,
}: RNErrorStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center text-center p-8 rounded-2xl border border-red-100 dark:border-red-950/20 bg-red-50/10 dark:bg-red-950/5 glass-effect",
        className
      )}
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 dark:bg-red-950/40 text-red-500 border border-red-100 dark:border-red-900/10 mb-4 animate-pulse">
        <AlertCircle className="h-6 w-6" />
      </div>

      <h3 className="text-sm font-bold text-red-600 dark:text-red-400 font-heading">
        {title}
      </h3>
      <p className="mt-2 text-xs md:text-sm text-slate-400 max-w-sm leading-relaxed">
        {description}
      </p>

      {onRetry && (
        <div className="mt-5">
          <RNButton variant="outline" size="sm" onClick={onRetry} className="gap-1.5 border-red-200 dark:border-red-900/30 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20">
            <RotateCcw className="h-3.5 w-3.5" /> Try Again
          </RNButton>
        </div>
      )}
    </div>
  );
}
