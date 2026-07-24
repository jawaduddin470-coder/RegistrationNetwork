"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Building2,
  UserCheck,
  ShieldAlert,
  ArrowRight,
  Sparkles,
  User,
  Shield,
  Briefcase,
  Check,
} from "lucide-react";

export default function SelectRolePage() {
  const router = useRouter();
  const [selectedRole, setSelectedRole] = useState<string>("customer");

  const ROLES = [
    {
      id: "customer",
      title: "Founder / Business Owner",
      subtitle: "Customer Portal",
      badge: "Customer Portal",
      desc: "Register a new company (Pvt Ltd, LLP, OPC), file GST/Trademarks, and manage your compliance vault.",
      icon: User,
      href: "/auth/login",
      badgeBg: "rgba(16,185,129,0.12)",
      badgeColor: "#059669",
      badgeBorder: "rgba(16,185,129,0.3)",
      cardStyle: {
        background: "#ffffff",
        border: "1px solid #e2e8f0",
      },
    },
    {
      id: "executive",
      title: "Operations Executive",
      subtitle: "Executive Desk",
      badge: "Internal Team",
      desc: "Review customer incorporation filings, verify DSC & DIN uploads, and update MCA status logs.",
      icon: Briefcase,
      href: "/auth/executive/login",
      badgeBg: "rgba(59,130,246,0.12)",
      badgeColor: "#2563eb",
      badgeBorder: "rgba(59,130,246,0.3)",
      cardStyle: {
        background: "#ffffff",
        border: "1px solid #e2e8f0",
      },
    },
    {
      id: "admin",
      title: "System Administrator",
      subtitle: "Admin Panel",
      badge: "Super Admin",
      desc: "Platform configuration, revenue management, user access control, and master compliance settings.",
      icon: Shield,
      href: "/auth/admin/login",
      badgeBg: "rgba(168,85,247,0.12)",
      badgeColor: "#7c3aed",
      badgeBorder: "rgba(168,85,247,0.3)",
      cardStyle: {
        background: "#ffffff",
        border: "1px solid #e2e8f0",
      },
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="w-full space-y-8 max-w-xl mx-auto"
    >
      {/* Header */}
      <div className="space-y-3 text-center">
        <span
          className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-widest bg-emerald-50 border border-emerald-200 text-emerald-700"
        >
          <Sparkles className="h-3.5 w-3.5 text-emerald-600" /> Choose Access Portal
        </span>
        <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900 font-heading">
          Select Your Account Role
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 font-sans max-w-md mx-auto leading-relaxed">
          RegistrationNetwork serves founders, legal teams, and system admins. Choose your portal to log in.
        </p>
      </div>

      {/* Role selection cards */}
      <div className="space-y-4">
        {ROLES.map((role) => {
          const IconComp = role.icon;
          const isSelected = selectedRole === role.id;

          return (
            <div
              key={role.id}
              onClick={() => {
                setSelectedRole(role.id);
                router.push(role.href);
              }}
              className="cursor-pointer rounded-2xl p-5 transition-all duration-300 relative group shadow-sm hover:shadow-md"
              style={{
                background: "#ffffff",
                border: isSelected ? "2px solid #10b981" : "1px solid #e2e8f0",
              }}
            >
              <div className="flex items-start gap-4">
                <div
                  className="flex-shrink-0 h-12 w-12 rounded-xl flex items-center justify-center transition-transform group-hover:scale-105"
                  style={{
                    background: role.badgeBg,
                    border: `1px solid ${role.badgeBorder}`,
                    color: role.badgeColor,
                  }}
                >
                  <IconComp className="h-6 w-6" />
                </div>

                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-extrabold text-slate-900 font-heading group-hover:text-emerald-600 transition-colors">
                      {role.title}
                    </h3>
                    <span
                      className="text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider flex-shrink-0"
                      style={{
                        background: role.badgeBg,
                        color: role.badgeColor,
                        border: `1px solid ${role.badgeBorder}`,
                      }}
                    >
                      {role.badge}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed font-sans">
                    {role.desc}
                  </p>
                </div>

                <div className="flex-shrink-0 self-center">
                  <div
                    className="h-8 w-8 rounded-full flex items-center justify-center transition-all group-hover:translate-x-1"
                    style={{
                      background: "rgba(15,23,42,0.05)",
                      color: "#0f172a",
                    }}
                  >
                    <ArrowRight className="h-4 w-4" />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer support text */}
      <p className="text-center text-xs text-slate-500 font-sans">
        Need assistance with role permissions?{" "}
        <a
          href="mailto:support@registrationnetwork.in"
          className="font-bold text-emerald-600 hover:underline"
        >
          Contact Support Desk
        </a>
      </p>
    </motion.div>
  );
}
