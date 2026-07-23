"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { 
  DollarSign, ArrowLeft, ArrowUpRight, TrendingUp, 
  FileCheck, ShieldCheck, X, Check, RefreshCw, BarChart3, 
  Award, FileSpreadsheet, Users, Briefcase, FileText
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import RNNavbar from "@/components/rn/RNNavbar";
import RNFooter from "@/components/rn/RNFooter";
import RNButton from "@/components/rn/RNButton";
import RNCard from "@/components/rn/RNCard";
import RNContainer from "@/components/rn/RNContainer";
import RNBadge from "@/components/rn/RNBadge";
import RNInput from "@/components/rn/RNInput";
import RNSelect from "@/components/rn/RNSelect";

interface Transaction {
  id: string;
  clientName: string;
  service: string;
  amount: number;
  gst: number;
  date: string;
  status: "successful" | "pending" | "refunded";
  gateway: "Razorpay" | "Stripe";
}

interface RefundRequest {
  id: string;
  txId: string;
  clientName: string;
  service: string;
  amount: number;
  reason: string;
  status: "pending" | "approved" | "rejected";
  date: string;
}

export default function AdminFinancePage() {
  const router = useRouter();
  const { user, loading, logout } = useAuth();

  // Role validation guard (only admins can access financial metrics)
  useEffect(() => {
    if (!loading) {
      if (!user) {
        router.push("/auth/login");
      } else if (user.role !== "admin") {
        router.push("/dashboard");
      }
    }
  }, [user, loading, router]);

  // STATEFUL FINANCIAL DATABASE (Simulates backend mutations)
  const [transactions, setTransactions] = useState<Transaction[]>([
    { id: "tx-1", clientName: "Merajuddin", service: "Private Limited Company", amount: 5999, gst: 1080, date: "July 23, 2026", status: "successful", gateway: "Razorpay" },
    { id: "tx-2", clientName: "Amit Patel", service: "GST Registration Filing", amount: 1499, gst: 270, date: "July 24, 2026", status: "successful", gateway: "Razorpay" },
    { id: "tx-3", clientName: "Vikram Sen", service: "LLP Incorporation", amount: 4999, gst: 900, date: "July 22, 2026", status: "refunded", gateway: "Stripe" },
    { id: "tx-4", clientName: "Rahul Khanna", service: "Trademark Registration", amount: 4500, gst: 810, date: "July 24, 2026", status: "pending", gateway: "Razorpay" }
  ]);

  const [refundRequests, setRefundRequests] = useState<RefundRequest[]>([
    { id: "ref-1", txId: "tx-3", clientName: "Vikram Sen", service: "LLP Incorporation", amount: 4999, reason: "Decided to file as Proprietorship instead.", status: "approved", date: "July 23, 2026" },
    { id: "ref-2", txId: "tx-4", clientName: "Rahul Khanna", service: "Trademark Registration", amount: 4500, reason: "Incorrect brand name class selected.", status: "pending", date: "July 24, 2026" }
  ]);

  // Financial aggregates
  const successfulTx = transactions.filter(t => t.status === "successful");
  const totalRevenue = successfulTx.reduce((acc, t) => acc + t.amount, 0);
  const totalGst = successfulTx.reduce((acc, t) => acc + t.gst, 0);
  const pendingRevenue = transactions.filter(t => t.status === "pending").reduce((acc, t) => acc + t.amount, 0);

  // Refund actions
  const handleApproveRefund = (refId: string, txId: string) => {
    setRefundRequests(refundRequests.map(r => r.id === refId ? { ...r, status: "approved" } : r));
    setTransactions(transactions.map(t => t.id === txId ? { ...t, status: "refunded" } : t));
    alert("Refund request marked: Approved and processed via Razorpay API.");
  };

  const handleRejectRefund = (refId: string) => {
    setRefundRequests(refundRequests.map(r => r.id === refId ? { ...r, status: "rejected" } : r));
    alert("Refund request marked: Rejected.");
  };

  if (loading || !user) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-slate-50 dark:bg-navy-950">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-emerald-500" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-navy-950 flex flex-col font-sans text-navy-950 dark:text-slate-200">
      
      {/* Header */}
      <header className="h-16 border-b border-navy-100/50 bg-white/80 backdrop-blur-md dark:border-navy-900/50 dark:bg-navy-950/80 sticky top-0 z-30 flex items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4">
          <Link href="/admin">
            <button className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-navy-900 cursor-pointer">
              <ArrowLeft className="h-5 w-5" />
            </button>
          </Link>
          <div>
            <span className="block text-[9px] text-emerald-500 font-bold uppercase tracking-widest">Financial Management Shell</span>
            <h2 className="text-sm font-bold text-navy-950 dark:text-white font-heading">
              Billing Ledger & Taxes
            </h2>
          </div>
        </div>
      </header>

      {/* Main Panel Content */}
      <main className="flex-grow p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-8">
        
        {/* Financial metrics summary cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <RNCard hoverEffect={false} className="p-5 space-y-2">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Net Service Revenue</span>
            <span className="text-2xl font-black text-navy-950 dark:text-white font-heading">
              ₹{totalRevenue.toLocaleString("en-IN")}
            </span>
          </RNCard>

          <RNCard hoverEffect={false} className="p-5 space-y-2">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">GST Tax Collected</span>
            <span className="text-2xl font-black text-navy-950 dark:text-white font-heading">
              ₹{totalGst.toLocaleString("en-IN")}
            </span>
          </RNCard>

          <RNCard hoverEffect={false} className="p-5 space-y-2">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Pending Gateway Fees</span>
            <span className="text-2xl font-black text-navy-950 dark:text-white font-heading text-amber-500">
              ₹{pendingRevenue.toLocaleString("en-IN")}
            </span>
          </RNCard>

          <RNCard hoverEffect={false} className="p-5 space-y-2">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Refund Claims</span>
            <span className="text-2xl font-black text-navy-950 dark:text-white font-heading">
              {refundRequests.filter(r => r.status === "pending").length} Pending
            </span>
          </RNCard>
        </div>

        {/* Top selling services grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Top Selling Services */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">Revenue Contribution</h3>
            <RNCard hoverEffect={false} className="p-5 space-y-4 bg-white dark:bg-navy-950/40 glass-effect">
              <div className="space-y-3 text-xs text-slate-400">
                <div className="flex justify-between"><span>Private Limited Company</span> <span className="font-bold text-navy-950 dark:text-white">65%</span></div>
                <div className="h-1.5 w-full bg-slate-100 dark:bg-navy-900 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500" style={{ width: "65%" }} />
                </div>
                <div className="flex justify-between"><span>LLP Registrations</span> <span className="font-bold text-navy-950 dark:text-white">20%</span></div>
                <div className="h-1.5 w-full bg-slate-100 dark:bg-navy-900 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500" style={{ width: "20%" }} />
                </div>
                <div className="flex justify-between"><span>GST Filing & Setup</span> <span className="font-bold text-navy-950 dark:text-white">15%</span></div>
                <div className="h-1.5 w-full bg-slate-100 dark:bg-navy-900 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500" style={{ width: "15%" }} />
                </div>
              </div>
            </RNCard>
          </div>

          {/* Refund claims desk */}
          <div className="lg:col-span-8 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">Refund Claims Queue</h3>
            <div className="space-y-3">
              {refundRequests.map((req) => (
                <div key={req.id} className="p-4 rounded-xl border border-navy-100 bg-white dark:border-navy-900 dark:bg-navy-950/20 text-xs flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                  <div className="space-y-1">
                    <div className="flex gap-2 items-center">
                      <RNBadge variant={req.status === "approved" ? "emerald" : req.status === "rejected" ? "error" : "warning"}>
                        {req.status}
                      </RNBadge>
                      <span className="text-[10px] text-slate-400 font-bold">Client: {req.clientName}</span>
                    </div>
                    <span className="block font-bold text-navy-950 dark:text-white">{req.service}</span>
                    <p className="text-[10px] text-slate-400">Reason: {req.reason}</p>
                  </div>

                  <div className="flex items-center gap-4 flex-shrink-0">
                    <span className="font-extrabold text-navy-950 dark:text-white">₹{req.amount}</span>
                    {req.status === "pending" && (
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleApproveRefund(req.id, req.txId)}
                          className="rounded-lg bg-emerald-500 text-navy-950 px-3 py-1.5 text-[10px] font-bold hover:bg-emerald-400 transition-premium cursor-pointer"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => handleRejectRefund(req.id)}
                          className="rounded-lg bg-red-500 text-white px-3 py-1.5 text-[10px] font-bold hover:bg-red-600 transition-premium cursor-pointer"
                        >
                          Reject
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Transactions Table logs */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">Transaction History</h3>
          <div className="overflow-x-auto rounded-xl border border-navy-100 dark:border-navy-900 bg-white dark:bg-navy-950/40 glass-effect">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="border-b border-navy-100 dark:border-navy-900 bg-slate-50 dark:bg-navy-950/50 font-bold uppercase text-navy-950 dark:text-white">
                  <th className="p-4">Tx ID</th>
                  <th className="p-4">Customer</th>
                  <th className="p-4">Service</th>
                  <th className="p-4">Amount</th>
                  <th className="p-4">GST Tax</th>
                  <th className="p-4">Gateway</th>
                  <th className="p-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-navy-900 text-slate-400 font-medium">
                {transactions.map((tx) => (
                  <tr key={tx.id}>
                    <td className="p-4 font-mono font-bold text-navy-950 dark:text-slate-200">{tx.id}</td>
                    <td className="p-4">{tx.clientName}</td>
                    <td className="p-4">{tx.service}</td>
                    <td className="p-4 font-bold text-navy-950 dark:text-white">₹{tx.amount.toLocaleString("en-IN")}</td>
                    <td className="p-4">₹{tx.gst}</td>
                    <td className="p-4">{tx.gateway}</td>
                    <td className="p-4">
                      <RNBadge variant={tx.status === "successful" ? "emerald" : tx.status === "refunded" ? "neutral" : "warning"}>
                        {tx.status}
                      </RNBadge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </main>

      <RNFooter />
    </div>
  );
}
