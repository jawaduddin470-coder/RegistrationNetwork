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
  Building2,
  UserPlus,
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import RNButton from "@/components/rn/RNButton";
import RNCard from "@/components/rn/RNCard";

export default function CustomerLoginPage() {
  const router = useRouter();
  const { user, loginWithEmail, loginWithGoogle, loading } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Redirect already-authenticated users
  useEffect(() => {
    if (!loading && user) {
      if (user.role === "admin") router.push("/admin");
      else if (user.role === "executive") router.push("/executive");
      else if (user.profileCompleted) router.push("/dashboard");
      else router.push("/onboarding");
    }
  }, [user, loading, router]);

  const validateForm = () => {
    if (!email) { setErrorMsg("Email address is required."); return false; }
    if (!/\S+@\S+\.\S+/.test(email)) { setErrorMsg("Please enter a valid email address."); return false; }
    if (!password) { setErrorMsg("Password is required."); return false; }
    if (password.length < 6) { setErrorMsg("Password must be at least 6 characters."); return false; }
    return true;
  };

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    if (!validateForm()) return;
    setIsSubmitting(true);
    try {
      const userProfile = await loginWithEmail(email, password);
      if (userProfile) {
        if (userProfile.role === "admin") router.push("/admin");
        else if (userProfile.role === "executive") router.push("/executive");
        else if (userProfile.profileCompleted) router.push("/dashboard");
        else router.push("/onboarding");
      }
    } catch (err: any) {
      console.error("Email login error:", err);
      const code = err.code || "";
      if (
        code === "auth/user-not-found" ||
        code === "auth/wrong-password" ||
        code === "auth/invalid-credential"
      ) {
        setErrorMsg("Incorrect email or password. If you don't have an account yet, please click 'Create Account' below.");
      } else if (code === "auth/too-many-requests") {
        setErrorMsg("Too many failed attempts. Please try again later or reset your password.");
      } else if (code === "auth/network-request-failed") {
        setErrorMsg("Network error. Please check your internet connection and try again.");
      } else {
        setErrorMsg(
          err.message
            ? err.message.replace(/^Firebase:\s*/i, "").replace(/\(auth\/.*\)\.?/, "").trim()
            : "Authentication failed. Please check your credentials."
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setErrorMsg("");
    setIsSubmitting(true);
    try {
      const userProfile = await loginWithGoogle();
      if (userProfile) {
        if (userProfile.role === "admin") router.push("/admin");
        else if (userProfile.role === "executive") router.push("/executive");
        else if (userProfile.profileCompleted) router.push("/dashboard");
        else router.push("/onboarding");
      }
    } catch (err: any) {
      console.error("Google login error:", err);
      const code = err.code || "";
      if (
        code === "auth/popup-closed-by-user" ||
        code === "auth/cancelled-popup-request"
      ) {
        setErrorMsg("Sign-in window was closed before completing login. Please try again.");
      } else if (code === "auth/popup-blocked") {
        setErrorMsg("Sign-in popup was blocked by your browser. Please enable popups and try again.");
      } else if (code === "auth/network-request-failed") {
        setErrorMsg("Network error. Please check your internet connection and try again.");
      } else {
        setErrorMsg("Google Sign-In failed. Please try again or use email login below.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-md mx-auto w-full"
    >
      <RNCard
        hoverEffect={false}
        className="border border-slate-200 dark:border-navy-900 bg-white dark:bg-navy-950 p-6 sm:p-8 shadow-xl rounded-2xl"
      >
        {/* Header */}
        <div className="space-y-2 text-center mb-6">
          <div className="inline-flex h-12 w-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 items-center justify-center mx-auto mb-2 shadow-inner">
            <Building2 className="h-6 w-6 text-emerald-500" />
          </div>
          <h2 className="text-xl md:text-2xl font-extrabold tracking-tight text-navy-950 dark:text-white font-heading">
            Customer Login
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Sign in to manage your company registration, filings & document vault.
          </p>
        </div>

        {/* Error */}
        {errorMsg && (
          <div className="mb-5 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800/40 p-3 text-xs text-red-600 dark:text-red-300 flex items-start gap-2.5">
            <AlertCircle className="h-4.5 w-4.5 flex-shrink-0 mt-0.5 text-red-500" />
            <span className="leading-relaxed">{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSignIn} className="space-y-4">
          {/* Email */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-slate-600 dark:text-slate-300 uppercase tracking-widest">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
              <input
                type="email"
                required
                placeholder="founder@yourbusiness.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-11 bg-slate-50 dark:bg-navy-900 border border-slate-200 dark:border-navy-800 rounded-xl pl-10 pr-4 text-sm text-navy-950 dark:text-white placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/30 transition-all"
              />
            </div>
          </div>

          {/* Password */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-slate-600 dark:text-slate-300 uppercase tracking-widest">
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
                className="w-full h-11 bg-slate-50 dark:bg-navy-900 border border-slate-200 dark:border-navy-800 rounded-xl pl-10 pr-10 text-sm text-navy-950 dark:text-white placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/30 transition-all"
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

          {/* Forgot password */}
          <div className="flex justify-end pt-0.5">
            <Link
              href="/auth/forgot-password"
              className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
            >
              Forgot Password?
            </Link>
          </div>

          <RNButton
            type="submit"
            variant="emerald"
            className="w-full font-bold uppercase tracking-wider text-xs md:text-sm py-3"
            loading={isSubmitting}
          >
            Sign In
          </RNButton>
        </form>

        {/* Divider */}
        <div className="relative my-5">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-200 dark:border-navy-800" />
          </div>
          <div className="relative flex justify-center text-[10px] uppercase">
            <span className="bg-white dark:bg-navy-950 px-3 text-slate-400 font-bold tracking-wider">
              Or continue with
            </span>
          </div>
        </div>

        {/* Google */}
        <button
          onClick={handleGoogleSignIn}
          disabled={isSubmitting}
          type="button"
          className="w-full rounded-xl border border-slate-200 dark:border-navy-800 bg-white dark:bg-navy-900 hover:bg-slate-50 dark:hover:bg-navy-800 text-xs font-bold text-navy-950 dark:text-white flex items-center justify-center gap-2.5 py-3 cursor-pointer transition-all disabled:opacity-60 shadow-sm"
        >
          <svg className="h-4 w-4 flex-shrink-0" viewBox="0 0 24 24">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05" />
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
          </svg>
          Continue with Google
        </button>

        {/* Create Account callout box */}
        <div className="mt-6 pt-5 border-t border-slate-100 dark:border-navy-900 space-y-3">
          <div className="flex items-center justify-between text-xs">
            <Link
              href="/auth/select-role"
              className="flex items-center gap-1.5 text-slate-500 hover:text-navy-950 dark:text-slate-400 dark:hover:text-white transition-colors text-[11px] font-semibold"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Change Role
            </Link>
            <Link
              href="/auth/register"
              className="inline-flex items-center gap-1 font-bold text-emerald-600 dark:text-emerald-400 hover:underline text-xs"
            >
              <UserPlus className="h-3.5 w-3.5" />
              Create Account
            </Link>
          </div>
        </div>
      </RNCard>
    </motion.div>
  );
}
