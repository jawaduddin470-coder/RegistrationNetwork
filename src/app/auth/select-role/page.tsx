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
    badge: "Customer Portal",
    badgeStyle: {
      background: "rgba(16,185,129,0.18)",
      color: "#34d399",
      border: "1px solid rgba(16,185,129,0.35)",
    },
    cardStyle: {
      background: "linear-gradient(135deg, #0d1f18 0%, #0f2318 100%)",
      border: "1px solid rgba(16,185,129,0.25)",
    },
    hoverGlow: "rgba(16,185,129,0.08)",
    features: ["Application Tracking", "Document Vault", "Payments"],
    btnStyle: { background: "#10b981", color: "#fff" },
    iconGradient: ["#10b981", "#0d9488"],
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
    badge: "Executive Portal",
    badgeStyle: {
      background: "rgba(59,130,246,0.18)",
      color: "#60a5fa",
      border: "1px solid rgba(59,130,246,0.35)",
    },
    cardStyle: {
      background: "linear-gradient(135deg, #0d1628 0%, #0f1a2e 100%)",
      border: "1px solid rgba(59,130,246,0.25)",
    },
    hoverGlow: "rgba(59,130,246,0.08)",
    features: ["Assigned Filings", "Doc Verification", "Client Desk"],
    btnStyle: { background: "#2563eb", color: "#fff" },
    iconGradient: ["#3b82f6", "#4f46e5"],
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
    badge: "Admin Portal",
    badgeStyle: {
      background: "rgba(139,92,246,0.18)",
      color: "#a78bfa",
      border: "1px solid rgba(139,92,246,0.35)",
    },
    cardStyle: {
      background: "linear-gradient(135deg, #150d28 0%, #180f2e 100%)",
      border: "1px solid rgba(139,92,246,0.25)",
    },
    hoverGlow: "rgba(139,92,246,0.08)",
    features: ["Platform Analytics", "User Management", "System Controls"],
    btnStyle: { background: "#7c3aed", color: "#fff" },
    iconGradient: ["#8b5cf6", "#7c3aed"],
  },
];

export default function SelectRolePage() {
  const router = useRouter();
  const { user, loading } = useAuth();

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
      <div style={{ textAlign: "center" }} className="space-y-3">
        <span
          className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-widest"
          style={{
            background: "rgba(16,185,129,0.12)",
            border: "1px solid rgba(16,185,129,0.25)",
            color: "#34d399",
          }}
        >
          <Sparkles className="h-3.5 w-3.5" />
          Role Selection Gateway
        </span>
        <h1
          className="text-2xl sm:text-3xl md:text-4xl font-black font-heading tracking-tight leading-tight"
          style={{ color: "#ffffff" }}
        >
          How are you accessing
          <br />
          <span style={{ color: "#34d399" }}>RegistrationNetwork?</span>
        </h1>
        <p
          className="text-xs sm:text-sm max-w-md mx-auto leading-relaxed font-medium"
          style={{ color: "#94a3b8" }}
        >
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
              <Link href={role.href} className="block h-full group">
                <div
                  className="h-full rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-4 transition-all duration-300 cursor-pointer"
                  style={{
                    ...role.cardStyle,
                    boxShadow: "0 4px 24px rgba(0,0,0,0.3)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLDivElement).style.transform = "translateY(-4px)";
                    (e.currentTarget as HTMLDivElement).style.boxShadow = `0 12px 40px rgba(0,0,0,0.4), 0 0 0 1px ${role.hoverGlow}`;
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
                    (e.currentTarget as HTMLDivElement).style.boxShadow = "0 4px 24px rgba(0,0,0,0.3)";
                  }}
                >
                  {/* Icon + Badge */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div
                        className="h-11 w-11 rounded-xl flex items-center justify-center shadow-md"
                        style={{
                          background: `linear-gradient(135deg, ${role.iconGradient[0]}, ${role.iconGradient[1]})`,
                        }}
                      >
                        <Icon className="h-5 w-5 text-white" />
                      </div>
                      <span
                        className="inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider"
                        style={role.badgeStyle}
                      >
                        {role.badge}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <h3
                        className="text-base font-black font-heading"
                        style={{ color: "#ffffff" }}
                      >
                        {role.title}
                      </h3>
                      <p
                        className="text-[10px] font-bold uppercase tracking-wider"
                        style={{ color: "#64748b" }}
                      >
                        {role.subtitle}
                      </p>
                      <p
                        className="text-xs leading-relaxed pt-1"
                        style={{ color: "#94a3b8" }}
                      >
                        {role.description}
                      </p>
                    </div>

                    <div className="space-y-1.5 pt-1">
                      {role.features.map((f) => (
                        <div
                          key={f}
                          className="flex items-center gap-2 text-[11px] font-medium"
                          style={{ color: "#cbd5e1" }}
                        >
                          <div
                            className="h-1.5 w-1.5 rounded-full flex-shrink-0"
                            style={{ background: "#10b981" }}
                          />
                          {f}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* CTA Button */}
                  <div className="pt-2">
                    <div
                      className="w-full py-2.5 px-4 rounded-xl text-xs font-bold flex items-center justify-between transition-all"
                      style={role.btnStyle}
                    >
                      <span>Continue as {role.title}</span>
                      <ArrowRight className="h-4 w-4" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>

      {/* Return home */}
      <div style={{ textAlign: "center" }} className="pt-2">
        <Link
          href="/"
          className="text-xs font-bold underline underline-offset-4 transition-colors"
          style={{ color: "#475569" }}
        >
          Return to RegistrationNetwork homepage
        </Link>
      </div>
    </motion.div>
  );
}
