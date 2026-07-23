import React from "react";
import { LucideIcon, Inbox } from "lucide-react";
import { cn } from "@/utils";
import RNButton from "./RNButton";

interface RNEmptyStateProps {
  title: string;
  description: string;
  icon?: LucideIcon;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

export default function RNEmptyState({
  title,
  description,
  icon: IconComponent = Inbox,
  actionLabel,
  onAction,
  className,
}: RNEmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center text-center p-8 rounded-2xl border border-dashed border-navy-200 dark:border-navy-900 bg-white/50 dark:bg-navy-950/20 glass-effect",
        className
      )}
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-50 dark:bg-navy-900 text-slate-400 border border-navy-100 dark:border-navy-800 mb-4">
        <IconComponent className="h-6 w-6" />
      </div>

      <h3 className="text-sm font-bold text-navy-950 dark:text-white font-heading">
        {title}
      </h3>
      <p className="mt-2 text-xs md:text-sm text-slate-400 max-w-sm leading-relaxed">
        {description}
      </p>

      {actionLabel && onAction && (
        <div className="mt-5">
          <RNButton variant="secondary" size="sm" onClick={onAction}>
            {actionLabel}
          </RNButton>
        </div>
      )}
    </div>
  );
}
