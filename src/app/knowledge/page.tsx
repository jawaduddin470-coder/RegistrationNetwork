"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Search, ArrowRight, HelpCircle, FileText, Download, Sparkles, User, Calendar, BookOpen, Layers } from "lucide-react";
import { MOCK_ARTICLES, MOCK_KNOWLEDGE_CATEGORIES, MOCK_DOWNLOADS, MOCK_KNOWLEDGE_FAQS, MOCK_AUTHORS } from "@/config/knowledge";
import RNNavbar from "@/components/rn/RNNavbar";
import RNFooter from "@/components/rn/RNFooter";
import RNButton from "@/components/rn/RNButton";
import RNCard from "@/components/rn/RNCard";
import RNContainer from "@/components/rn/RNContainer";
import RNSectionTitle from "@/components/rn/RNSectionTitle";
import RNAccordion from "@/components/rn/RNAccordion";

export default function KnowledgeCenterPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  // Filter articles
  const filteredArticles = MOCK_ARTICLES.filter((post) => {
    const matchesSearch = 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
      
    const matchesCategory = activeCategory === "all" || post.categoryId === activeCategory;
    
    return matchesSearch && matchesCategory;
  });

  const featuredArticle = MOCK_ARTICLES.find(p => p.featured) || MOCK_ARTICLES[0];
  const latestArticles = filteredArticles.filter(p => p.id !== featuredArticle.id);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setNewsletterSuccess(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-navy-950 flex flex-col">
      <RNNavbar />

      {/* Hero Header */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-white to-slate-50 dark:from-navy-950 dark:to-navy-950/60 px-4 border-b border-navy-100/50 dark:border-navy-900/30">
        <RNContainer className="text-center space-y-6 max-w-3xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-900/30 px-4 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            <Sparkles className="h-3.5 w-3.5" /> India's Business Learning Hub
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl lg:text-6xl text-navy-950 dark:text-white font-heading">
            Knowledge to grow <span className="text-emerald-500">your startup.</span>
          </h1>
          <p className="text-xs md:text-sm text-slate-400 max-w-xl mx-auto leading-relaxed">
            Search our collection of legal compliance SOPs, GST monthly audit checklists, and corporate trademark classification templates.
          </p>

          {/* Interactive Search Bar */}
          <div className="relative max-w-xl mx-auto mt-8 shadow-sm">
            <Search className="absolute left-4 top-4 h-5 w-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search compliance guides (e.g. SPICe+, GSTR-2B)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-2xl border border-navy-200 bg-white pl-12 pr-4 py-3.5 text-xs md:text-sm text-navy-950 focus:border-emerald-500 focus:outline-none dark:border-navy-800 dark:bg-navy-950 dark:text-white shadow-lg shadow-navy-100/10"
            />
          </div>
        </RNContainer>
      </section>

      {/* Featured Article Spot */}
      {featuredArticle && !searchQuery && activeCategory === "all" && (
        <section className="py-16 px-4">
          <RNContainer>
            <div className="mb-8">
              <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">Featured Article</h3>
            </div>
            
            <RNCard hoverEffect={false} className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white border border-navy-100 dark:border-navy-900 dark:bg-navy-950/40 glass-effect">
              <div className="lg:col-span-7 space-y-4">
                <span className="inline-flex rounded-lg bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400 px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider">
                  Featured
                </span>
                
                <h2 className="text-lg md:text-2xl font-black text-navy-950 dark:text-white font-heading hover:text-emerald-500 transition-premium">
                  <Link href={`/knowledge/${featuredArticle.slug}`}>{featuredArticle.title}</Link>
                </h2>
                
                <p className="text-xs text-slate-400 leading-relaxed font-sans max-w-xl">
                  {featuredArticle.summary}
                </p>

                <div className="flex items-center gap-4 text-[10px] text-slate-400">
                  <span className="flex items-center gap-1.5"><User className="h-3.5 w-3.5" /> Aditya Sen</span>
                  <span className="flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" /> {featuredArticle.publishedDate}</span>
                </div>
              </div>

              <div className="lg:col-span-5 flex justify-end">
                <Link href={`/knowledge/${featuredArticle.slug}`}>
                  <RNButton variant="emerald" className="gap-2 font-bold uppercase tracking-wider text-xs">
                    Read Article <ArrowRight className="h-4 w-4" />
                  </RNButton>
                </Link>
              </div>
            </RNCard>
          </RNContainer>
        </section>
      )}

      {/* Latest Articles Index Grid */}
      <section className="py-16 px-4 bg-slate-50 dark:bg-navy-950">
        <RNContainer>
          
          {/* Category tabs */}
          <div className="flex flex-wrap gap-2 mb-12 border-b border-navy-100 dark:border-navy-900 pb-8">
            <button
              onClick={() => setActiveCategory("all")}
              className={`rounded-xl px-4 py-2 text-xs font-bold transition-premium cursor-pointer ${
                activeCategory === "all"
                  ? "bg-emerald-500 text-navy-950"
                  : "bg-white border border-navy-100 text-slate-500 hover:border-emerald-500/30"
              }`}
            >
              All Topics
            </button>
            {MOCK_KNOWLEDGE_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`rounded-xl px-4 py-2 text-xs font-bold transition-premium cursor-pointer ${
                  activeCategory === cat.id
                    ? "bg-emerald-500 text-navy-950"
                    : "bg-white border border-navy-100 text-slate-500 hover:border-emerald-500/30"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Grid listing */}
          {filteredArticles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {latestArticles.map((post) => (
                <RNCard key={post.id} className="p-6 flex flex-col justify-between min-h-[220px]">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-[10px] text-slate-400">
                      <span className="flex items-center gap-1"><User className="h-3.5 w-3.5" /> Neha Sharma</span>
                      <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {post.publishedDate}</span>
                    </div>

                    <div>
                      <h3 className="text-sm font-black text-navy-950 dark:text-white font-heading hover:text-emerald-500 transition-premium">
                        <Link href={`/knowledge/${post.slug}`}>{post.title}</Link>
                      </h3>
                      <p className="mt-2 text-[11px] text-slate-400 leading-relaxed line-clamp-3 font-sans">
                        {post.summary}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-slate-50 dark:border-navy-900/50 pt-4 mt-6 flex justify-end">
                    <Link href={`/knowledge/${post.slug}`} className="group text-xs font-bold text-emerald-500 hover:text-emerald-600 flex items-center gap-1">
                      Read Guide <ArrowRight className="h-3.5 w-3.5 transition-premium group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </RNCard>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <HelpCircle className="h-8 w-8 text-slate-300 mx-auto mb-3" />
              <p className="text-xs text-slate-400">No articles match your parameters.</p>
            </div>
          )}
        </RNContainer>
      </section>

      {/* Downloads Corner */}
      <section className="py-24 px-4 bg-white dark:bg-navy-950/20 border-y border-navy-100/50 dark:border-navy-900/30">
        <RNContainer>
          <RNSectionTitle
            subtitle="Download Center"
            title="Business Checklists & Checksheets"
            description="Acquire spreadsheet calculators and draft templates ready for company filing pipelines."
            className="mb-16 text-center"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {MOCK_DOWNLOADS.map((dl) => (
              <RNCard key={dl.id} hoverEffect={false} className="p-5 flex flex-col justify-between min-h-[180px]">
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-[10px] text-slate-400">
                    <span className="font-bold uppercase">{dl.fileType}</span>
                    <span>{dl.fileSize}</span>
                  </div>
                  <h4 className="text-xs font-bold text-navy-950 dark:text-white font-heading">{dl.title}</h4>
                  <p className="text-[10px] text-slate-400 leading-relaxed font-sans">{dl.description}</p>
                </div>
                <div className="border-t border-slate-50 dark:border-navy-900/50 pt-3 mt-4">
                  <button 
                    onClick={() => alert(`Starting download of ${dl.title}...`)}
                    className="w-full flex items-center justify-center gap-1.5 rounded-lg border border-navy-200 hover:bg-slate-50 dark:border-navy-800 dark:hover:bg-navy-900/50 text-[10px] font-bold text-navy-950 dark:text-white py-2 cursor-pointer transition-premium"
                  >
                    <Download className="h-3.5 w-3.5" /> Download Resource
                  </button>
                </div>
              </RNCard>
            ))}
          </div>
        </RNContainer>
      </section>

      {/* FAQ desk accordion */}
      <section className="py-24 px-4 bg-slate-50 dark:bg-navy-950">
        <RNContainer className="max-w-2xl space-y-8">
          <RNSectionTitle
            subtitle="FAQ Helpdesk"
            title="Knowledge Base FAQs"
            description="Quick answers regarding residential address registrations or GST tax filings."
            className="text-center"
          />

          <RNAccordion items={MOCK_KNOWLEDGE_FAQS.map(f => ({ title: f.question, content: f.answer }))} />
        </RNContainer>
      </section>

      {/* Newsletter signup */}
      <section className="py-20 px-4 bg-white dark:bg-navy-950/20 border-t border-navy-100/50 dark:border-navy-900/30">
        <RNContainer className="max-w-md text-center space-y-6">
          <div className="space-y-2">
            <h3 className="text-xl font-bold font-heading text-navy-950 dark:text-white">Subscribe to Regulatory Briefs</h3>
            <p className="text-xs text-slate-400 max-w-sm mx-auto leading-relaxed">
              Acquire weekly reports on MCA ROC statutory amendments and new GST policy notifications.
            </p>
          </div>

          {newsletterSuccess ? (
            <p className="text-xs text-emerald-500 font-bold">Thank you! You have subscribed successfully.</p>
          ) : (
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                required
                placeholder="founder@spacex-india.co"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                className="flex-grow rounded-xl border border-navy-200 bg-white px-4 py-2.5 text-xs text-navy-950 focus:outline-none focus:border-emerald-500 dark:border-navy-800 dark:bg-navy-950 dark:text-white"
              />
              <RNButton type="submit" variant="emerald" className="text-xs font-bold uppercase tracking-wider">
                Subscribe
              </RNButton>
            </form>
          )}
        </RNContainer>
      </section>

      <RNFooter />
    </div>
  );
}
