"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/utils";

interface RNCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  hoverEffect?: boolean;
}

export default function RNCard({
  children,
  hoverEffect = true,
  className,
  ...props
}: RNCardProps) {
  return (
    <motion.div
      whileHover={hoverEffect ? { y: -2, scale: 1.005, borderColor: "rgba(16, 185, 129, 0.35)" } : undefined}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className={cn(
        "rounded-2xl border border-navy-100 bg-white p-6 shadow-sm shadow-navy-100/5 transition-colors duration-300 dark:border-navy-900/60 dark:bg-navy-950/40 dark:shadow-none glass-effect",
        className
      )}
      {...(props as any)}
    >
      {children}
    </motion.div>
  );
}
