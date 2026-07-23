"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Eye, EyeOff, Check, AlertCircle, ArrowLeft } from "lucide-react";
import RNButton from "@/components/rn/RNButton";
import RNInput from "@/components/rn/RNInput";
import RNCard from "@/components/rn/RNCard";

export default function ResetPasswordPage() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Evaluate password strength
  const getPasswordStrength = () => {
    if (!password) return { score: 0, label: "None", color: "bg-slate-200" };
    let score = 0;
    if (password.length >= 6) score += 1;
    if (password.length >= 10) score += 1;
    if (/[A-Z]/.test(password)) score += 1;
    if (/[0-9]/.test(password)) score += 1;
    if (/[^A-Za-z0-9]/.test(password)) score += 1;

    const labels = ["Weak", "Weak", "Medium", "Medium", "Strong", "Strong"];
    const colors = [
      "bg-red-500",
      "bg-red-500",
      "bg-amber-500",
      "bg-amber-500",
      "bg-emerald-500",
      "bg-emerald-500",
    ];

    return {
      score,
      label: labels[score],
      color: colors[score],
    };
  };

  const strength = getPasswordStrength();

  const handleResetPassword = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (password.length < 6) {
      setErrorMsg("Password must be at least 6 characters.");
      return;
    }
    if (password !== confirmPassword) {
      setErrorMsg("Passwords do not match.");
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSuccess(true);
    }, 1000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      <RNCard hoverEffect={false} className="border border-navy-100 dark:border-navy-900 bg-white/80 p-8 glass-effect shadow-xl">
        
        {success ? (
          <div className="text-center py-6 space-y-4">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-500 dark:bg-emerald-950/40">
              <Check className="h-6 w-6" />
            </span>
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-navy-950 dark:text-white font-heading">Password Reset Successful</h3>
              <p className="text-xs text-slate-400 max-w-sm mx-auto leading-relaxed">
                Your credentials have been securely updated. You can now sign in with your new password.
              </p>
            </div>
            <div className="pt-4">
              <Link href="/auth/login" className="text-xs font-bold text-emerald-500 hover:underline inline-flex items-center gap-1">
                <ArrowLeft className="h-3.5 w-3.5" /> Back to Sign In
              </Link>
            </div>
          </div>
        ) : (
          <>
            <div className="space-y-2 text-center mb-6">
              <h2 className="text-xl md:text-2xl font-extrabold tracking-tight text-navy-950 dark:text-white font-heading">
                Reset Password
              </h2>
              <p className="text-xs text-slate-400">
                Create a secure password to protect your company credentials.
              </p>
            </div>

            {errorMsg && (
              <div className="mb-4 rounded-xl bg-red-50 dark:bg-red-950/20 border border-red-100 dark:border-red-900/10 p-3 text-xs text-red-600 dark:text-red-400 flex items-start gap-2">
                <AlertCircle className="h-4.5 w-4.5 flex-shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleResetPassword} className="space-y-4">
              <div className="relative">
                <RNInput
                  label="New Password"
                  required
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-9.5 text-slate-400 hover:text-slate-600 dark:hover:text-white cursor-pointer"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>

              {/* Password Strength Meter */}
              {password && (
                <div className="space-y-1.5">
                  <div className="flex justify-between text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    <span>Password Strength</span>
                    <span className="text-navy-950 dark:text-white">{strength.label}</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-navy-900 overflow-hidden flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <div
                        key={idx}
                        className={`h-full flex-grow transition-all duration-300 ${
                          idx < strength.score ? strength.color : "bg-transparent"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              )}

              <RNInput
                label="Confirm Password"
                required
                type="password"
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />

              <RNButton
                type="submit"
                variant="emerald"
                className="w-full font-bold uppercase tracking-wider text-xs md:text-sm"
                loading={isSubmitting}
              >
                Reset Password
              </RNButton>
            </form>
          </>
        )}
      </RNCard>
    </motion.div>
  );
}
