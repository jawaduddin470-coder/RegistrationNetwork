"use client";

import React, { use, useState } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { 
  ArrowLeft, Calendar, User, Clock, 
  Share2, MessageSquare, ArrowRight, Download, Check
} from "lucide-react";
import { MOCK_ARTICLES, MOCK_KNOWLEDGE_CATEGORIES, MOCK_AUTHORS, MOCK_DOWNLOADS } from "@/config/knowledge";
import RNNavbar from "@/components/rn/RNNavbar";
import RNFooter from "@/components/rn/RNFooter";
import RNButton from "@/components/rn/RNButton";
import RNCard from "@/components/rn/RNCard";
import RNContainer from "@/components/rn/RNContainer";
import RNBreadcrumb from "@/components/rn/RNBreadcrumb";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export default function ArticleTemplatePage({ params }: ArticlePageProps) {
  const resolvedParams = use(params);
  const slug = resolvedParams.slug;

  const article = MOCK_ARTICLES.find((art) => art.slug === slug);
  if (!article) {
    notFound();
  }

  // Get matching category and author details
  const category = MOCK_KNOWLEDGE_CATEGORIES.find((cat) => cat.id === article.categoryId);
  const author = MOCK_AUTHORS.find((auth) => auth.id === article.authorId);

  // Recommendations
  const relatedArticles = MOCK_ARTICLES.filter(
    (art) => art.categoryId === article.categoryId && art.id !== article.id
  ).slice(0, 2);

  // FAQ mock lists matching article
  const mockFaqs = [
    { question: "Who handles the registration checks?", answer: "Our certified in-house legal experts and Chartered Accountants handle verification and portal filings." },
    { question: "Is this checklist updated for 2026?", answer: "Yes, all materials are updated in real-time to align with Ministry of Corporate Affairs (MCA) amendments." }
  ];

  // Table of Contents headers
  const tocItems = [
    { id: "intro", text: "1. Overview & Principles" },
    { id: "reqs", text: "2. Document Checklists" },
    { id: "steps", text: "3. Portal Submissions" }
  ];

  // Comment state
  const [commentText, setCommentText] = useState("");
  const [commentsList, setCommentsList] = useState<string[]>([]);
  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText) return;
    setCommentsList([...commentsList, commentText]);
    setCommentText("");
  };

  // Structured Data Schema injection
  const schemaJsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "headline": article.title,
    "description": article.summary,
    "datePublished": "2026-07-23T12:00:00Z",
    "author": {
      "@type": "Person",
      "name": author?.name || "Aditya Sen"
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-navy-950 flex flex-col">
      <RNNavbar />

      {/* SEO Schema.org JSON-LD Script */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaJsonLd) }}
      />

      {/* Breadcrumbs */}
      <div className="bg-white dark:bg-navy-950/20 py-4 px-4 border-b border-navy-100/30 dark:border-navy-900/30">
        <RNContainer>
          <RNBreadcrumb 
            items={[
              { label: "Knowledge Base", href: "/knowledge" },
              { label: category?.name || "Category", href: "/knowledge" },
              { label: article.title }
            ]}
          />
        </RNContainer>
      </div>

      {/* Article Hero */}
      <section className="py-12 md:py-16 bg-white dark:bg-navy-950/20 px-4 border-b border-navy-100/50 dark:border-navy-900/30">
        <RNContainer className="max-w-4xl space-y-6">
          <Link href="/knowledge" className="inline-flex items-center gap-1 text-xs text-emerald-500 hover:underline">
            <ArrowLeft className="h-4.5 w-4.5" /> Back to Knowledge Center
          </Link>
          
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-navy-950 dark:text-white font-heading leading-tight">
            {article.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
            <span className="flex items-center gap-1.5"><User className="h-4 w-4" /> By {author?.name}</span>
            <span className="flex items-center gap-1.5"><Calendar className="h-4 w-4" /> {article.publishedDate}</span>
            <span className="flex items-center gap-1.5"><Clock className="h-4 w-4" /> {article.readingTime}</span>
          </div>
        </RNContainer>
      </section>

      {/* Article Main Layout Grid */}
      <section className="py-16 px-4">
        <RNContainer className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Table of Contents */}
          <div className="lg:col-span-3 hidden lg:block sticky top-24 h-fit space-y-4">
            <span className="block text-[10px] font-bold uppercase tracking-widest text-slate-400">Table of Contents</span>
            <nav className="space-y-2">
              {tocItems.map((item, idx) => (
                <a 
                  key={idx} 
                  href={`#${item.id}`}
                  className="block text-xs text-slate-400 hover:text-emerald-500 transition-premium"
                >
                  {item.text}
                </a>
              ))}
            </nav>
          </div>

          {/* Center Column: Formatted Article Content */}
          <div className="lg:col-span-6 space-y-8">
            <article 
              className="prose prose-slate dark:prose-invert max-w-none text-xs md:text-sm text-slate-400 leading-relaxed space-y-6 font-sans"
              dangerouslySetInnerHTML={{ __html: article.content }}
            />

            {/* Author Profile Bio card */}
            {author && (
              <div className="border-t border-slate-100 dark:border-navy-900 pt-8 mt-12 flex gap-4 items-start">
                <img 
                  src={author.photo} 
                  alt={author.name}
                  className="h-12 w-12 rounded-full object-cover border border-navy-100 dark:border-navy-800"
                />
                <div>
                  <h4 className="text-xs font-bold text-navy-950 dark:text-white font-heading">Written by {author.name}</h4>
                  <p className="text-[10px] text-slate-400 mt-1 leading-relaxed">{author.bio}</p>
                </div>
              </div>
            )}

            {/* Structured FAQ accordion */}
            <div className="border-t border-slate-100 dark:border-navy-900 pt-12 mt-12 space-y-6">
              <h3 className="text-sm font-bold text-navy-950 dark:text-white font-heading">Filing FAQ Reference</h3>
              <div className="space-y-4">
                {mockFaqs.map((faq, idx) => (
                  <div key={idx} className="space-y-2">
                    <h4 className="text-xs font-bold text-navy-950 dark:text-white font-heading">Q: {faq.question}</h4>
                    <p className="text-xs text-slate-400 leading-relaxed font-sans">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Comments Form placeholder */}
            <div className="border-t border-slate-100 dark:border-navy-900 pt-12 mt-12 space-y-6">
              <h3 className="text-sm font-bold text-navy-950 dark:text-white font-heading">Discussion</h3>
              
              <form onSubmit={handleAddComment} className="space-y-3">
                <textarea
                  rows={3}
                  required
                  placeholder="Share your thoughts or questions about this guide..."
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  className="w-full rounded-xl border border-navy-200 bg-white px-4 py-2.5 text-xs text-navy-950 focus:outline-none focus:border-emerald-500 dark:border-navy-800 dark:bg-navy-950 dark:text-white"
                />
                <RNButton type="submit" variant="emerald" className="text-xs font-bold uppercase tracking-wider">
                  Post Comment
                </RNButton>
              </form>

              {commentsList.length > 0 && (
                <div className="space-y-3 pt-4">
                  {commentsList.map((c, idx) => (
                    <div key={idx} className="p-3 bg-white border border-navy-100 dark:bg-navy-950/20 dark:border-navy-900 rounded-xl text-xs">
                      <span className="block text-[8px] text-slate-400 font-bold uppercase mb-1">Anonymous Founder</span>
                      <p className="text-slate-400">{c}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Download & Newsletter Widgets */}
          <div className="lg:col-span-3 space-y-6">
            
            {/* Download checklist card */}
            <RNCard hoverEffect={false} className="p-5 space-y-4">
              <h4 className="font-bold text-xs text-navy-950 dark:text-white uppercase tracking-wider">Filing Templates</h4>
              <p className="text-[10px] text-slate-400 leading-relaxed">
                Download verified Excel and PDF checklist logs.
              </p>
              <button 
                onClick={() => alert("Downloading checklist...")}
                className="w-full flex items-center justify-center gap-1.5 rounded-lg bg-emerald-500 text-navy-950 text-[10px] font-bold py-2 cursor-pointer transition-premium"
              >
                <Download className="h-3.5 w-3.5" /> Download Checklist
              </button>
            </RNCard>

            {/* Call to action */}
            <RNCard hoverEffect={false} className="p-5 bg-navy-950 text-white border border-slate-800 space-y-4">
              <h4 className="font-bold text-xs uppercase tracking-wider">Need filing help?</h4>
              <p className="text-[10px] text-slate-400 leading-relaxed">
                Connect with our Legal Officers to incorporate companies or file GST returns.
              </p>
              <Link href="/auth/login" className="block text-center rounded-lg bg-emerald-500 text-navy-950 text-[10px] font-bold py-2 transition-premium">
                Book Consultation
              </Link>
            </RNCard>
          </div>
        </RNContainer>
      </section>

      {/* Related Articles segment */}
      {relatedArticles.length > 0 && (
        <section className="py-16 px-4 bg-slate-50 dark:bg-navy-950 border-t border-navy-100/50 dark:border-navy-900/30">
          <RNContainer>
            <div className="mb-8">
              <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">Related Articles</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedArticles.map((rel) => (
                <RNCard key={rel.id} className="p-5 flex flex-col justify-between min-h-[140px]">
                  <h4 className="text-xs font-bold text-navy-950 dark:text-white font-heading hover:text-emerald-500 transition-premium">
                    <Link href={`/knowledge/${rel.slug}`}>{rel.title}</Link>
                  </h4>
                  <div className="border-t border-slate-50 dark:border-navy-900/50 pt-3 mt-4 flex justify-end">
                    <Link href={`/knowledge/${rel.slug}`} className="text-xs font-bold text-emerald-500 flex items-center gap-1">
                      Read Guide <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </RNCard>
              ))}
            </div>
          </RNContainer>
        </section>
      )}

      <RNFooter />
    </div>
  );
}
