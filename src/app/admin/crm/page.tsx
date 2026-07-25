"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Building2, Users, FileText, CreditCard, Calendar, 
  MessageSquare, Settings, LogOut, ChevronLeft, Menu, 
  Search, Bell, User, Plus, Award, ShieldCheck, Check, 
  AlertCircle, Download, Trash2, CalendarRange, Video, 
  PhoneCall, Upload, Eye, RefreshCw, X, HelpCircle, ArrowRight,
  TrendingUp, BarChart3, Briefcase, FileSpreadsheet,
  Globe, ShieldAlert, BookOpen, Layers, DollarSign, FileCheck, CheckSquare, Edit, Edit3, Trash,
  ChevronRight, ArrowLeftRight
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

import { useAdminDataStore } from "@/lib/adminStore";

type CRMStage = 
  | "new-lead"
  | "contacted"
  | "consultation-scheduled"
  | "documents-received"
  | "application-started"
  | "payment-received"
  | "registration-in-progress"
  | "completed"
  | "long-term-customer";

interface CRMLead {
  id: string;
  name: string;
  phone: string;
  email: string;
  businessName: string;
  service: string;
  source: string;
  stage: CRMStage;
  assignedExecutive: string;
  priority: "high" | "medium" | "low";
  expectedRevenue: number;
  notes: string[];
  timeline: Array<{ type: "call" | "email" | "system" | "note"; text: string; date: string }>;
}

export default function CRMWorkspacePage() {
  const router = useRouter();
  const { user, loading, logout } = useAuth();
  
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Auth protection guard (ensure only executive or admin roles access CRM)
  useEffect(() => {
    if (!loading) {
      if (!user) {
        router.push("/auth/login");
      } else if (user.role !== "admin" && user.role !== "executive") {
        router.push("/dashboard");
      }
    }
  }, [user, loading, router]);

  // CRM STATEFUL MOCK DATABASE (Updates in real-time)
  const [leads, setLeads] = useState<CRMLead[]>([
    {
      id: "crm-1",
      name: "Rohit Deshmukh",
      phone: "9876501122",
      email: "rohit@deshmukhventures.in",
      businessName: "Deshmukh Agro-Tech",
      service: "pvt-ltd",
      source: "Google Search",
      stage: "new-lead",
      assignedExecutive: "Rohan Das",
      priority: "high",
      expectedRevenue: 5999,
      notes: ["Looking to incorporate with 3 partners.", "Requested brochure on stamp duties."],
      timeline: [
        { type: "system", text: "Lead registered via website contact form", date: "Today, 10:15 AM" }
      ]
    },
    {
      id: "crm-2",
      name: "Shreya Ghoshal",
      phone: "9822334455",
      email: "shreya@melodybites.co",
      businessName: "Melody Bites Cloud Kitchen",
      service: "fssai-license",
      source: "WhatsApp Chat Link",
      stage: "contacted",
      assignedExecutive: "Anjali Sharma",
      priority: "medium",
      expectedRevenue: 1999,
      notes: ["Requires basic food license for cloud kitchen Swiggy listings."],
      timeline: [
        { type: "call", text: "Outgoing call by Anjali Sharma: Client confirmed office address", date: "Yesterday, 02:30 PM" },
        { type: "system", text: "Lead stage updated to: Contacted", date: "Yesterday, 02:30 PM" }
      ]
    },
    {
      id: "crm-3",
      name: "Abhinav Bindra",
      phone: "9898987654",
      email: "abhinav@goldshoot.com",
      businessName: "GoldShoot Sports Academy LLP",
      service: "llp",
      source: "AI Copilot recommendation",
      stage: "consultation-scheduled",
      assignedExecutive: "Rohan Das",
      priority: "high",
      expectedRevenue: 4999,
      notes: ["Schedule Google Meet call to verify partnership deed limits."],
      timeline: [
        { type: "note", text: "Scheduled Google Meet call on July 24 at 11 AM", date: "Today, 09:00 AM" }
      ]
    }
  ]);

  // Selected Lead Details Sidebar
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(null);
  const selectedLead = leads.find((l) => l.id === selectedLeadId);

  // New Lead Form States
  const [showAddLeadModal, setShowAddLeadModal] = useState(false);
  const [newLeadForm, setNewLeadForm] = useState({
    name: "",
    phone: "",
    email: "",
    businessName: "",
    service: "pvt-ltd",
    source: "Google Search",
    priority: "medium" as "high" | "medium" | "low"
  });

  // Schedule Meeting states
  const [showMeetingModal, setShowMeetingModal] = useState(false);
  const [meetingForm, setMeetingForm] = useState({
    title: "",
    date: "",
    time: "",
    link: "https://meet.google.com/xyz-pdqr-abc"
  });

  // Note Input State
  const [newNoteText, setNewNoteText] = useState("");

  const pipelineStages: Array<{ id: CRMStage; label: string }> = [
    { id: "new-lead", label: "New Lead" },
    { id: "contacted", label: "Contacted" },
    { id: "consultation-scheduled", label: "Consultation Scheduled" },
    { id: "documents-received", label: "Docs Received" },
    { id: "application-started", label: "App Started" },
    { id: "payment-received", label: "Payment Received" },
    { id: "registration-in-progress", label: "Filing In Progress" },
    { id: "completed", label: "Completed" },
    { id: "long-term-customer", label: "Long-term" }
  ];

  // Shift Lead Stage
  const handleShiftStage = (leadId: string, direction: "next" | "prev") => {
    setLeads((prevLeads) =>
      prevLeads.map((lead) => {
        if (lead.id === leadId) {
          const currentIndex = pipelineStages.findIndex((s) => s.id === lead.stage);
          let nextIndex = currentIndex;
          if (direction === "next" && currentIndex < pipelineStages.length - 1) {
            nextIndex++;
          } else if (direction === "prev" && currentIndex > 0) {
            nextIndex--;
          }
          const nextStage = pipelineStages[nextIndex].id;
          return {
            ...lead,
            stage: nextStage,
            timeline: [
              {
                type: "system",
                text: `Lead stage updated to: ${pipelineStages[nextIndex].label}`,
                date: "Just Now"
              },
              ...lead.timeline
            ]
          };
        }
        return lead;
      })
    );
  };

  // Add Lead
  const handleAddLead = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLeadForm.name || !newLeadForm.phone) return;

    const newLead: CRMLead = {
      id: `crm-${Date.now()}`,
      name: newLeadForm.name,
      phone: newLeadForm.phone,
      email: newLeadForm.email,
      businessName: newLeadForm.businessName,
      service: newLeadForm.service,
      source: newLeadForm.source,
      stage: "new-lead",
      assignedExecutive: "Rohan Das",
      priority: newLeadForm.priority,
      expectedRevenue: newLeadForm.service === "pvt-ltd" ? 5999 : 1999,
      notes: [],
      timeline: [
        { type: "system", text: "Lead manually registered in CRM panel", date: "Just Now" }
      ]
    };

    setLeads([newLead, ...leads]);
    setShowAddLeadModal(false);
    setNewLeadForm({ name: "", phone: "", email: "", businessName: "", service: "pvt-ltd", source: "Google Search", priority: "medium" });
  };

  // Add Note to Selected Lead
  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteText || !selectedLeadId) return;

    setLeads((prev) =>
      prev.map((l) => {
        if (l.id === selectedLeadId) {
          return {
            ...l,
            notes: [newNoteText, ...l.notes],
            timeline: [
              { type: "note", text: `Note added: "${newNoteText}"`, date: "Just Now" },
              ...l.timeline
            ]
          };
        }
        return l;
      })
    );
    setNewNoteText("");
  };

  // Schedule Consultation Meeting
  const handleScheduleMeeting = (e: React.FormEvent) => {
    e.preventDefault();
    if (!meetingForm.title || !selectedLeadId) return;

    setLeads((prev) =>
      prev.map((l) => {
        if (l.id === selectedLeadId) {
          return {
            ...l,
            stage: "consultation-scheduled",
            timeline: [
              {
                type: "note",
                text: `Scheduled Consultation: "${meetingForm.title}" on ${meetingForm.date} at ${meetingForm.time}. Link: ${meetingForm.link}`,
                date: "Just Now"
              },
              ...l.timeline
            ]
          };
        }
        return l;
      })
    );
    setShowMeetingModal(false);
    setMeetingForm({ title: "", date: "", time: "", link: "https://meet.google.com/xyz-pdqr-abc" });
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
      
      {/* PWA / CRM navbar header */}
      <header className="h-16 border-b border-navy-100/50 bg-white/80 backdrop-blur-md dark:border-navy-900/50 dark:bg-navy-950/80 sticky top-0 z-30 flex items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4">
          <Link href="/admin">
            <button className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-navy-900 cursor-pointer">
              <ChevronLeft className="h-5 w-5" />
            </button>
          </Link>
          <div>
            <span className="block text-[9px] text-emerald-500 font-bold uppercase tracking-widest">Enterprise Operations Console</span>
            <h2 className="text-sm font-bold text-navy-950 dark:text-white font-heading">
              SaaS CRM & Lead Pipeline
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button 
            onClick={() => setShowAddLeadModal(true)}
            className="flex items-center gap-1.5 rounded-xl bg-emerald-500 text-navy-950 px-3.5 py-2 text-xs font-bold hover:bg-emerald-400 transition-premium cursor-pointer"
          >
            <Plus className="h-4 w-4" /> Add Lead
          </button>
        </div>
      </header>

      {/* Main Kanban Board Layout Area */}
      <main className="flex-grow p-4 sm:p-6 overflow-x-auto w-full flex gap-6 items-start">
        <AnimatePresence>
          {pipelineStages.map((stage) => {
            const stageLeads = leads.filter((l) => l.stage === stage.id);
            return (
              <div 
                key={stage.id} 
                className="w-72 flex-shrink-0 bg-white/60 dark:bg-navy-950/30 border border-navy-100/60 dark:border-navy-900/40 rounded-2xl p-4 flex flex-col max-h-[78vh] glass-effect"
              >
                {/* Stage Header */}
                <div className="flex justify-between items-center pb-3 border-b dark:border-navy-900 mb-4">
                  <span className="text-[10px] font-bold text-navy-950 dark:text-white font-heading uppercase tracking-wider">
                    {stage.label}
                  </span>
                  <span className="rounded-full bg-slate-100 dark:bg-navy-900 px-2 py-0.5 text-[9px] font-bold text-slate-500">
                    {stageLeads.length}
                  </span>
                </div>

                {/* Lead Cards List */}
                <div className="space-y-3 overflow-y-auto pr-1 flex-grow">
                  {stageLeads.map((lead) => (
                    <div 
                      key={lead.id}
                      onClick={() => setSelectedLeadId(lead.id)}
                      className={`p-4 rounded-xl border border-navy-100 dark:border-navy-900 bg-white dark:bg-navy-950/40 cursor-pointer hover:border-emerald-500/30 transition-premium space-y-3 ${
                        selectedLeadId === lead.id ? "border-emerald-500" : ""
                      }`}
                    >
                      <div className="flex justify-between items-start gap-2">
                        <h4 className="text-[11px] font-bold text-navy-950 dark:text-white font-heading leading-tight truncate">
                          {lead.name}
                        </h4>
                        <RNBadge variant={lead.priority === "high" ? "error" : lead.priority === "medium" ? "warning" : "emerald"}>
                          {lead.priority}
                        </RNBadge>
                      </div>

                      <p className="text-[10px] text-slate-400 font-sans line-clamp-1">
                        {lead.businessName}
                      </p>

                      <div className="flex justify-between items-center text-[9px] text-slate-400 border-t dark:border-navy-900 pt-2.5 mt-2">
                        <span className="font-bold">{lead.service.toUpperCase()}</span>
                        <div className="flex gap-1">
                          <button
                            onClick={(e) => { e.stopPropagation(); handleShiftStage(lead.id, "prev"); }}
                            className="rounded p-1 hover:bg-slate-50 dark:hover:bg-navy-900 cursor-pointer"
                          >
                            ←
                          </button>
                          <button
                            onClick={(e) => { e.stopPropagation(); handleShiftStage(lead.id, "next"); }}
                            className="rounded p-1 hover:bg-slate-50 dark:hover:bg-navy-900 cursor-pointer"
                          >
                            →
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}

                  {stageLeads.length === 0 && (
                    <div className="text-center py-8 text-[10px] text-slate-400">
                      No leads here.
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </AnimatePresence>
      </main>

      {/* Slide-out Inspector Detail Drawer */}
      <AnimatePresence>
        {selectedLead && (
          <div className="fixed inset-y-0 right-0 z-50 flex pl-10 max-w-full">
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="w-screen max-w-md bg-white p-6 shadow-2xl dark:bg-navy-950 border-l dark:border-navy-900 overflow-y-auto flex flex-col justify-between"
            >
              <div>
                {/* Header controls */}
                <div className="flex justify-between items-center border-b dark:border-navy-900 pb-4 mb-6">
                  <div>
                    <span className="block text-[8px] text-slate-400 font-bold uppercase">Lead profile inspector</span>
                    <h3 className="font-bold text-sm text-navy-950 dark:text-white font-heading">{selectedLead.name}</h3>
                  </div>
                  <button 
                    onClick={() => setSelectedLeadId(null)}
                    className="text-slate-400 hover:text-navy-950 dark:hover:text-white cursor-pointer"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {/* Lead Parameters */}
                <div className="space-y-4 text-xs">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="block text-[8px] text-slate-400 font-bold uppercase">Business Name</span>
                      <strong className="text-navy-950 dark:text-white">{selectedLead.businessName}</strong>
                    </div>
                    <div>
                      <span className="block text-[8px] text-slate-400 font-bold uppercase">Source Channel</span>
                      <strong className="text-navy-950 dark:text-white">{selectedLead.source}</strong>
                    </div>
                    <div>
                      <span className="block text-[8px] text-slate-400 font-bold uppercase">Contact Phone</span>
                      <strong className="text-navy-950 dark:text-white">{selectedLead.phone}</strong>
                    </div>
                    <div>
                      <span className="block text-[8px] text-slate-400 font-bold uppercase">Expected Revenue</span>
                      <strong className="text-navy-950 dark:text-white">₹{selectedLead.expectedRevenue.toLocaleString("en-IN")}</strong>
                    </div>
                  </div>

                  {/* Actions Bar */}
                  <div className="pt-4 border-t dark:border-navy-900 flex gap-2">
                    <button
                      onClick={() => setShowMeetingModal(true)}
                      className="flex-grow flex items-center justify-center gap-1.5 rounded-lg bg-emerald-500 text-navy-950 text-[10px] font-bold py-2 hover:bg-emerald-400 transition-premium cursor-pointer"
                    >
                      <Calendar className="h-3.5 w-3.5" /> Schedule Call
                    </button>
                    <button
                      onClick={() => {
                        const newExec = prompt("Enter executive name to re-assign:");
                        if (newExec) {
                          setLeads(leads.map(l => l.id === selectedLead.id ? { ...l, assignedExecutive: newExec } : l));
                        }
                      }}
                      className="rounded-lg border border-navy-200 dark:border-navy-800 text-[10px] font-bold text-slate-400 py-2 px-3 hover:bg-slate-50 cursor-pointer"
                    >
                      Delegate
                    </button>
                  </div>

                  {/* Notes Panel */}
                  <div className="pt-4 border-t dark:border-navy-900 space-y-3">
                    <span className="block text-[9px] text-slate-400 font-bold uppercase">Internal Notes</span>
                    <form onSubmit={handleAddNote} className="flex gap-2">
                      <input
                        type="text"
                        required
                        placeholder="Write dynamic note..."
                        value={newNoteText}
                        onChange={(e) => setNewNoteText(e.target.value)}
                        className="flex-grow rounded-xl border border-navy-200 bg-white px-3 py-1.5 text-xs text-navy-950 focus:outline-none dark:border-navy-800 dark:bg-navy-950"
                      />
                      <button type="submit" className="rounded-xl bg-emerald-500 px-3 text-[10px] font-bold text-navy-950">Add</button>
                    </form>

                    <div className="space-y-2">
                      {selectedLead.notes.map((note, i) => (
                        <div key={i} className="p-2.5 rounded-lg bg-slate-50 dark:bg-navy-900/50 text-[10px] leading-relaxed">
                          {note}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Communications Timeline */}
                  <div className="pt-4 border-t dark:border-navy-900 space-y-3">
                    <span className="block text-[9px] text-slate-400 font-bold uppercase">Chronological Timeline</span>
                    <div className="space-y-3 pl-3 border-l dark:border-navy-900">
                      {selectedLead.timeline.map((evt, i) => (
                        <div key={i} className="relative space-y-1">
                          <span className="absolute -left-4.5 top-1.5 h-2 w-2 rounded-full bg-emerald-500" />
                          <span className="block text-[8px] text-slate-400 font-bold">{evt.date} • {evt.type.toUpperCase()}</span>
                          <p className="text-[10px] text-slate-400 leading-normal font-sans">{evt.text}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Add Lead Modal */}
      {showAddLeadModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/60 backdrop-blur-sm p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl dark:bg-navy-950 border dark:border-navy-900"
          >
            <div className="flex justify-between items-center pb-4 border-b dark:border-navy-900 mb-4">
              <h3 className="font-bold text-sm text-navy-950 dark:text-white">Add New Pipeline Lead</h3>
              <button onClick={() => setShowAddLeadModal(false)} className="text-slate-400 hover:text-navy-950"><X className="h-5 w-5" /></button>
            </div>
            
            <form onSubmit={handleAddLead} className="space-y-4">
              <RNInput
                label="Lead Contact Name"
                required
                placeholder="e.g. Rohit Deshmukh"
                value={newLeadForm.name}
                onChange={(e) => setNewLeadForm({ ...newLeadForm, name: e.target.value })}
              />
              <div className="grid grid-cols-2 gap-4">
                <RNInput
                  label="Contact Phone"
                  required
                  placeholder="e.g. 9876501122"
                  value={newLeadForm.phone}
                  onChange={(e) => setNewLeadForm({ ...newLeadForm, phone: e.target.value })}
                />
                <RNInput
                  label="Contact Email"
                  placeholder="e.g. rohit@deshmukhventures.in"
                  value={newLeadForm.email}
                  onChange={(e) => setNewLeadForm({ ...newLeadForm, email: e.target.value })}
                />
              </div>
              <RNInput
                label="Target Business Name"
                placeholder="e.g. Deshmukh Agro-Tech"
                value={newLeadForm.businessName}
                onChange={(e) => setNewLeadForm({ ...newLeadForm, businessName: e.target.value })}
              />
              <RNSelect
                label="Interested Service"
                options={[
                  { value: "pvt-ltd", label: "Private Limited Company" },
                  { value: "llp", label: "Limited Liability Partnership" },
                  { value: "fssai-license", label: "FSSAI Food License" }
                ]}
                value={newLeadForm.service}
                onChange={(e) => setNewLeadForm({ ...newLeadForm, service: e.target.value })}
              />
              <RNButton type="submit" variant="emerald" className="w-full text-xs font-bold uppercase tracking-wider">
                Create Pipeline Card
              </RNButton>
            </form>
          </motion.div>
        </div>
      )}

      {/* Schedule Call Modal */}
      {showMeetingModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-navy-950/60 backdrop-blur-sm p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl dark:bg-navy-950 border dark:border-navy-900"
          >
            <div className="flex justify-between items-center pb-4 border-b dark:border-navy-900 mb-4">
              <h3 className="font-bold text-sm text-navy-950 dark:text-white">Schedule Call Consultation</h3>
              <button onClick={() => setShowMeetingModal(false)} className="text-slate-400 hover:text-navy-950"><X className="h-5 w-5" /></button>
            </div>
            
            <form onSubmit={handleScheduleMeeting} className="space-y-4">
              <RNInput
                label="Call Title / Purpose"
                required
                placeholder="e.g. Verify SPICe+ MCA name details"
                value={meetingForm.title}
                onChange={(e) => setMeetingForm({ ...meetingForm, title: e.target.value })}
              />
              <div className="grid grid-cols-2 gap-4">
                <RNInput
                  label="Date"
                  required
                  type="date"
                  value={meetingForm.date}
                  onChange={(e) => setMeetingForm({ ...meetingForm, date: e.target.value })}
                />
                <RNInput
                  label="Time"
                  required
                  type="time"
                  value={meetingForm.time}
                  onChange={(e) => setMeetingForm({ ...meetingForm, time: e.target.value })}
                />
              </div>
              <RNButton type="submit" variant="emerald" className="w-full text-xs font-bold uppercase tracking-wider">
                Schedule Meeting Slot
              </RNButton>
            </form>
          </motion.div>
        </div>
      )}

    </div>
  );
}
