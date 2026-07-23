"use client";

import React, { forwardRef } from "react";
import { cn } from "@/utils";

interface RNInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

const RNInput = forwardRef<HTMLInputElement, RNInputProps>(
  ({ label, error, className, id, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={id}
            className="mb-1.5 block text-xs font-semibold text-navy-800 dark:text-navy-200"
          >
            {label}
          </label>
        )}
        <input
          id={id}
          ref={ref}
          className={cn(
            "w-full rounded-xl border border-navy-200 bg-white px-4 py-2.5 text-sm text-navy-950 transition-premium placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-4 focus:ring-emerald-500/10 dark:border-navy-800 dark:bg-navy-950 dark:text-white dark:focus:border-emerald-500",
            error && "border-red-500 focus:border-red-500 focus:ring-red-500/10",
            className
          )}
          {...props}
        />
        {error && (
          <p className="mt-1 text-xs text-red-500 font-medium">{error}</p>
        )}
      </div>
    );
  }
);

RNInput.displayName = "RNInput";

export default RNInput;
