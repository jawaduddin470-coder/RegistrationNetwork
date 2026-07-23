"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { Eye, EyeOff, AlertCircle, UserPlus, ArrowLeft } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import RNButton from "@/components/rn/RNButton";
import RNInput from "@/components/rn/RNInput";
import RNCard from "@/components/rn/RNCard";

export default function RegisterPage() {
  const router = useRouter();
  const { user, registerWithEmail, loginWithGoogle, loading } = useAuth();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  
  const [showPassword, setShowPassword] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Role-aware redirect for already-authenticated users
  useEffect(() => {
    if (!loading && user) {
      if (user.role === "admin") router.push("/admin");
      else if (user.role === "executive") router.push("/executive");
      else if (user.profileCompleted) router.push("/dashboard");
      else router.push("/onboarding");
    }
  }, [user, loading, router]);

  const validateForm = () => {
    if (!fullName.trim()) {
      setErrorMsg("Full Name is required.");
      return false;
    }
    if (!email.trim()) {
      setErrorMsg("Email address is required.");
      return false;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setErrorMsg("Please enter a valid email address.");
      return false;
    }
    if (!phone.trim()) {
      setErrorMsg("Phone number is required.");
      return false;
    }
    if (!/^\d{10}$/.test(phone.replace(/\D/g, ""))) {
      setErrorMsg("Please enter a valid 10-digit phone number.");
      return false;
    }
    if (!password) {
      setErrorMsg("Password is required.");
      return false;
    }
    if (password.length < 6) {
      setErrorMsg("Password must be at least 6 characters.");
      return false;
    }
    if (password !== confirmPassword) {
      setErrorMsg("Passwords do not match.");
      return false;
    }
    if (!termsAccepted) {
      setErrorMsg("You must accept the Terms of Service and Privacy Policy to proceed.");
      return false;
    }
    return true;
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      await registerWithEmail(fullName, email, phone, password);
      // Immediately navigate to onboarding upon account creation
      router.push("/onboarding");
    } catch (err: any) {
      console.error("Registration error:", err);
      const code = err.code || "";
      if (code === "auth/email-already-in-use") {
        setErrorMsg("An account with this email address already exists. Please sign in instead.");
      } else if (code === "auth/weak-password") {
        setErrorMsg("Password is too weak. Please use at least 6 characters.");
      } else if (code === "auth/invalid-email") {
        setErrorMsg("Please enter a valid email address.");
      } else {
        setErrorMsg(
          err.message
            ? err.message.replace(/^Firebase:\s*/i, "").replace(/\(auth\/.*\)\.?/, "").trim()
            : "Registration failed. Please try again."
        );
      }
      setIsSubmitting(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setErrorMsg("");
    setIsSubmitting(true);
    try {
      await loginWithGoogle();
      router.push("/onboarding");
    } catch (err: any) {
      console.error("Google sign-in error:", err);
      const code = err.code || "";
      if (
        code === "auth/popup-closed-by-user" ||
        code === "auth/cancelled-popup-request"
      ) {
        setErrorMsg("Sign-in window was closed before completing registration. Please try again.");
      } else if (code === "auth/popup-blocked") {
        setErrorMsg("Sign-in popup was blocked by your browser. Please enable popups and try again.");
      } else {
        setErrorMsg("Google registration could not be completed. Please use the form above.");
      }
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-lg mx-auto w-full"
    >
      <RNCard hoverEffect={false} className="border border-slate-200 dark:border-navy-900 bg-white dark:bg-navy-950 p-6 sm:p-8 shadow-xl rounded-2xl">
        <div className="space-y-2 text-center mb-6">
          <div className="inline-flex h-12 w-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 items-center justify-center mx-auto mb-2 shadow-inner">
            <UserPlus className="h-6 w-6 text-emerald-500" />
          </div>
          <h2 className="text-xl md:text-2xl font-extrabold tracking-tight text-navy-950 dark:text-white font-heading">
            Create Customer Account
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Form your business entity and secure compliance tracking.
          </p>
        </div>

        {errorMsg && (
          <div className="mb-5 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800/40 p-3 text-xs text-red-600 dark:text-red-300 flex items-start gap-2.5">
            <AlertCircle className="h-4.5 w-4.5 flex-shrink-0 mt-0.5 text-red-500" />
            <span className="leading-relaxed">{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleRegister} className="space-y-4">
          <RNInput
            label="Full Name"
            required
            placeholder="e.g. Mohammed Bilal"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />

          <RNInput
            label="Email Address"
            required
            type="email"
            placeholder="e.g. founder@yourbusiness.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <RNInput
            label="Phone Number"
            required
            type="tel"
            placeholder="e.g. 9876501234"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="relative">
              <RNInput
                label="Password"
                required
                type={showPassword ? "text" : "password"}
                placeholder="••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-9 text-slate-400 hover:text-slate-600 dark:hover:text-white cursor-pointer"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>

            <RNInput
              label="Confirm Password"
              required
              type="password"
              placeholder="••••••"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </div>

          <label className="flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-400 font-medium cursor-pointer pt-1">
            <input
              type="checkbox"
              checked={termsAccepted}
              onChange={(e) => setTermsAccepted(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 dark:border-navy-700 text-emerald-500 focus:ring-emerald-500/20 cursor-pointer mt-0.5"
            />
            <span>
              I accept the{" "}
              <a href="#" className="font-bold text-emerald-600 dark:text-emerald-400 hover:underline">
                Terms of Service
              </a>{" "}
              and{" "}
              <a href="#" className="font-bold text-emerald-600 dark:text-emerald-400 hover:underline">
                Privacy Policy
              </a>.
            </span>
          </label>

          <RNButton
            type="submit"
            variant="emerald"
            className="w-full font-bold uppercase tracking-wider text-xs md:text-sm py-3"
            loading={isSubmitting}
          >
            Create Account
          </RNButton>
        </form>

        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-200 dark:border-navy-800" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-white dark:bg-navy-950 px-3 text-slate-400 font-bold tracking-wider text-[10px]">
              Or Sign Up With
            </span>
          </div>
        </div>

        <button
          onClick={handleGoogleSignIn}
          type="button"
          className="w-full rounded-xl border border-slate-200 dark:border-navy-800 bg-white dark:bg-navy-900 hover:bg-slate-50 dark:hover:bg-navy-800 text-xs font-bold text-navy-950 dark:text-white flex items-center justify-center gap-2.5 py-3 cursor-pointer transition-all shadow-sm"
        >
          <svg className="h-4 w-4 flex-shrink-0" viewBox="0 0 24 24">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
          </svg>
          Continue with Google
        </button>

        <div className="mt-6 pt-5 border-t border-slate-100 dark:border-navy-900 flex items-center justify-between text-xs">
          <Link
            href="/auth/select-role"
            className="flex items-center gap-1.5 text-slate-500 hover:text-navy-950 dark:text-slate-400 dark:hover:text-white transition-colors text-[11px] font-semibold"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Change Role
          </Link>
          <span className="text-slate-500 dark:text-slate-400">
            Already have an account?{" "}
            <Link href="/auth/login" className="font-bold text-emerald-600 dark:text-emerald-400 hover:underline">
              Sign In
            </Link>
          </span>
        </div>
      </RNCard>
    </motion.div>
  );
}
