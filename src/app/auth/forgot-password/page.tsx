"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Mail, Check, AlertCircle, ArrowLeft } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import RNButton from "@/components/rn/RNButton";
import RNInput from "@/components/rn/RNInput";
import RNCard from "@/components/rn/RNCard";

export default function ForgotPasswordPage() {
  const { sendPasswordReset } = useAuth();
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    if (!email) {
      setErrorMsg("Please enter your email address.");
      return;
    }

    setIsSubmitting(true);
    try {
      await sendPasswordReset(email);
      setSuccess(true);
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || "Failed to send reset email. Ensure the address is correct.");
    } finally {
      setIsSubmitting(false);
    }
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
              <h3 className="text-lg font-bold text-navy-950 dark:text-white font-heading">Reset Email Sent</h3>
              <p className="text-xs text-slate-400 max-w-sm mx-auto leading-relaxed">
                Check your inbox at <strong>{email}</strong> for instructions to reset your password.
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
                Forgot Password
              </h2>
              <p className="text-xs text-slate-400">
                Enter your email address and we will email you a reset link.
              </p>
            </div>

            {errorMsg && (
              <div className="mb-4 rounded-xl bg-red-50 dark:bg-red-950/20 border border-red-100 dark:border-red-900/10 p-3 text-xs text-red-600 dark:text-red-400 flex items-start gap-2">
                <AlertCircle className="h-4.5 w-4.5 flex-shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleReset} className="space-y-4">
              <RNInput
                label="Email Address"
                required
                type="email"
                placeholder="e.g. founder@spacex-india.co"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              <RNButton
                type="submit"
                variant="emerald"
                className="w-full font-bold uppercase tracking-wider text-xs md:text-sm"
                loading={isSubmitting}
              >
                Send Reset Link
              </RNButton>

              <div className="text-center pt-2">
                <Link href="/auth/login" className="text-xs font-bold text-slate-400 hover:text-emerald-500 hover:underline inline-flex items-center gap-1">
                  <ArrowLeft className="h-3.5 w-3.5" /> Back to Sign In
                </Link>
              </div>
            </form>
          </>
        )}
      </RNCard>
    </motion.div>
  );
}
