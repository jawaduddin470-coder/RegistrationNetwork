import React from "react";
import { LucideIcon } from "lucide-react";
import { cn } from "@/utils";
import { COLORS } from "@/config/design-tokens";

interface RNIconProps extends React.SVGProps<SVGSVGElement> {
  icon: LucideIcon;
  variant?: "emerald" | "navy" | "warning" | "error" | "slate" | "white";
  size?: "xs" | "sm" | "md" | "lg" | "xl";
}

export default function RNIcon({
  icon: IconComponent,
  variant = "slate",
  size = "md",
  className,
  ...props
}: RNIconProps) {
  const sizes = {
    xs: "h-3.5 w-3.5",
    sm: "h-4 w-4",
    md: "h-5 w-5",
    lg: "h-6 w-6",
    xl: "h-8 w-8",
  };

  const colors = {
    emerald: "text-emerald-500",
    navy: "text-navy-950 dark:text-white",
    warning: "text-amber-500",
    error: "text-red-500",
    slate: "text-slate-400",
    white: "text-white",
  };

  return (
    <IconComponent
      className={cn(sizes[size], colors[variant], className)}
      {...props}
    />
  );
}
