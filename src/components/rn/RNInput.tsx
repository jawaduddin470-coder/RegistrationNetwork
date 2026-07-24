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
            className="mb-1.5 block text-[11px] font-bold text-slate-400 uppercase tracking-widest"
          >
            {label}
          </label>
        )}
        <input
          id={id}
          ref={ref}
          className={cn(
            "w-full rounded-xl px-4 py-2.5 text-sm text-white transition-all placeholder-slate-500 focus:outline-none",
            error && "ring-1 ring-red-500",
            className
          )}
          style={{
            background: "rgba(255,255,255,0.05)",
            border: error ? "1px solid rgba(239,68,68,0.5)" : "1px solid rgba(255,255,255,0.08)",
            ...style,
          }}
          onFocus={(e) => {
            if (!error) {
              e.currentTarget.style.border = "1px solid rgba(16,185,129,0.50)";
              e.currentTarget.style.boxShadow = "0 0 0 3px rgba(16,185,129,0.10)";
            }
            props.onFocus?.(e);
          }}
          onBlur={(e) => {
            if (!error) {
              e.currentTarget.style.border = "1px solid rgba(255,255,255,0.08)";
              e.currentTarget.style.boxShadow = "none";
            }
            props.onBlur?.(e);
          }}
          {...props}
        />
        {error && (
          <p className="mt-1 text-xs text-red-400 font-medium">{error}</p>
        )}
      </div>
    );
  }
);

RNInput.displayName = "RNInput";

export default RNInput;
