"use client";

import React, { use, useState } from "react";
import { notFound, useRouter } from "next/navigation";
import Link from "next/link";
import { ShieldCheck, Check, CreditCard, ArrowRight, Info, AlertCircle, Sparkles } from "lucide-react";
import { STATIC_SERVICES } from "@/config/services";
import RNNavbar from "@/components/rn/RNNavbar";
import RNFooter from "@/components/rn/RNFooter";
import RNButton from "@/components/rn/RNButton";
import RNCard from "@/components/rn/RNCard";
import RNContainer from "@/components/rn/RNContainer";
import RNInput from "@/components/rn/RNInput";
import RNSelect from "@/components/rn/RNSelect";

interface CheckoutPageProps {
  params: Promise<{ serviceSlug: string }>;
}

export default function CheckoutPage({ params }: CheckoutPageProps) {
  const router = useRouter();
  const resolvedParams = use(params);
  const serviceSlug = resolvedParams.serviceSlug;

  const service = STATIC_SERVICES.find((srv) => srv.slug === serviceSlug);
  if (!service) {
    notFound();
  }

  // Cost breakups
  const profFee = service.pricingPlans[0].price;
  const govtFee = service.categoryId === "business-registration" ? 2500 : 500;
  const gstRate = 0.18; // 18% GST standard in India for professional services
  const gstTax = Math.round(profFee * gstRate);
  const totalAmount = profFee + govtFee + gstTax;

  const [paymentMethod, setPaymentMethod] = useState("upi");
  const [couponCode, setCouponCode] = useState("");
  const [discountAmount, setDiscountAmount] = useState(0);
  const [couponApplied, setCouponApplied] = useState(false);
  const [paymentLoading, setPaymentLoading] = useState(false);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (couponCode.toUpperCase() === "FOUNDER10") {
      setDiscountAmount(Math.round(profFee * 0.10));
      setCouponApplied(true);
    } else {
      alert("Invalid coupon code. Try FOUNDER10");
    }
  };

  const finalTotal = totalAmount - discountAmount;

  const handleProceedPayment = () => {
    setPaymentLoading(true);
    
    // Simulate Razorpay SDK verification flow
    setTimeout(() => {
      setPaymentLoading(false);
      const transactionId = `pay_${Math.random().toString(36).substring(2, 11).toUpperCase()}`;
      router.push(`/checkout/success?service=${service.slug}&tx=${transactionId}&amount=${finalTotal}`);
    }, 1800);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-navy-950 flex flex-col">
      <RNNavbar />

      <section className="py-16 px-4 flex-grow">
        <RNContainer className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Order Details Summary */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <h2 className="text-xl font-black text-navy-950 dark:text-white font-heading">Review Order Details</h2>
              <p className="text-xs text-slate-400 mt-1">Review the legal service pricing plans and select a payment gateway method.</p>
            </div>

            <RNCard hoverEffect={false} className="p-6 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">Selected Plan</h3>
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="text-sm font-bold text-navy-950 dark:text-white font-heading">{service.title}</h4>
                  <span className="text-[10px] text-slate-400 block mt-0.5">Timeline: {service.processingTime}</span>
                </div>
                <span className="text-sm font-black text-navy-950 dark:text-white font-heading">
                  ₹{profFee.toLocaleString("en-IN")}
                </span>
              </div>
            </RNCard>

            {/* Payment Method Selector */}
            <RNCard hoverEffect={false} className="p-6 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 font-heading">Choose Payment Gateway</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { id: "upi", label: "UPI (GPay / PhonePe)", desc: "Instant transfer" },
                  { id: "card", label: "Credit / Debit Cards", desc: "Visa, MasterCard" },
                  { id: "netbanking", label: "NetBanking", desc: "Major Indian banks" }
                ].map((method) => (
                  <button
                    key={method.id}
                    onClick={() => setPaymentMethod(method.id)}
                    className={`text-left rounded-xl p-3 border transition-premium cursor-pointer ${
                      paymentMethod === method.id 
                        ? "border-emerald-500 bg-emerald-50/10 dark:bg-emerald-950/20"
                        : "border-navy-100 hover:border-emerald-500/20 dark:border-navy-900"
                    }`}
                  >
                    <span className="block text-xs font-bold text-navy-950 dark:text-white font-heading">{method.label}</span>
                    <span className="block text-[9px] text-slate-400 mt-0.5">{method.desc}</span>
                  </button>
                ))}
              </div>
            </RNCard>

            {/* Terms and Disclaimer */}
            <div className="flex gap-2 items-start text-[10px] text-slate-400">
              <Info className="h-4.5 w-4.5 text-emerald-500 flex-shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                By processing payment, you agree to our Terms of Service. Government fees are submitted directly to MCA portals on your behalf.
              </p>
            </div>
          </div>

          {/* Pricing breakdown sidebar */}
          <div className="lg:col-span-5 space-y-6">
            <RNCard hoverEffect={false} className="p-6 space-y-6 bg-white dark:bg-navy-950/40 glass-effect">
              <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 font-heading">Order Breakdown</h3>
              
              <div className="space-y-3 text-xs text-slate-400 border-b dark:border-navy-900 pb-4">
                <div className="flex justify-between">
                  <span>Professional Fee</span>
                  <span className="font-bold text-navy-950 dark:text-white">₹{profFee.toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between">
                  <span>Government Filing Fee</span>
                  <span className="font-bold text-navy-950 dark:text-white">₹{govtFee.toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between">
                  <span>Taxes (18% GST)</span>
                  <span className="font-bold text-navy-950 dark:text-white">₹{gstTax.toLocaleString("en-IN")}</span>
                </div>

                {couponApplied && (
                  <div className="flex justify-between text-emerald-500 font-bold">
                    <span>Discount (FOUNDER10)</span>
                    <span>- ₹{discountAmount.toLocaleString("en-IN")}</span>
                  </div>
                )}
              </div>

              {/* Coupon form */}
              {!couponApplied ? (
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <input
                    type="text"
                    required
                    placeholder="Coupon (e.g. FOUNDER10)"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    className="flex-grow rounded-xl border border-navy-200 bg-white px-3 py-1.5 text-xs text-navy-950 focus:outline-none dark:border-navy-800 dark:bg-navy-950 dark:text-white"
                  />
                  <button type="submit" className="rounded-xl bg-slate-900 text-white px-4 text-xs font-bold hover:bg-slate-800 dark:bg-white dark:text-navy-950">Apply</button>
                </form>
              ) : (
                <div className="text-[10px] text-emerald-500 font-bold flex items-center gap-1">
                  <Check className="h-4 w-4" /> 10% coupon applied successfully.
                </div>
              )}

              <div className="space-y-4">
                <div className="flex justify-between items-baseline">
                  <span className="text-xs font-bold text-navy-950 dark:text-white">Total Cost</span>
                  <span className="text-2xl font-black text-navy-950 dark:text-white font-heading">
                    ₹{finalTotal.toLocaleString("en-IN")}
                  </span>
                </div>

                <RNButton 
                  onClick={handleProceedPayment}
                  loading={paymentLoading}
                  variant="emerald" 
                  className="w-full font-bold uppercase tracking-wider text-xs py-3"
                >
                  Pay via Razorpay
                </RNButton>
              </div>
            </RNCard>
          </div>

        </RNContainer>
      </section>

      <RNFooter />
    </div>
  );
}
