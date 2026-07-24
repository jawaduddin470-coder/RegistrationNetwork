"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Sparkles, Search, ArrowRight, Info, Check, X, 
  AlertCircle, ShieldCheck, HelpCircle, BookOpen, 
  MapPin, CheckSquare, Calendar, ChevronRight, UserCheck, 
  Building2, Users, FileText, Settings, ShieldAlert, Award
} from "lucide-react";
import RNNavbar from "@/components/rn/RNNavbar";
import RNFooter from "@/components/rn/RNFooter";
import RNButton from "@/components/rn/RNButton";
import RNCard from "@/components/rn/RNCard";
import RNContainer from "@/components/rn/RNContainer";
import RNSectionTitle from "@/components/rn/RNSectionTitle";
import RNAccordion from "@/components/rn/RNAccordion";
import RNInput from "@/components/rn/RNInput";
import RNSelect from "@/components/rn/RNSelect";

type CopilotMode = "chat" | "advisor" | "roadmap" | "health";

export default function CopilotWorkspacePage() {
  const [activeMode, setActiveMode] = useState<CopilotMode>("chat");
  const [chatQuery, setChatQuery] = useState("");
  
  // Chat console states
  const [chatHistory, setChatHistory] = useState<Array<{ sender: "user" | "copilot"; text: string; data?: any }>>([
    { 
      sender: "copilot", 
      text: "Hello! I am your AI Business Copilot. What are you building today? Choose a preset industry below or type your vision." 
    }
  ]);

  const industryPresets = [
    { label: "Restaurant / Cloud Kitchen", query: "I want to open a restaurant" },
    { label: "SaaS Startup", query: "I am building an IT software company" },
    { label: "Clothing / Fashion Brand", query: "I am starting a fashion clothing brand" },
    { label: "Import / Export Firm", query: "I want to start an import export business" }
  ];

  // Business Structure Advisor Wizard States
  const [advisorStep, setAdvisorStep] = useState(1);
  const [advisorForm, setAdvisorForm] = useState({
    founders: "2+",
    funding: "equity",
    liability: "limited",
    turnover: "50L+"
  });
  const [advisorResult, setAdvisorResult] = useState<any>(null);

  // Business Roadmap state
  const [roadmapBusiness, setRoadmapBusiness] = useState("SaaS Startup");
  const [roadmapSteps, setRoadmapSteps] = useState([
    { id: "step-1", title: "Pvt Ltd Incorporation", status: "completed", desc: "Acquire name approval, DIN allocations, and SPICe+ MCA logs.", price: "Quote on WhatsApp", time: "7-10 Days" },
    { id: "step-2", title: "GST Registration", status: "active", desc: "Obtain GSTIN to claim ITC offsets and sign e-commerce nodes.", price: "Quote on WhatsApp", time: "3-5 Days" },
    { id: "step-3", title: "Trademark Protection", status: "pending", desc: "File class protection applications to secure brand logs.", price: "Quote on WhatsApp", time: "2 Days" },
    { id: "step-4", title: "ROC Commencement filing", status: "pending", desc: "Submit INC-20A bank deposit declarations within 180 days.", price: "Quote on WhatsApp", time: "3 Days" }
  ]);

  // Business Health Score parameters
  const healthMetrics = {
    overall: 78,
    registration: 100,
    compliance: 60,
    documents: 80,
    payments: 90
  };

  // Natural Language Router
  const handleChatSubmit = (e: React.FormEvent, customQuery?: string) => {
    if (e) e.preventDefault();
    const query = customQuery || chatQuery;
    if (!query) return;

    // Add user message
    const newHistory = [...chatHistory, { sender: "user", text: query } as const];
    setChatHistory(newHistory);
    setChatQuery("");

    // Process natural query
    setTimeout(() => {
      const lower = query.toLowerCase();
      let responseText = "";
      let responseData: any = null;

      if (lower.includes("restaurant") || lower.includes("food") || lower.includes("kitchen")) {
        responseText = "Based on your goal to establish a Food Business/Restaurant in India, here are the mandatory statutory filing steps you need to follow:";
        responseData = {
          type: "service-recommendation",
          services: [
            { title: "FSSAI Food License", desc: "Basic or state food safety license mandatory to list on Swiggy/Zomato.", price: "Quote on WhatsApp", time: "5-7 Days" },
            { title: "GST Registration", desc: "Mandatory for collecting taxes and claiming input offsets.", price: "Quote on WhatsApp", time: "3-5 Days" },
            { title: "MSME Registration", desc: "Unlocks interest subsidies and government startup benefits.", price: "Quote on WhatsApp", time: "1-2 Days" },
            { title: "Trademark (Brand Logo)", desc: "Secures logo artwork and brand names from copycats.", price: "Quote on WhatsApp", time: "2 Days" }
          ]
        };
      } else if (lower.includes("software") || lower.includes("saas") || lower.includes("it company") || lower.includes("startup")) {
        responseText = "For an IT Software / SaaS Startup planning to scale and raise venture capital, here is the optimal incorporation pathway:";
        responseData = {
          type: "service-recommendation",
          services: [
            { title: "Private Limited Company", desc: "The standard equity model required by VC investors.", price: "Quote on WhatsApp", time: "7-10 Days" },
            { title: "Startup India Registration", desc: "Get DPIIT recognition to claim 3-year tax exemptions.", price: "Quote on WhatsApp", time: "10-15 Days" },
            { title: "GST Registration", desc: "Mandatory for exporting SaaS or billing domestic clients.", price: "Quote on WhatsApp", time: "3-5 Days" }
          ]
        };
      } else if (lower.includes("gst") || lower.includes("tax")) {
        responseText = "Goods and Services Tax (GST) registration is mandatory if your annual turnover exceeds ₹20 Lakhs for services (₹40 Lakhs for goods), or if you sell goods across state lines. Here is the filing checklist:";
        responseData = {
          type: "checklist",
          items: ["PAN Card of Founder/Directors", "Aadhaar Card copy", "Proof of business address (utility bill + NOC)", "Cancelled cheque bank records"]
        };
      } else if (lower.includes("llp") || lower.includes("difference") || lower.includes("pvt ltd")) {
        responseText = "Here is the comparison between a Limited Liability Partnership (LLP) and a Private Limited Company:";
        responseData = {
          type: "comparison",
          rows: [
            { metric: "Compliance Costs", llp: "Low (No audits unless >40L)", pvt: "Medium (Annual statutory audits mandatory)" },
            { metric: "VC Funding", llp: "Difficult (VCs don't invest in LLPs)", pvt: "Perfect (Easy equity allocations)" },
            { metric: "Capital Required", llp: "No minimum", pvt: "No minimum" }
          ]
        };
      } else {
        responseText = `I understand you want to learn about "${query}". I suggest registering under one of our corporate models. Let's start an advisory audit to see what fits best, or you can schedule a call with our legal desks.`;
      }

      setChatHistory([...newHistory, { sender: "copilot", text: responseText, data: responseData }]);
    }, 800);
  };

  // Run Advisor Diagnostics
  const handleAdvisorSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const isPvt = advisorForm.funding === "equity" || advisorForm.founders === "2+";
    const isLlp = !isPvt && advisorForm.liability === "limited";
    
    if (isPvt) {
      setAdvisorResult({
        entity: "Private Limited Company",
        description: "Perfect match. Since you plan to raise equity funding or have multiple founders, a Pvt Ltd company guarantees investor trust.",
        pros: ["Limited liability protection", "VC funding ready", "High startup credibility"],
        cons: ["High compliance overheads", "Mandatory yearly audit logs"]
      });
    } else if (isLlp) {
      setAdvisorResult({
        entity: "Limited Liability Partnership (LLP)",
        description: "Excellent match for partnership businesses seeking limited liability protection with low statutory filing costs.",
        pros: ["Lower compliance overheads", "Exempt from dividends tax", "Separate legal entity"],
        cons: ["VC funding not possible", "Minimum 2 partners mandatory"]
      });
    } else {
      setAdvisorResult({
        entity: "Sole Proprietorship",
        description: "Best for sole traders with low turnover. Simplest to incorporate, but lacks limited liability protection.",
        pros: ["100% control", "Absolute low setup cost", "Zero annual MCA audits"],
        cons: ["Unlimited personal liability", "No separate company entity"]
      });
    }
    setAdvisorStep(2);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-navy-950 flex flex-col">
      <RNNavbar />

      {/* Main Workspace layout */}
      <section className="py-12 px-4 flex-grow">
        <RNContainer className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Panel: Mode Switcher Sidebar */}
          <div className="lg:col-span-3 space-y-4">
            <div className="bg-white dark:bg-navy-950/40 p-4 border border-navy-100 dark:border-navy-900 rounded-2xl space-y-3">
              <span className="block text-[9px] text-emerald-500 font-bold uppercase tracking-widest">Business Copilot</span>
              <h2 className="text-sm font-bold text-navy-950 dark:text-white font-heading">AI Workspace</h2>
              
              <div className="space-y-1.5 pt-2 border-t dark:border-navy-900">
                {[
                  { id: "chat", label: "Smart Service Finder", desc: "Analyze setup registrations" },
                  { id: "advisor", label: "Entity Advisor", desc: "LLP, Pvt Ltd diagnostic" },
                  { id: "roadmap", label: "Filing Roadmap", desc: "Interactive setup path" },
                  { id: "health", label: "Health Scorecard", desc: "Compliance tracker" }
                ].map((mode) => (
                  <button
                    key={mode.id}
                    onClick={() => setActiveMode(mode.id as CopilotMode)}
                    className={`w-full text-left rounded-xl p-3 transition-premium cursor-pointer ${
                      activeMode === mode.id
                        ? "bg-emerald-500 text-navy-950"
                        : "hover:bg-slate-50 dark:hover:bg-navy-900"
                    }`}
                  >
                    <span className="block text-xs font-bold font-heading">{mode.label}</span>
                    <span className={`block text-[9px] ${activeMode === mode.id ? "text-navy-950/70" : "text-slate-400"}`}>{mode.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Informational Disclaimer Banner */}
            <div className="rounded-2xl border border-navy-100/50 bg-white/70 dark:border-navy-900/30 dark:bg-navy-950/40 p-4 glass-effect">
              <div className="flex gap-2.5 items-start text-xs text-slate-400">
                <ShieldAlert className="h-4.5 w-4.5 text-emerald-500 mt-0.5 flex-shrink-0" />
                <p className="text-[10px] leading-relaxed font-sans">
                  <strong>Regulatory Note:</strong> Copilot advice is informational. It does not constitute formal legal or tax advisory. Check details with assigned Chartered Accountants prior to MCA submissions.
                </p>
              </div>
            </div>
          </div>

          {/* Center Workspace Panel */}
          <div className="lg:col-span-9">
            
            {/* MODE 1: SMART SERVICE FINDER (CHAT) */}
            {activeMode === "chat" && (
              <div className="space-y-6">
                <RNCard hoverEffect={false} className="p-6 md:p-8 flex flex-col justify-between min-h-[460px] bg-white border-navy-100 dark:bg-navy-950/40 glass-effect">
                  
                  {/* Chat logs */}
                  <div className="space-y-6 max-h-[340px] overflow-y-auto pr-1 flex-grow">
                    {chatHistory.map((msg, idx) => (
                      <div key={idx} className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}>
                        <span className="block text-[8px] text-slate-400 font-bold uppercase tracking-wider mb-1">
                          {msg.sender === "user" ? "Founder Query" : "AI Copilot"}
                        </span>
                        
                        <div className={`p-4 text-xs md:text-sm leading-relaxed max-w-lg font-sans rounded-2xl ${
                          msg.sender === "user"
                            ? "bg-emerald-500 text-navy-950 font-bold rounded-tr-none"
                            : "bg-slate-50 dark:bg-navy-900 text-navy-950 dark:text-slate-200 rounded-tl-none border border-navy-100 dark:border-navy-800"
                        }`}>
                          <p>{msg.text}</p>

                          {/* Render Dynamic recommendation components */}
                          {msg.data?.type === "service-recommendation" && (
                            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                              {msg.data.services.map((srv: any, i: number) => (
                                <div key={i} className="p-3 rounded-xl border border-navy-100 bg-white dark:border-navy-800 dark:bg-navy-950/20 text-xs">
                                  <h4 className="font-bold text-navy-950 dark:text-white">{srv.title}</h4>
                                  <p className="text-[10px] text-slate-400 mt-1">{srv.desc}</p>
                                  <div className="flex justify-between items-center mt-3 pt-2 border-t dark:border-navy-800">
                                    <span className="font-extrabold text-navy-950 dark:text-white">{srv.price}</span>
                                    <span className="text-[9px] text-slate-400">{srv.time}</span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}

                          {msg.data?.type === "checklist" && (
                            <ul className="mt-3 list-disc pl-4 text-xs space-y-1 text-slate-400">
                              {msg.data.items.map((item: string, i: number) => <li key={i}>{item}</li>)}
                            </ul>
                          )}

                          {msg.data?.type === "comparison" && (
                            <div className="mt-3 overflow-x-auto rounded-xl border border-navy-100 dark:border-navy-800">
                              <table className="w-full text-[10px] text-left border-collapse bg-white dark:bg-navy-950/30">
                                <thead>
                                  <tr className="border-b border-navy-100 dark:border-navy-800 bg-slate-50 dark:bg-navy-950/50 font-bold">
                                    <th className="p-2">Metric</th>
                                    <th className="p-2">LLP</th>
                                    <th className="p-2">Pvt Ltd</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {msg.data.rows.map((row: any, i: number) => (
                                    <tr key={i} className="border-b border-navy-100 dark:border-navy-850">
                                      <td className="p-2 font-bold">{row.metric}</td>
                                      <td className="p-2 text-slate-400">{row.llp}</td>
                                      <td className="p-2 text-slate-400">{row.pvt}</td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Input Form */}
                  <div className="border-t border-slate-100 dark:border-navy-900 pt-4 mt-6">
                    {/* presets row */}
                    {chatHistory.length === 1 && (
                      <div className="flex flex-wrap gap-2 mb-4 justify-center">
                        {industryPresets.map((preset, idx) => (
                          <button
                            key={idx}
                            onClick={(e) => handleChatSubmit(e, preset.query)}
                            className="rounded-full border border-navy-100 bg-white hover:border-emerald-500 hover:text-emerald-500 dark:border-navy-900 dark:bg-navy-950 text-[10px] text-slate-400 px-3 py-1 cursor-pointer transition-premium"
                          >
                            {preset.label}
                          </button>
                        ))}
                      </div>
                    )}
                    
                    <form onSubmit={(e) => handleChatSubmit(e)} className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Ask me: 'I want to open a software startup' or 'What is GSTR-2B?'..."
                        value={chatQuery}
                        onChange={(e) => setChatQuery(e.target.value)}
                        className="flex-grow rounded-xl border border-navy-200 bg-white px-4 py-2.5 text-xs text-navy-950 focus:outline-none focus:border-emerald-500 dark:border-navy-800 dark:bg-navy-950 dark:text-white"
                      />
                      <RNButton type="submit" variant="emerald" className="text-xs font-bold uppercase tracking-wider">
                        Send
                      </RNButton>
                    </form>
                  </div>
                </RNCard>
              </div>
            )}

            {/* MODE 2: ENTITY ADVISOR WIZARD */}
            {activeMode === "advisor" && (
              <div className="space-y-6">
                <RNCard hoverEffect={false} className="p-6 md:p-8">
                  <div className="border-b dark:border-navy-900 pb-4 mb-6">
                    <span className="text-[10px] text-emerald-500 font-bold uppercase tracking-widest">Interactive Diagnostic</span>
                    <h3 className="text-lg font-bold text-navy-950 dark:text-white font-heading">Business Structure Advisor</h3>
                    <p className="text-xs text-slate-400 mt-1">Answer 4 simple questions to verify the optimal legal wrapper.</p>
                  </div>

                  {advisorStep === 1 ? (
                    <form onSubmit={handleAdvisorSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <RNSelect
                          label="Number of Founders / Partners"
                          options={[
                            { value: "1", label: "Single founder (1 Person)" },
                            { value: "2+", label: "Multiple founders (2 or more)" }
                          ]}
                          value={advisorForm.founders}
                          onChange={(e) => setAdvisorForm({ ...advisorForm, founders: e.target.value })}
                        />

                        <RNSelect
                          label="Venture Funding Plans"
                          options={[
                            { value: "equity", label: "Venture Capital Equity (Raise Seed rounds)" },
                            { value: "debt", label: "Debt / Bank Loans / Self-funded" }
                          ]}
                          value={advisorForm.funding}
                          onChange={(e) => setAdvisorForm({ ...advisorForm, funding: e.target.value })}
                        />

                        <RNSelect
                          label="Liability Risk Tolerance"
                          options={[
                            { value: "limited", label: "Limited Liability (Shield personal assets)" },
                            { value: "unlimited", label: "Unlimited Liability (Sole trader simplicity)" }
                          ]}
                          value={advisorForm.liability}
                          onChange={(e) => setAdvisorForm({ ...advisorForm, liability: e.target.value })}
                        />

                        <RNSelect
                          label="Expected Year 1 Turnover"
                          options={[
                            { value: "20L", label: "Under ₹20 Lakhs" },
                            { value: "50L+", label: "Over ₹40-50 Lakhs" }
                          ]}
                          value={advisorForm.turnover}
                          onChange={(e) => setAdvisorForm({ ...advisorForm, turnover: e.target.value })}
                        />
                      </div>

                      <RNButton type="submit" variant="emerald" className="w-full text-xs font-bold uppercase">
                        Run Diagnostic Analysis
                      </RNButton>
                    </form>
                  ) : (
                    <div className="space-y-6">
                      <div className="p-4 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900 rounded-xl space-y-2">
                        <span className="text-[10px] text-emerald-500 font-bold uppercase">Optimal Entity Recommendation</span>
                        <h4 className="text-base font-black text-navy-950 dark:text-white font-heading">{advisorResult.entity}</h4>
                        <p className="text-xs text-slate-400 leading-relaxed font-sans">{advisorResult.description}</p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {/* Pros */}
                        <div className="space-y-3">
                          <h5 className="text-xs font-bold uppercase text-emerald-500 tracking-wider">Advantages (Pros)</h5>
                          <ul className="space-y-2 text-xs text-slate-400">
                            {advisorResult.pros.map((pro: string, i: number) => (
                              <li key={i} className="flex items-center gap-2"><Check className="h-4 w-4 text-emerald-500" /> {pro}</li>
                            ))}
                          </ul>
                        </div>

                        {/* Cons */}
                        <div className="space-y-3">
                          <h5 className="text-xs font-bold uppercase text-red-500 tracking-wider">Drawbacks (Cons)</h5>
                          <ul className="space-y-2 text-xs text-slate-400">
                            {advisorResult.cons.map((con: string, i: number) => (
                              <li key={i} className="flex items-center gap-2"><X className="h-4 w-4 text-red-500" /> {con}</li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="pt-6 border-t dark:border-navy-900 flex gap-4">
                        <RNButton onClick={() => setAdvisorStep(1)} variant="outline" className="text-xs font-bold uppercase">
                          Restart diagnostic
                        </RNButton>
                        <Link href="/auth/login" className="flex-grow">
                          <RNButton variant="emerald" className="w-full text-xs font-bold uppercase">
                            Initiate Filing Application
                          </RNButton>
                        </Link>
                      </div>
                    </div>
                  )}
                </RNCard>
              </div>
            )}

            {/* MODE 3: BUSINESS ROADMAP */}
            {activeMode === "roadmap" && (
              <div className="space-y-6">
                <RNCard hoverEffect={false} className="p-6 md:p-8">
                  <div className="border-b dark:border-navy-900 pb-4 mb-6 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
                    <div>
                      <span className="text-[10px] text-emerald-500 font-bold uppercase tracking-widest">Interactive Pathway</span>
                      <h3 className="text-lg font-bold text-navy-950 dark:text-white font-heading">Filing Timeline Roadmap</h3>
                    </div>

                    <div className="w-48">
                      <RNSelect
                        options={[
                          { value: "SaaS Startup", label: "SaaS Startup model" },
                          { value: "Retail Restaurant", label: "Food Restaurant model" }
                        ]}
                        value={roadmapBusiness}
                        onChange={(e) => {
                          setRoadmapBusiness(e.target.value);
                          if (e.target.value === "Retail Restaurant") {
                            setRoadmapSteps([
                              { id: "step-1", title: "FSSAI Food License Basic", status: "completed", desc: "Register basic kitchen codes to Swiggy.", price: "Quote on WhatsApp", time: "5-7 Days" },
                              { id: "step-2", title: "GST Setup", status: "active", desc: "Filing for domestic tax collection approvals.", price: "Quote on WhatsApp", time: "3-5 Days" },
                              { id: "step-3", title: "Shop & Establishment", status: "pending", desc: "Unlocks municipal clearances.", price: "Quote on WhatsApp", time: "5 Days" },
                              { id: "step-4", title: "Trademark (Brand Logo)", status: "pending", desc: "Safeguard restaurant branding classes.", price: "Quote on WhatsApp", time: "2 Days" }
                            ]);
                          } else {
                            setRoadmapSteps([
                              { id: "step-1", title: "Pvt Ltd Incorporation", status: "completed", desc: "Acquire name approval, DIN allocations, and SPICe+ MCA logs.", price: "Quote on WhatsApp", time: "7-10 Days" },
                              { id: "step-2", title: "GST Registration", status: "active", desc: "Obtain GSTIN to claim ITC offsets and sign e-commerce nodes.", price: "Quote on WhatsApp", time: "3-5 Days" },
                              { id: "step-3", title: "Trademark Protection", status: "pending", desc: "File class protection applications to secure brand logs.", price: "Quote on WhatsApp", time: "2 Days" },
                              { id: "step-4", title: "ROC Commencement filing", status: "pending", desc: "Submit INC-20A bank deposit declarations within 180 days.", price: "Quote on WhatsApp", time: "3 Days" }
                            ]);
                          }
                        }}
                      />
                    </div>
                  </div>

                  {/* Flow chart timeline vertical */}
                  <div className="space-y-8 relative before:absolute before:left-4 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-100 dark:before:bg-navy-900">
                    {roadmapSteps.map((step, idx) => (
                      <div key={step.id} className="relative pl-10 flex flex-col sm:flex-row justify-between sm:items-start gap-4">
                        {/* Node status dot */}
                        <span className={`absolute left-2.5 top-1.5 h-3.5 w-3.5 rounded-full border-2 ${
                          step.status === "completed" 
                            ? "bg-emerald-500 border-emerald-500"
                            : step.status === "active"
                              ? "bg-amber-500 border-amber-500 animate-pulse"
                              : "bg-slate-300 border-slate-300"
                        }`} />
                        
                        <div className="space-y-1.5">
                          <h4 className="text-xs font-bold text-navy-950 dark:text-white font-heading">{step.title}</h4>
                          <p className="text-[10px] text-slate-400 max-w-md font-sans leading-relaxed">{step.desc}</p>
                        </div>

                        <div className="flex gap-4 items-center text-[10px] font-bold text-slate-400 flex-shrink-0">
                          <span>{step.price}</span>
                          <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-navy-900 text-[9px] uppercase">{step.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </RNCard>
              </div>
            )}

            {/* MODE 4: HEALTH SCORECARD */}
            {activeMode === "health" && (
              <div className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                  
                  {/* Score circle dial */}
                  <div className="md:col-span-4">
                    <RNCard hoverEffect={false} className="p-6 text-center space-y-4">
                      <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">Business Health Score</span>
                      
                      <div className="relative h-32 w-32 mx-auto flex items-center justify-center border-4 border-emerald-500 rounded-full">
                        <span className="text-3xl font-black text-navy-950 dark:text-white font-heading">
                          {healthMetrics.overall}%
                        </span>
                      </div>

                      <span className="block text-[10px] text-emerald-500 font-bold uppercase tracking-wider">
                        Good Compliance Standing
                      </span>
                    </RNCard>
                  </div>

                  {/* Rating parameters */}
                  <div className="md:col-span-8">
                    <RNCard hoverEffect={false} className="p-6 space-y-6">
                      <h3 className="font-bold text-xs uppercase tracking-widest text-slate-400">Compliance Sub-ratings</h3>
                      
                      <div className="space-y-4 text-xs text-slate-400">
                        <div>
                          <div className="flex justify-between font-bold mb-1">
                            <span>MCA Corporate Registrations</span>
                            <span className="text-navy-950 dark:text-white">{healthMetrics.registration}%</span>
                          </div>
                          <div className="h-1.5 w-full bg-slate-100 dark:bg-navy-900 rounded-full overflow-hidden">
                            <div className="h-full bg-emerald-500" style={{ width: `${healthMetrics.registration}%` }} />
                          </div>
                        </div>

                        <div>
                          <div className="flex justify-between font-bold mb-1">
                            <span>GST & ROC Compliance Filings</span>
                            <span className="text-navy-950 dark:text-white">{healthMetrics.compliance}%</span>
                          </div>
                          <div className="h-1.5 w-full bg-slate-100 dark:bg-navy-900 rounded-full overflow-hidden">
                            <div className="h-full bg-emerald-500" style={{ width: `${healthMetrics.compliance}%` }} />
                          </div>
                        </div>

                        <div>
                          <div className="flex justify-between font-bold mb-1">
                            <span>Scanned KYC Documents Vault</span>
                            <span className="text-navy-950 dark:text-white">{healthMetrics.documents}%</span>
                          </div>
                          <div className="h-1.5 w-full bg-slate-100 dark:bg-navy-900 rounded-full overflow-hidden">
                            <div className="h-full bg-emerald-500" style={{ width: `${healthMetrics.documents}%` }} />
                          </div>
                        </div>
                      </div>
                    </RNCard>
                  </div>
                </div>

                {/* Next actions checklist */}
                <div className="space-y-4">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">Recommended Next Compliance Steps</h3>
                  <div className="space-y-3">
                    {[
                      { action: "Link registered office proof to finalize MCA logs", urgency: "Today", tag: "high" },
                      { action: "Initiate GSTIN application to prevent supplier delays", urgency: "This Week", tag: "medium" }
                    ].map((item, idx) => (
                      <div key={idx} className="flex justify-between items-center p-4 rounded-xl border border-navy-100 bg-white dark:border-navy-900 dark:bg-navy-950/20 text-xs">
                        <div className="flex gap-2.5 items-center">
                          <AlertCircle className="h-4.5 w-4.5 text-emerald-500" />
                          <span className="font-bold text-navy-950 dark:text-white">{item.action}</span>
                        </div>
                        <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">{item.urgency}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </RNContainer>
      </section>

      <RNFooter />
    </div>
  );
}
