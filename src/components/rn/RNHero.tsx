"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/utils";
import RNContainer from "./RNContainer";

interface RNHeroProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  badge?: React.ReactNode;
  title: React.ReactNode;
  description: React.ReactNode;
  actions?: React.ReactNode;
  visual?: React.ReactNode;
}

export default function RNHero({
  badge,
  title,
  description,
  actions,
  visual,
  className,
  ...props
}: RNHeroProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden py-20 md:py-32 px-4 bg-gradient-to-b from-white to-slate-50 dark:from-navy-950 dark:to-navy-950/60",
        className
      )}
      {...props}
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 h-[500px] w-[500px] rounded-full bg-emerald-500/5 blur-[120px] pointer-events-none" />

      <RNContainer className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Text Details */}
        <div className={cn(
          "space-y-6 text-center lg:text-left",
          visual ? "lg:col-span-7" : "lg:col-span-12 max-w-3xl mx-auto text-center"
        )}>
          {badge && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              {badge}
            </motion.div>
          )}

          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl lg:text-6xl text-navy-950 dark:text-white font-heading leading-[1.1]"
          >
            {title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="text-xs md:text-sm text-slate-400 leading-relaxed font-sans max-w-2xl mx-auto lg:mx-0"
          >
            {description}
          </motion.p>

          {actions && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap gap-4 justify-center lg:justify-start"
            >
              {actions}
            </motion.div>
          )}
        </div>

        {/* Optional Visual Panel */}
        {visual && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center w-full"
          >
            {visual}
          </motion.div>
        )}
      </RNContainer>
    </section>
  );
}
