import React, { forwardRef } from "react";
import { cn } from "@/utils";

interface RNSelectOption {
  value: string;
  label: string;
}

interface RNSelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: RNSelectOption[];
  error?: string;
}

const RNSelect = forwardRef<HTMLSelectElement, RNSelectProps>(
  ({ label, options, error, className, id, ...props }, ref) => {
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
        <div className="relative">
          <select
            id={id}
            ref={ref}
            className={cn(
              "w-full rounded-xl border border-navy-200 bg-white px-4 py-2.5 text-sm text-navy-950 transition-premium focus:border-emerald-500 focus:outline-none focus:ring-4 focus:ring-emerald-500/10 dark:border-navy-800 dark:bg-navy-950 dark:text-white appearance-none cursor-pointer pr-10",
              error && "border-red-500 focus:border-red-500 focus:ring-red-500/10",
              className
            )}
            {...props}
          >
            {options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          {/* Custom Chevron icon */}
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-400">
            <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
              <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/>
            </svg>
          </div>
        </div>
        {error && (
          <p className="mt-1 text-xs text-red-500 font-medium">{error}</p>
        )}
      </div>
    );
  }
);

RNSelect.displayName = "RNSelect";

export default RNSelect;
