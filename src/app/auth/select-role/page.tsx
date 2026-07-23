"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Building2,
  UserCheck,
  ShieldAlert,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

const ROLES = [
  {
    id: "customer",
    title: "Customer",
    subtitle: "Business Founder / Entrepreneur",
    description:
      "Track company registration, upload DIN/DSC documents, pay fees and manage compliance.",
    icon: UserCheck,
    href: "/auth/login",
    gradient: "from-emerald-500 to-teal-600",
    bg: "bg-emerald-50/50 hover:bg-emerald-50 dark:bg-emerald-950/20 dark:hover:bg-emerald-950/30",
    border: "border-emerald-200 dark:border-emerald-500/30 hover:border-emerald-500",
    badge: "Customer Portal",
    badgeColor: "bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/30",
    features: ["Application Tracking", "Document Vault", "Payments"],
    buttonStyle: "bg-emerald-500 text-white hover:bg-emerald-600 shadow-md shadow-emerald-500/20",
  },
  {
    id: "executive",
    title: "Executive",
    subtitle: "Legal Officer / Filing Expert",
    description:
      "Manage assigned customer filings, verify submitted documents, schedule consultations.",
    icon: Building2,
    href: "/auth/executive/login",
    gradient: "from-blue-500 to-indigo-600",
    bg: "bg-blue-50/50 hover:bg-blue-50 dark:bg-blue-950/20 dark:hover:bg-blue-950/30",
    border: "border-blue-200 dark:border-blue-500/30 hover:border-blue-500",
    badge: "Executive Portal",
    badgeColor: "bg-blue-100 text-blue-800 dark:bg-blue-500/20 dark:text-blue-400 border border-blue-200 dark:border-blue-500/30",
    features: ["Assigned Filings", "Doc Verification", "Client Desk"],
    buttonStyle: "bg-blue-600 text-white hover:bg-blue-700 shadow-md shadow-blue-500/20",
  },
  {
    id: "admin",
    title: "Administrator",
    subtitle: "Platform Administrator",
    description:
      "Full platform control — monitor revenue analytics, configure services and manage users.",
    icon: ShieldAlert,
    href: "/auth/admin/login",
    gradient: "from-violet-500 to-purple-600",
    bg: "bg-purple-50/50 hover:bg-purple-50 dark:bg-purple-950/20 dark:hover:bg-purple-950/30",
    border: "border-purple-200 dark:border-violet-500/30 hover:border-purple-500",
    badge: "Admin Portal",
    badgeColor: "bg-purple-100 text-purple-800 dark:bg-violet-500/20 dark:text-violet-400 border border-purple-200 dark:border-purple-500/30",
    features: ["Platform Analytics", "User Management", "System Controls"],
    buttonStyle: "bg-purple-600 text-white hover:bg-purple-700 shadow-md shadow-purple-500/20",
  },
];

export default function SelectRolePage() {
  const router = useRouter();
  const { user, loading } = useAuth();

  // Redirect already-authenticated users to their respective workspace
  useEffect(() => {
    if (!loading && user) {
      if (user.role === "admin") router.push("/admin");
      else if (user.role === "executive") router.push("/executive");
      else if (user.profileCompleted) router.push("/dashboard");
      else router.push("/onboarding");
    }
  }, [user, loading, router]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="w-full space-y-8"
    >
      {/* Header */}
      <div className="text-center space-y-3">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 px-3.5 py-1 text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-widest">
          <Sparkles className="h-3.5 w-3.5" />
          Role Selection Gateway
        </span>
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-navy-950 dark:text-white font-heading tracking-tight leading-tight">
          How are you accessing<br />
          <span className="text-emerald-600 dark:text-emerald-400">RegistrationNetwork?</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto leading-relaxed font-medium">
          Select your portal role to proceed to sign in or create an account.
        </p>
      </div>

      {/* Role cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-5">
        {ROLES.map((role, i) => {
          const Icon = role.icon;
          return (
            <motion.div
              key={role.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="h-full"
            >
              <Link href={role.href} className="block h-full">
                <div
                  className={`h-full rounded-2xl border ${role.border} ${role.bg} bg-white dark:bg-navy-950 p-5 sm:p-6 flex flex-col justify-between gap-4 transition-all duration-300 group cursor-pointer shadow-md hover:shadow-xl hover:-translate-y-1`}
                >
                  {/* Top: Icon + Badge */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div
                        className={`h-11 w-11 rounded-xl bg-gradient-to-br ${role.gradient} flex items-center justify-center shadow-md`}
                      >
                        <Icon className="h-5 w-5 text-white" />
                      </div>
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider ${role.badgeColor}`}
                      >
                        {role.badge}
                      </span>
                    </div>

                    {/* Text */}
                    <div className="space-y-1">
                      <h3 className="text-base font-black text-navy-950 dark:text-white font-heading">
                        {role.title}
                      </h3>
                      <p className="text-[10px] font-bold text-slate-400 dark:text-slate-400 uppercase tracking-wider">
                        {role.subtitle}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed pt-1">
                        {role.description}
                      </p>
                    </div>

                    {/* Features */}
                    <div className="space-y-1.5 pt-1">
                      {role.features.map((f) => (
                        <div
                          key={f}
                          className="flex items-center gap-2 text-[11px] text-slate-600 dark:text-slate-300 font-medium"
                        >
                          <div className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                          {f}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* CTA Button */}
                  <div className="pt-2">
                    <div className={`w-full py-2.5 px-4 rounded-xl ${role.buttonStyle} text-xs font-bold flex items-center justify-between transition-all`}>
                      <span>Continue as {role.title}</span>
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>

      {/* Return to Home link */}
      <div className="text-center pt-2">
        <Link
          href="/"
          className="text-xs font-bold text-slate-500 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 underline underline-offset-4 transition-colors"
        >
          Return to RegistrationNetwork homepage
        </Link>
      </div>
    </motion.div>
  );
}
