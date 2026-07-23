import React from "react";
import { cn } from "@/utils";

interface RNSectionTitleProps extends React.HTMLAttributes<HTMLDivElement> {
  subtitle?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
}

export default function RNSectionTitle({
  subtitle,
  title,
  description,
  align = "center",
  className,
  ...props
}: RNSectionTitleProps) {
  return (
    <div
      className={cn(
        "space-y-3",
        align === "center" ? "text-center max-w-2xl mx-auto" : "text-left",
        className
      )}
      {...props}
    >
      {subtitle && (
        <span className="block text-xs font-bold text-emerald-500 uppercase tracking-widest">
          {subtitle}
        </span>
      )}
      <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-navy-950 dark:text-white font-heading">
        {title}
      </h2>
      {description && (
        <p className="mt-2 text-xs md:text-sm text-slate-400 leading-relaxed font-sans">
          {description}
        </p>
      )}
    </div>
  );
}
