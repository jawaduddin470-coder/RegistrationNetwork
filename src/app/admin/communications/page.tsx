"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { 
  Mail, MessageSquare, Phone, Bell, Send, 
  Settings, Clock, ShieldAlert, Award, FileSpreadsheet,
  Users, Briefcase, FileText, Check, X, RefreshCw, Plus, 
  ArrowLeft, Layers, Sparkles, AlertCircle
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

interface CommLog {
  id: string;
  recipient: string;
  channel: "email" | "whatsapp" | "sms" | "push";
  type: string;
  status: "sent" | "delivered" | "failed" | "pending";
  date: string;
  subject: string;
}

interface AutomationRule {
  id: string;
  trigger: string;
  actions: string[];
  active: boolean;
}

export default function AdminCommunicationsPage() {
  const router = useRouter();
  const { user, loading } = useAuth();

  // Role validation guard (only admins and executives can configure communication rules)
  useEffect(() => {
    if (!loading) {
      if (!user) {
        router.push("/auth/login");
      } else if (user.role !== "admin" && user.role !== "executive") {
        router.push("/dashboard");
      }
    }
  }, [user, loading, router]);

  // STATEFUL COMMUNICATIONS DATABASE (Simulates backend integrations)
  const [commLogs, setCommLogs] = useState<CommLog[]>([
    { id: "log-1", recipient: "founder@spacex-india.co", channel: "email", type: "Welcome", status: "delivered", date: "Today, 10:15 AM", subject: "Welcome to RegistrationNetwork!" },
    { id: "log-2", recipient: "9876501234", channel: "whatsapp", type: "OTP Verification", status: "delivered", date: "Today, 10:14 AM", subject: "Your OTP is 4821" },
    { id: "log-3", recipient: "amit@patelretail.in", channel: "email", type: "Invoice Generated", status: "sent", date: "Yesterday, 04:30 PM", subject: "Invoice INV-2026-8812 is ready" },
    { id: "log-4", recipient: "9898765432", channel: "sms", type: "Payment Failed Alert", status: "failed", date: "Yesterday, 04:29 PM", subject: "Payment fail retry" }
  ]);

  const [automationRules, setAutomationRules] = useState<AutomationRule[]>([
    { id: "rule-1", trigger: "Payment Succeeded", actions: ["Generate PDF Invoice", "Send confirmation email", "Notify assigned executive"], active: true },
    { id: "rule-2", trigger: "Documents Uploaded", actions: ["Create verification task", "Send WhatsApp confirmation"], active: true },
    { id: "rule-3", trigger: "Meeting Scheduled", actions: ["Send Google Meet link via email", "Trigger SMS 15 mins before"], active: false }
  ]);

  // Broadcast States
  const [broadcastTarget, setBroadcastTarget] = useState("all");
  const [broadcastChannel, setBroadcastChannel] = useState("email");
  const [broadcastSubject, setBroadcastSubject] = useState("");
  const [broadcastBody, setBroadcastBody] = useState("");
  const [broadcastSuccess, setBroadcastSuccess] = useState(false);

  // Template States
  const [activeTemplate, setActiveTemplate] = useState("welcome-email");
  const [templateContent, setTemplateContent] = useState(
    "Hi {{name}},\n\nWelcome to RegistrationNetwork! We are excited to help you incorporate {{businessName}}.\n\nBest,\nTeam RegNet"
  );

  const handleSendBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    if (!broadcastSubject || !broadcastBody) return;

    // Simulate sending broadcast
    const newLog: CommLog = {
      id: `log-${Date.now()}`,
      recipient: broadcastTarget === "all" ? "All Customers" : "Executives Pool",
      channel: broadcastChannel as any,
      type: "Broadcast Notification",
      status: "sent",
      date: "Just Now",
      subject: broadcastSubject
    };

    setCommLogs([newLog, ...commLogs]);
    setBroadcastSuccess(true);
    setBroadcastSubject("");
    setBroadcastBody("");
    setTimeout(() => setBroadcastSuccess(false), 3000);
  };

  const handleRetryFailedLog = (logId: string) => {
    setCommLogs((prev) =>
      prev.map((log) => {
        if (log.id === logId) {
          return { ...log, status: "sent", date: "Retrying Now..." };
        }
        return log;
      })
    );
    setTimeout(() => {
      setCommLogs((prev) =>
        prev.map((log) => {
          if (log.id === logId) {
            return { ...log, status: "delivered", date: "Just Now" };
          }
          return log;
        })
      );
    }, 1200);
  };

  const handleSaveTemplate = () => {
    alert("Email template draft saved successfully on production server.");
  };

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
            <span className="block text-[9px] text-emerald-500 font-bold uppercase tracking-widest">Automation & Communications Console</span>
            <h2 className="text-sm font-bold text-navy-950 dark:text-white font-heading">
              Broadcasting & Trigger Rules
            </h2>
          </div>
        </div>
      </header>

      {/* Main Content Workspace */}
      <main className="flex-grow p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-8">
        
        {/* Top Split: Broadcast dispatcher & trigger flowcharts */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* 1. Send Broadcast Panel */}
          <div className="lg:col-span-6">
            <RNCard hoverEffect={false} className="p-6 space-y-6">
              <div className="border-b dark:border-navy-900 pb-3">
                <h3 className="font-bold text-sm text-navy-950 dark:text-white font-heading">Dispatch Broadcast Message</h3>
                <p className="text-[10px] text-slate-400 mt-0.5">Send custom messages across target notifications channels.</p>
              </div>

              {broadcastSuccess && (
                <div className="p-3 bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400 rounded-xl text-xs font-bold flex items-center gap-2">
                  <Check className="h-4 w-4" /> Broadcast dispatched successfully.
                </div>
              )}

              <form onSubmit={handleSendBroadcast} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <RNSelect
                    label="Target Users"
                    options={[
                      { value: "all", label: "All Customers" },
                      { value: "executives", label: "Legal Executives" }
                    ]}
                    value={broadcastTarget}
                    onChange={(e) => setBroadcastTarget(e.target.value)}
                  />
                  <RNSelect
                    label="Target Channel"
                    options={[
                      { value: "email", label: "Email (Resend/SendGrid)" },
                      { value: "whatsapp", label: "WhatsApp (Twilio API)" },
                      { value: "sms", label: "SMS (MSG91 gateway)" }
                    ]}
                    value={broadcastChannel}
                    onChange={(e) => setBroadcastChannel(e.target.value)}
                  />
                </div>

                <RNInput
                  label="Subject / Header"
                  required
                  placeholder="e.g. New MCA SPICe+ filing compliance rule"
                  value={broadcastSubject}
                  onChange={(e) => setBroadcastSubject(e.target.value)}
                />

                <div>
                  <label className="block text-xs font-semibold text-navy-800 dark:text-navy-200 mb-1">Message Body</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Write broadcast text content..."
                    value={broadcastBody}
                    onChange={(e) => setBroadcastBody(e.target.value)}
                    className="w-full rounded-xl border border-navy-200 bg-white px-3 py-2 text-xs text-navy-950 focus:outline-none dark:border-navy-800 dark:bg-navy-950"
                  />
                </div>

                <RNButton type="submit" variant="emerald" className="w-full gap-2 text-xs font-bold uppercase py-3">
                  <Send className="h-4 w-4" /> Send Broadcast
                </RNButton>
              </form>
            </RNCard>
          </div>

          {/* 2. Automation Flowchart Rules */}
          <div className="lg:col-span-6 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">Trigger Rule Workflows</h3>
            <div className="space-y-4">
              {automationRules.map((rule) => (
                <RNCard key={rule.id} hoverEffect={false} className="p-5 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] text-emerald-500 font-bold uppercase">Trigger: {rule.trigger}</span>
                    <button
                      onClick={() => setAutomationRules(
                        automationRules.map(r => r.id === rule.id ? { ...r, active: !r.active } : r)
                      )}
                      className={`rounded-full px-3 py-1 text-[9px] font-bold uppercase transition-premium cursor-pointer ${
                        rule.active 
                          ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400"
                          : "bg-slate-100 text-slate-400 dark:bg-navy-900"
                      }`}
                    >
                      {rule.active ? "Active" : "Inactive"}
                    </button>
                  </div>

                  <div className="space-y-2 pl-3 border-l dark:border-navy-900">
                    {rule.actions.map((act, i) => (
                      <div key={i} className="text-xs text-slate-400 flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-slate-350" />
                        <span>Action {i + 1}: {act}</span>
                      </div>
                    ))}
                  </div>
                </RNCard>
              ))}
            </div>
          </div>
        </div>

        {/* Dynamic Email Template Editor */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">Template Manager</h3>
          <RNCard hoverEffect={false} className="p-6 md:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 border-b dark:border-navy-900 pb-4">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-navy-950 dark:text-white">Email & WhatsApp Templates</h4>
                <p className="text-[10px] text-slate-400 mt-0.5">Customize default system notification HTML templates.</p>
              </div>

              <div className="w-48">
                <RNSelect
                  options={[
                    { value: "welcome-email", label: "Welcome Email Template" },
                    { value: "otp-sms", label: "OTP WhatsApp/SMS Template" },
                    { value: "invoice-email", label: "Invoice Ready Template" }
                  ]}
                  value={activeTemplate}
                  onChange={(e) => {
                    setActiveTemplate(e.target.value);
                    if (e.target.value === "welcome-email") {
                      setTemplateContent("Hi {{name}},\n\nWelcome to RegistrationNetwork! We are excited to help you incorporate {{businessName}}.\n\nBest,\nTeam RegNet");
                    } else if (e.target.value === "otp-sms") {
                      setTemplateContent("Your RegistrationNetwork verification code is {{otp}}. Valid for 10 minutes.");
                    } else {
                      setTemplateContent("Hi {{name}},\n\nYour invoice {{invoiceNum}} is ready for download. View your details on your startup dashboard.");
                    }
                  }}
                />
              </div>
            </div>

            <div className="space-y-4">
              <textarea
                rows={6}
                value={templateContent}
                onChange={(e) => setTemplateContent(e.target.value)}
                className="w-full rounded-xl border border-navy-200 bg-white p-4 text-xs font-mono text-navy-950 focus:outline-none dark:border-navy-800 dark:bg-navy-950 dark:text-white"
              />
              <div className="flex justify-end">
                <RNButton onClick={handleSaveTemplate} variant="emerald" className="text-xs font-bold uppercase">
                  Save Template Draft
                </RNButton>
              </div>
            </div>
          </RNCard>
        </div>

        {/* Chronological delivery logs */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">Communication Delivery Logs</h3>
          <div className="space-y-3">
            {commLogs.map((log) => (
              <div key={log.id} className="p-4 rounded-xl border border-navy-100 bg-white dark:border-navy-900 dark:bg-navy-950/20 text-xs flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                <div className="space-y-1">
                  <div className="flex gap-2 items-center">
                    <RNBadge variant={log.status === "delivered" ? "emerald" : log.status === "failed" ? "error" : "warning"}>
                      {log.status}
                    </RNBadge>
                    <span className="text-[10px] text-slate-400 font-bold">{log.date} • Channel: {log.channel.toUpperCase()}</span>
                  </div>
                  <h4 className="font-bold text-navy-950 dark:text-white">{log.subject}</h4>
                  <span className="block text-[10px] text-slate-400">To: {log.recipient}</span>
                </div>

                {log.status === "failed" && (
                  <button
                    onClick={() => handleRetryFailedLog(log.id)}
                    className="flex items-center gap-1.5 rounded-lg bg-emerald-500 text-navy-950 px-3.5 py-1.5 text-[10px] font-bold hover:bg-emerald-400 transition-premium cursor-pointer"
                  >
                    <RefreshCw className="h-3 w-3" /> Retry Dispatch
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

      </main>

      <RNFooter />
    </div>
  );
}
