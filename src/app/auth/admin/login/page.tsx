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
  ShieldAlert,
  ShieldCheck,
  Building2,
} from "lucide-react";
import {
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
} from "firebase/auth";
import { auth, db } from "@/firebase/config";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { useAuth } from "@/contexts/AuthContext";
import { ADMIN_EMAILS } from "@/contexts/AuthContext";

export default function AdminLoginPage() {
  const router = useRouter();
  const { user, loading } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Redirect already-authenticated admins
  useEffect(() => {
    if (!loading && user) {
      if (user.role === "admin") router.push("/admin");
    }
  }, [user, loading, router]);

  const handleAdminSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    // Step 1: Check if email is on the admin whitelist BEFORE calling Firebase
    if (!ADMIN_EMAILS.includes(email.toLowerCase().trim())) {
      setErrorMsg(
        "Unauthorised. This portal is restricted to registered administrators only."
      );
      return;
    }

    if (!password) {
      setErrorMsg("Password is required.");
      return;
    }

    setIsSubmitting(true);
    try {
      // Step 2: Firebase Authentication
      const credential = await signInWithEmailAndPassword(
        auth,
        email.toLowerCase().trim(),
        password
      );
      const firebaseUser = credential.user;

      // Step 3: Ensure Firestore admin document exists
      const docRef = doc(db, "users", firebaseUser.uid);
      const docSnap = await getDoc(docRef);

      if (!docSnap.exists()) {
        // Create the admin document if first-time login
        await setDoc(docRef, {
          uid: firebaseUser.uid,
          email: firebaseUser.email || email,
          displayName: firebaseUser.displayName || email.split("@")[0],
          role: "admin",
          profileCompleted: true,
          createdAt: Date.now(),
          updatedAt: Date.now(),
        });
      } else {
        // Verify role in Firestore
        const userData = docSnap.data();
        if (userData.role !== "admin") {
          // Role mismatch — sign out and reject
          await firebaseSignOut(auth);
          setErrorMsg(
            "Access denied. Your account does not have administrator privileges."
          );
          return;
        }
      }

      // Step 4: Redirect to admin panel
      router.push("/admin");
    } catch (err: any) {
      console.error(err);
      const code = err.code || "";
      if (
        code === "auth/user-not-found" ||
        code === "auth/wrong-password" ||
        code === "auth/invalid-credential"
      ) {
        setErrorMsg("Incorrect credentials. Access denied.");
      } else if (code === "auth/too-many-requests") {
        setErrorMsg(
          "Account temporarily locked due to multiple failed attempts. Try again later."
        );
      } else if (code === "auth/network-request-failed") {
        setErrorMsg("Network error. Please check your connection.");
      } else {
        setErrorMsg(err.message || "Authentication failed.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col justify-center items-center px-4 py-12">
      {/* Logo */}
      <Link href="/" className="flex items-center gap-2.5 mb-8">
        <div className="h-8 w-8 rounded-xl bg-emerald-500 flex items-center justify-center">
          <Building2 className="h-4 w-4 text-navy-950" />
        </div>
        <span className="text-sm font-extrabold tracking-tight text-white font-heading">
          Registration<span className="text-emerald-400">Network</span>
        </span>
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-md"
      >
        {/* Security warning banner */}
        <div className="mb-4 rounded-xl border border-amber-500/20 bg-amber-500/5 px-4 py-3 flex items-start gap-3">
          <ShieldAlert className="h-4 w-4 text-amber-400 flex-shrink-0 mt-0.5" />
          <p className="text-[11px] text-amber-300/80 leading-relaxed">
            <strong className="text-amber-300">Restricted Access.</strong> This
            portal is for authorised administrators only. All login attempts are
            logged and monitored.
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-2xl">
          {/* Header */}
          <div className="space-y-2 text-center mb-7">
            <div className="inline-flex h-12 w-12 rounded-2xl bg-violet-500/10 items-center justify-center mx-auto mb-3">
              <ShieldAlert className="h-6 w-6 text-violet-400" />
            </div>
            <h1 className="text-xl font-extrabold tracking-tight text-white font-heading">
              Administrator Login
            </h1>
            <p className="text-[11px] text-slate-500">
              Authorised personnel only. No public registration.
            </p>
          </div>

          {/* Error */}
          {errorMsg && (
            <div className="mb-5 rounded-xl bg-red-500/10 border border-red-500/20 p-3 text-xs text-red-300 flex items-start gap-2">
              <AlertCircle className="h-4 w-4 flex-shrink-0 mt-0.5 text-red-400" />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleAdminSignIn} className="space-y-4">
            {/* Email */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                Administrator Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-600 pointer-events-none" />
                <input
                  type="email"
                  required
                  placeholder="admin@registrationnetwork.in"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full h-11 bg-slate-800 border border-slate-700 rounded-xl pl-10 pr-4 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500/30 transition-all"
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-600 pointer-events-none" />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full h-11 bg-slate-800 border border-slate-700 rounded-xl pl-10 pr-10 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500/30 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-600 hover:text-slate-400 cursor-pointer transition-colors"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full h-11 rounded-xl bg-gradient-to-r from-violet-500 to-purple-600 hover:from-violet-400 hover:to-purple-500 text-white font-bold text-sm tracking-wide flex items-center justify-center gap-2 shadow-lg shadow-violet-500/20 transition-all disabled:opacity-60 disabled:cursor-not-allowed mt-2"
            >
              {isSubmitting ? (
                <>
                  <div className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                  Verifying Identity…
                </>
              ) : (
                <>
                  <ShieldCheck className="h-4 w-4" />
                  Secure Admin Sign In
                </>
              )}
            </button>
          </form>

          {/* Back link */}
          <div className="mt-6 pt-5 border-t border-slate-800 text-center">
            <Link
              href="/auth/select-role"
              className="inline-flex items-center gap-1.5 text-[11px] text-slate-600 hover:text-slate-400 transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to role selection
            </Link>
          </div>
        </div>

        {/* Footer note */}
        <p className="text-center text-[10px] text-slate-700 mt-4">
          Unauthorised access attempts are recorded and may be reported.
        </p>
      </motion.div>
    </div>
  );
}
