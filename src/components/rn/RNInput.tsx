"use client";

import React, { forwardRef } from "react";
import { cn } from "@/utils";

interface RNInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

const RNInput = forwardRef<HTMLInputElement, RNInputProps>(
  ({ label, error, className, id, style, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={id}
            className="mb-1.5 block text-[11px] font-bold text-slate-600 uppercase tracking-widest"
          >
            {label}
          </label>
        )}
        <input
          id={id}
          ref={ref}
          className={cn(
            "w-full rounded-xl px-4 py-2.5 text-sm text-slate-900 bg-white border border-slate-200 transition-all placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 shadow-sm",
            error && "border-red-500 focus:border-red-500 focus:ring-red-500/10",
            className
          )}
          style={style}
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
