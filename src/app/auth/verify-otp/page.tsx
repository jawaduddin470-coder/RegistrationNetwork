"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Check, AlertCircle, ArrowLeft, RefreshCw } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import RNButton from "@/components/rn/RNButton";
import RNInput from "@/components/rn/RNInput";
import RNCard from "@/components/rn/RNCard";

export default function VerifyOTPPage() {
  const router = useRouter();
  const { user, loading } = useAuth();

  const [step, setStep] = useState(1); // 1: Input Phone, 2: Input OTP
  const [phoneNumber, setPhoneNumber] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  
  const [timer, setTimer] = useState(60);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [success, setSuccess] = useState(false);

  const inputRefs = useRef<HTMLInputElement[]>([]);

  // Count down timer for OTP resend
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (step === 2 && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [step, timer]);

  // Redirect already-authenticated users
  useEffect(() => {
    if (!loading && user) {
      if (user.role === "admin") router.push("/admin");
      else if (user.role === "executive") router.push("/executive");
      else if (user.profileCompleted) router.push("/dashboard");
      else router.push("/onboarding");
    }
  }, [user, loading, router]);

  const handleSendOTP = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    if (!/^\d{10}$/.test(phoneNumber.replace(/\D/g, ""))) {
      setErrorMsg("Please enter a valid 10-digit mobile number.");
      return;
    }

    setIsSubmitting(true);
    // Mimic firebase Captcha verify
    setTimeout(() => {
      setIsSubmitting(false);
      setStep(2);
      setTimer(60);
    }, 1200);
  };

  const handleOtpChange = (element: HTMLInputElement, index: number) => {
    const val = element.value;
    if (isNaN(Number(val))) return;

    const newOtp = [...otp];
    newOtp[index] = val;
    setOtp(newOtp);

    // Auto-focus next cell
    if (val !== "" && index < 5) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleOtpKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === "Backspace" && otp[index] === "" && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const handleOtpPaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").trim();
    if (!/^\d{6}$/.test(pastedData)) return;

    const otpArray = pastedData.split("");
    setOtp(otpArray);
    
    // Trigger submit
    handleVerifyOTP(otpArray.join(""));
  };

  const handleVerifyOTP = (codeStr?: string) => {
    const code = codeStr || otp.join("");
    if (code.length < 6) {
      setErrorMsg("Please enter the complete 6-digit verification code.");
      return;
    }

    setErrorMsg("");
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSuccess(true);
      setTimeout(() => {
        // Phone auth requires Firebase phone auth setup
        // Redirect to main login for now
        router.push("/auth/login");
      }, 1500);
    }, 1500);
  };

  const handleResendOTP = () => {
    if (timer > 0) return;
    setTimer(60);
    setOtp(["", "", "", "", "", ""]);
    setErrorMsg("");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      <RNCard hoverEffect={false} className="border border-navy-100 dark:border-navy-900 bg-white/80 p-8 glass-effect shadow-xl">
        
        {success ? (
          <div className="text-center py-10 space-y-4">
            {/* success tick animation */}
            <motion.span
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-500 dark:bg-emerald-950/40"
            >
              <Check className="h-8 w-8" />
            </motion.span>
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-navy-950 dark:text-white font-heading">Verification Complete</h3>
              <p className="text-xs text-slate-400">Loading onboarding dashboard...</p>
            </div>
          </div>
        ) : (
          <>
            <div className="space-y-2 text-center mb-6">
              <h2 className="text-xl md:text-2xl font-extrabold tracking-tight text-navy-950 dark:text-white font-heading">
                Phone Verification
              </h2>
              <p className="text-xs text-slate-400">
                {step === 1 
                  ? "Enter your mobile number to get a security OTP code." 
                  : `Enter the 6-digit code sent to +91 ${phoneNumber}.`
                }
              </p>
            </div>

            {errorMsg && (
              <div className="mb-4 rounded-xl bg-red-50 dark:bg-red-950/20 border border-red-100 dark:border-red-900/10 p-3 text-xs text-red-600 dark:text-red-400 flex items-start gap-2">
                <AlertCircle className="h-4.5 w-4.5 flex-shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            {step === 1 ? (
              <form onSubmit={handleSendOTP} className="space-y-4">
                <div className="relative">
                  <span className="absolute left-3.5 top-9.5 text-xs font-bold text-slate-400">+91</span>
                  <RNInput
                    label="Mobile Number"
                    required
                    type="tel"
                    placeholder="9876501234"
                    value={phoneNumber}
                    className="pl-12"
                    onChange={(e) => setPhoneNumber(e.target.value)}
                  />
                </div>

                <RNButton
                  type="submit"
                  variant="emerald"
                  className="w-full font-bold uppercase tracking-wider text-xs md:text-sm"
                  loading={isSubmitting}
                >
                  Send OTP Code
                </RNButton>

                <div className="text-center pt-2">
                  <Link href="/auth/login" className="text-xs font-bold text-slate-400 hover:text-emerald-500 hover:underline inline-flex items-center gap-1">
                    <ArrowLeft className="h-3.5 w-3.5" /> Back to Sign In
                  </Link>
                </div>
              </form>
            ) : (
              <div className="space-y-6">
                {/* OTP input block cells */}
                <div className="flex gap-2 justify-center">
                  {otp.map((data, index) => (
                    <input
                      key={index}
                      type="text"
                      maxLength={1}
                      ref={(el) => { if (el) inputRefs.current[index] = el; }}
                      value={data}
                      onPaste={handleOtpPaste}
                      onChange={(e) => handleOtpChange(e.target, index)}
                      onKeyDown={(e) => handleOtpKeyDown(e, index)}
                      className="w-10 h-12 rounded-lg border border-navy-200 bg-white text-center text-lg font-bold text-navy-950 focus:border-emerald-500 focus:outline-none focus:ring-4 focus:ring-emerald-500/10 dark:border-navy-800 dark:bg-navy-950 dark:text-white"
                    />
                  ))}
                </div>

                <div className="flex items-center justify-between text-xs px-2">
                  <span className="text-slate-400 font-medium">
                    {timer > 0 ? `Resend code in ${timer}s` : "Didn't receive code?"}
                  </span>
                  <button
                    onClick={handleResendOTP}
                    disabled={timer > 0}
                    className={`font-bold flex items-center gap-1.5 ${
                      timer > 0 ? "text-slate-300 cursor-not-allowed" : "text-emerald-500 hover:underline cursor-pointer"
                    }`}
                  >
                    <RefreshCw className="h-3 w-3" /> Resend OTP
                  </button>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => { setStep(1); setOtp(["", "", "", "", "", ""]); }}
                    className="w-1/3 rounded-xl border border-navy-200 px-4 text-xs font-bold text-slate-400 hover:bg-slate-50 transition-premium cursor-pointer"
                  >
                    Edit Phone
                  </button>
                  <RNButton
                    onClick={() => handleVerifyOTP()}
                    variant="emerald"
                    className="flex-grow font-bold uppercase tracking-wider text-xs md:text-sm"
                    loading={isSubmitting}
                  >
                    Verify Code
                  </RNButton>
                </div>
              </div>
            )}
          </>
        )}
      </RNCard>
    </motion.div>
  );
}
