"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  ArrowLeft,
  AlertCircle,
  Briefcase,
  ShieldCheck,
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import RNButton from "@/components/rn/RNButton";
import RNCard from "@/components/rn/RNCard";

export default function ExecutiveLoginPage() {
  const router = useRouter();
  const { user, loginWithEmail, loading } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Redirect already-authenticated executives
  useEffect(() => {
    if (!loading && user) {
      if (user.role === "executive") router.push("/executive");
      else if (user.role === "admin") router.push("/admin");
      else if (user.profileCompleted) router.push("/dashboard");
      else router.push("/onboarding");
    }
  }, [user, loading, router]);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!email || !password) {
      setErrorMsg("Please enter your email and password.");
      return;
    }

    setIsSubmitting(true);
    try {
      await loginWithEmail(email, password);
      // After auth state updates, the useEffect redirects based on role
      // If their role is not 'executive', show error and sign out
    } catch (err: any) {
      console.error(err);
      const code = err.code || "";
      if (code === "auth/user-not-found" || code === "auth/wrong-password" || code === "auth/invalid-credential") {
        setErrorMsg("Incorrect credentials. Contact your administrator if you've forgotten your password.");
      } else if (code === "auth/too-many-requests") {
        setErrorMsg("Too many failed attempts. Please try again later.");
      } else {
        setErrorMsg(err.message || "Authentication failed.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  // After user loads — if they're not an executive, show access denied
  useEffect(() => {
    if (!loading && user && user.role !== "executive" && user.role !== "admin") {
      setErrorMsg(
        "Access denied. This portal is for executives only. Please use the Customer portal."
      );
    }
  }, [user, loading]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      <RNCard
        hoverEffect={false}
        className="border border-navy-100 dark:border-navy-900 bg-white/80 dark:bg-navy-950/80 p-8 glass-effect shadow-xl"
      >
        {/* Header */}
        <div className="space-y-2 text-center mb-6">
          <div className="inline-flex h-12 w-12 rounded-2xl bg-blue-500/10 items-center justify-center mx-auto mb-3">
            <Briefcase className="h-6 w-6 text-blue-500" />
          </div>
          <h2 className="text-xl md:text-2xl font-extrabold tracking-tight text-navy-950 dark:text-white font-heading">
            Executive Login
          </h2>
          <p className="text-xs text-slate-400">
            Access your assigned applications and customer management workspace.
          </p>
          <div className="flex items-center justify-center gap-1.5 text-[10px] text-blue-400 bg-blue-500/5 border border-blue-500/20 rounded-full px-3 py-1 mt-2">
            <ShieldCheck className="h-3 w-3" />
            Executive-only access
          </div>
        </div>

        {/* Error */}
        {errorMsg && (
          <div className="mb-4 rounded-xl bg-red-50 dark:bg-red-950/20 border border-red-100 dark:border-red-900/30 p-3 text-xs text-red-600 dark:text-red-400 flex items-start gap-2">
            <AlertCircle className="h-4 w-4 flex-shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSignIn} className="space-y-4">
          {/* Email */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">
              Executive Email
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
              <input
                type="email"
                required
                placeholder="executive@registrationnetwork.in"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-11 bg-slate-50 dark:bg-navy-900 border border-slate-200 dark:border-navy-800 rounded-xl pl-10 pr-4 text-sm text-navy-950 dark:text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 transition-all"
              />
            </div>
          </div>

          {/* Password */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
              <input
                type={showPassword ? "text" : "password"}
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full h-11 bg-slate-50 dark:bg-navy-900 border border-slate-200 dark:border-navy-800 rounded-xl pl-10 pr-10 text-sm text-navy-950 dark:text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-white cursor-pointer transition-colors"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full h-11 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-400 hover:to-indigo-500 text-white font-bold text-sm tracking-wide flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <>
                <div className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                Authenticating…
              </>
            ) : (
              "Sign In to Executive Portal"
            )}
          </button>
        </form>

        {/* Back link */}
        <div className="mt-5 pt-4 border-t border-slate-100 dark:border-navy-900 flex items-center justify-between text-xs">
          <Link
            href="/auth/select-role"
            className="flex items-center gap-1 text-slate-400 hover:text-slate-600 dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to role selection
          </Link>
          <Link
            href="/auth/forgot-password"
            className="font-bold text-blue-500 hover:underline"
          >
            Forgot Password?
          </Link>
        </div>

        <p className="text-center text-[10px] text-slate-500 mt-4">
          Not an executive?{" "}
          <Link
            href="/auth/login"
            className="text-emerald-500 hover:underline font-medium"
          >
            Customer Login
          </Link>
        </p>
      </RNCard>
    </motion.div>
  );
}
