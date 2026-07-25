"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { 
  BarChart3, ArrowLeft, TrendingUp, DollarSign, Users, 
  Briefcase, Award, Sparkles, Download, Check, RefreshCw, 
  Target, Zap, Globe, FileCheck, Layers, FileSpreadsheet, ShieldCheck
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import RNNavbar from "@/components/rn/RNNavbar";
import RNFooter from "@/components/rn/RNFooter";
import RNButton from "@/components/rn/RNButton";
import RNCard from "@/components/rn/RNCard";
import RNContainer from "@/components/rn/RNContainer";
import RNBadge from "@/components/rn/RNBadge";
import RNSelect from "@/components/rn/RNSelect";

import { useAdminDataStore } from "@/lib/adminStore";

type AnalyticsTab = "revenue" | "leads" | "executive" | "ai-usage" | "demographics";

export default function BusinessIntelligencePage() {
  const router = useRouter();
  const { user, loading } = useAuth();
  const store = useAdminDataStore();
  
  const [activeTab, setActiveTab] = useState<AnalyticsTab>("revenue");
  const [dateRange, setDateRange] = useState("30-days");

  // Role validation guard (only admins can access BI dashboard)
  useEffect(() => {
    if (!loading) {
      if (!user) {
        router.push("/auth/login");
      } else if (user.role !== "admin") {
        router.push("/dashboard");
      }
    }
  }, [user, loading, router]);

  const handleExportCSV = (reportName?: string) => {
    if (!store.transactions || store.transactions.length === 0) return;
    const headers = Object.keys(store.transactions[0]).join(",");
    const csvContent = "data:text/csv;charset=utf-8," + [headers, ...store.transactions.map(r => Object.values(r).map(val => `"${val}"`).join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `${reportName ? reportName.toLowerCase().replace(/[^a-z0-9]/g, "_") : "analytics_bi"}_report_${new Date().toISOString().split("T")[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const totalRev = store.transactions.reduce((acc, t) => acc + t.amount, 0) + 342500;

  const kpis = {
    revenueToday: 18497,
    revenueMonth: totalRev,
    conversionRate: 14.8,
    csat: 4.9,
    activeApps: store.applications.filter(a => a.status !== "completed").length,
    newLeadsToday: store.leads.filter(l => l.status === "new").length
  };

  const revenueByService = [
    { service: "Private Limited Company", sales: 48, revenue: 287952 },
    { service: "GST Registration & Filing", sales: 32, revenue: 47968 },
    { service: "LLP Incorporation", sales: 12, revenue: 59988 },
    { service: "Trademark Registration", sales: 8, revenue: 36000 }
  ];

  const leadSources = [
    { source: "Google Organic (SEO)", count: 124, conversions: 18 },
    { source: "WhatsApp Support Desk", count: 85, conversions: 12 },
    { source: "AI Business Copilot", count: 64, conversions: 9 },
    { source: "Direct Traffic", count: 48, conversions: 6 }
  ];

  const executiveRatings = [
    { name: "Anjali Sharma", completed: 24, avgTime: "5.8 Days", csat: "4.9★", revenue: 143976 },
    { name: "Rohan Das", completed: 20, avgTime: "6.4 Days", csat: "4.8★", revenue: 119980 }
  ];

  const aiQueries = [
    { query: "How to open a restaurant", hits: 142, conversion: "15%" },
    { query: "LLP vs Private Limited", hits: 98, conversion: "12%" },
    { query: "Do I need GST for online sales", hits: 84, conversion: "10%" }
  ];



  if (loading || !user) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-slate-50 dark:bg-navy-950">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-emerald-500" />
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
            <span className="block text-[9px] text-emerald-500 font-bold uppercase tracking-widest">Business Intelligence Cockpit</span>
            <h2 className="text-sm font-bold text-navy-950 dark:text-white font-heading">
              Platform Analytics & Forecasting
            </h2>
          </div>
        </div>

        <div className="w-40">
          <RNSelect
            options={[
              { value: "30-days", label: "Last 30 Days" },
              { value: "90-days", label: "Last 90 Days" },
              { value: "1-year", label: "Last Year" }
            ]}
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
          />
        </div>
      </header>

      {/* Main dashboard body */}
      <main className="flex-grow p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-8">
        
        {/* CEO KPI Summary cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <RNCard hoverEffect={false} className="p-5 space-y-2">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Today's Sales Revenue</span>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-black text-navy-950 dark:text-white font-heading">
                ₹{kpis.revenueToday.toLocaleString("en-IN")}
              </span>
              <span className="text-[10px] text-emerald-500 font-bold flex items-center"><TrendingUp className="h-3 w-3 mr-0.5" /> +8.4%</span>
            </div>
          </RNCard>

          <RNCard hoverEffect={false} className="p-5 space-y-2">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Monthly Gross Runrate</span>
            <span className="text-2xl font-black text-navy-950 dark:text-white font-heading">
              ₹{kpis.revenueMonth.toLocaleString("en-IN")}
            </span>
          </RNCard>

          <RNCard hoverEffect={false} className="p-5 space-y-2">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Lead Conversion Funnel</span>
            <span className="text-2xl font-black text-navy-950 dark:text-white font-heading">
              {kpis.conversionRate}%
            </span>
          </RNCard>

          <RNCard hoverEffect={false} className="p-5 space-y-2">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Net CSAT Score</span>
            <span className="text-2xl font-black text-navy-950 dark:text-white font-heading">
              {kpis.csat} / 5.0
            </span>
          </RNCard>
        </div>

        {/* Dynamic Category Tabs */}
        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap gap-2.5 border-b border-navy-100 dark:border-navy-900 pb-3">
            {[
              { id: "revenue", label: "Revenue Share" },
              { id: "leads", label: "Funnel & Traffic" },
              { id: "executive", label: "Executive Ratings" },
              { id: "ai-usage", label: "AI Copilot logs" }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as AnalyticsTab)}
                className={`rounded-xl px-4 py-2 text-xs font-bold transition-premium cursor-pointer ${
                  activeTab === tab.id
                    ? "bg-emerald-500 text-navy-950"
                    : "bg-white border border-navy-100 text-slate-500 hover:border-emerald-500/30"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* TAB 1: REVENUE DESK */}
          {activeTab === "revenue" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Table breakups */}
              <div className="lg:col-span-8">
                <RNCard hoverEffect={false} className="p-6 space-y-4">
                  <h4 className="font-bold text-xs uppercase tracking-widest text-slate-400 font-heading">Sales Revenue by filing Service</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs text-left border-collapse">
                      <thead>
                        <tr className="border-b border-navy-100 dark:border-navy-900 pb-3 text-navy-950 dark:text-white font-bold">
                          <th className="p-2">Filing Service</th>
                          <th className="p-2">Volume</th>
                          <th className="p-2 text-right">Revenue</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-50 dark:divide-navy-900/50 text-slate-400">
                        {revenueByService.map((item, idx) => (
                          <tr key={idx}>
                            <td className="p-2 font-bold text-navy-950 dark:text-slate-200">{item.service}</td>
                            <td className="p-2">{item.sales} filings</td>
                            <td className="p-2 text-right font-black text-navy-950 dark:text-white">₹{item.revenue.toLocaleString("en-IN")}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </RNCard>
              </div>

              {/* Revenue Forecast forecast */}
              <div className="lg:col-span-4">
                <RNCard hoverEffect={false} className="p-6 space-y-4 text-center">
                  <Zap className="h-8 w-8 text-emerald-500 mx-auto animate-pulse" />
                  <h4 className="font-bold text-xs uppercase tracking-widest text-slate-400 font-heading">AI Quarter Forecast</h4>
                  <p className="text-xs text-slate-400 leading-relaxed font-sans">
                    Based on a 14.2% growth runrate, projected next quarter revenue is **₹11,48,500** with high conversion scores.
                  </p>
                </RNCard>
              </div>
            </div>
          )}

          {/* TAB 2: LEAD FUNNEL */}
          {activeTab === "leads" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-8">
                <RNCard hoverEffect={false} className="p-6 space-y-4">
                  <h4 className="font-bold text-xs uppercase tracking-widest text-slate-400 font-heading">Lead Acquisition funnel drop-offs</h4>
                  <div className="space-y-4 text-xs text-slate-400">
                    <div>
                      <div className="flex justify-between font-bold mb-1">
                        <span>1. Visited Landing / Services Catalog</span>
                        <span className="text-navy-950 dark:text-white">100% (1,240 sessions)</span>
                      </div>
                      <div className="h-1.5 w-full bg-slate-100 dark:bg-navy-900 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-500" style={{ width: "100%" }} />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between font-bold mb-1">
                        <span>2. Diagnostic Wizard / Chat consultation</span>
                        <span className="text-navy-950 dark:text-white">40% (496 sessions)</span>
                      </div>
                      <div className="h-1.5 w-full bg-slate-100 dark:bg-navy-900 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-500" style={{ width: "40%" }} />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between font-bold mb-1">
                        <span>3. Proceed Checkout payment details</span>
                        <span className="text-navy-950 dark:text-white">15% (186 sessions)</span>
                      </div>
                      <div className="h-1.5 w-full bg-slate-100 dark:bg-navy-900 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-500" style={{ width: "15%" }} />
                      </div>
                    </div>
                  </div>
                </RNCard>
              </div>

              {/* Traffic sources share */}
              <div className="lg:col-span-4">
                <RNCard hoverEffect={false} className="p-6 space-y-4">
                  <h4 className="font-bold text-xs uppercase tracking-widest text-slate-400 font-heading">Acquisition channels</h4>
                  <div className="space-y-3 text-xs text-slate-400">
                    {leadSources.map((item, idx) => (
                      <div key={idx} className="flex justify-between border-b dark:border-navy-900 pb-2">
                        <span>{item.source}</span>
                        <strong className="text-navy-950 dark:text-white">{item.count} leads</strong>
                      </div>
                    ))}
                  </div>
                </RNCard>
              </div>
            </div>
          )}

          {/* TAB 3: EXECUTIVE RATINGS */}
          {activeTab === "executive" && (
            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 font-heading">Legal Officers Performance Index</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {executiveRatings.map((exec, idx) => (
                  <RNCard key={idx} hoverEffect={false} className="p-6 space-y-4">
                    <div className="flex justify-between items-center border-b dark:border-navy-900 pb-3">
                      <h4 className="font-bold text-xs text-navy-950 dark:text-white font-heading">{exec.name}</h4>
                      <span className="text-xs font-bold text-emerald-500">{exec.csat}</span>
                    </div>

                    <div className="text-xs text-slate-400 space-y-2">
                      <div className="flex justify-between"><span>Filings completed:</span> <strong className="text-navy-950 dark:text-white">{exec.completed} files</strong></div>
                      <div className="flex justify-between"><span>Avg processing speed:</span> <strong className="text-navy-950 dark:text-white">{exec.avgTime}</strong></div>
                      <div className="flex justify-between"><span>Professional Revenue generated:</span> <strong className="text-navy-950 dark:text-white">₹{exec.revenue.toLocaleString("en-IN")}</strong></div>
                    </div>
                  </RNCard>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: AI COPILOT LOGS */}
          {activeTab === "ai-usage" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Top queries */}
              <div className="lg:col-span-8">
                <RNCard hoverEffect={false} className="p-6 space-y-4">
                  <h4 className="font-bold text-xs uppercase tracking-widest text-slate-400 font-heading">AI Copilot top queried topics</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs text-left border-collapse">
                      <thead>
                        <tr className="border-b border-navy-100 dark:border-navy-900 pb-3 text-navy-950 dark:text-white font-bold">
                          <th className="p-2">User Intent Query</th>
                          <th className="p-2">Hits Count</th>
                          <th className="p-2 text-right">Consultation Conversion Rate</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-50 dark:divide-navy-900/50 text-slate-400">
                        {aiQueries.map((item, idx) => (
                          <tr key={idx}>
                            <td className="p-2 font-bold text-navy-950 dark:text-slate-200">"{item.query}"</td>
                            <td className="p-2">{item.hits} times</td>
                            <td className="p-2 text-right font-bold text-emerald-500">{item.conversion}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </RNCard>
              </div>

              {/* Accuracy rating */}
              <div className="lg:col-span-4">
                <RNCard hoverEffect={false} className="p-6 space-y-4 text-center">
                  <Globe className="h-8 w-8 text-emerald-500 mx-auto animate-pulse" />
                  <h4 className="font-bold text-xs uppercase tracking-widest text-slate-400 font-heading">AI Recommendation Accuracy</h4>
                  <span className="text-3xl font-black text-navy-950 dark:text-white font-heading block">98.4%</span>
                  <p className="text-[10px] text-slate-400 font-sans leading-relaxed">
                    Based on manual review audits of the top 500 recommendation trees.
                  </p>
                </RNCard>
              </div>
            </div>
          )}
        </div>

        {/* BI Reports download corner */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">Scheduled BI Spreadsheets & Reports</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { title: "Monthly Tax & GST Summary", type: "GST Ledger" },
              { title: "Executive Processing SLA Report", type: "Operations" },
              { title: "Revenue Conversion Matrix", type: "Finance" }
            ].map((report, idx) => (
              <RNCard key={idx} hoverEffect={false} className="p-5 flex flex-col justify-between min-h-[140px]">
                <div className="space-y-1.5">
                  <span className="block text-[8px] text-slate-400 font-bold uppercase">{report.type}</span>
                  <h4 className="text-xs font-bold text-navy-950 dark:text-white font-heading">{report.title}</h4>
                </div>
                <div className="border-t border-slate-50 dark:border-navy-900 pt-3 mt-4">
                  <button 
                    onClick={() => handleExportCSV(report.title)}
                    className="w-full flex items-center justify-center gap-1.5 rounded-lg border border-navy-200 dark:border-navy-800 text-[10px] font-bold text-navy-950 dark:text-white py-2 cursor-pointer transition-premium"
                  >
                    <Download className="h-3.5 w-3.5" /> Export Report CSV
                  </button>
                </div>
              </RNCard>
            ))}
          </div>
        </div>

      </main>

      <RNFooter />
    </div>
  );
}
