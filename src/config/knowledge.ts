export interface Author {
  id: string;
  name: string;
  bio: string;
  expertise: string;
  photo: string;
  twitter?: string;
  linkedin?: string;
}

export interface Article {
  id: string;
  title: string;
  slug: string;
  categoryId: string;
  authorId: string;
  publishedDate: string;
  readingTime: string;
  summary: string;
  content: string;
  tags: string[];
  featured?: boolean;
}

export interface DownloadItem {
  id: string;
  title: string;
  category: string;
  fileSize: string;
  fileType: string;
  description: string;
}

export const MOCK_AUTHORS: Author[] = [
  {
    id: "auth-1",
    name: "Aditya Sen",
    bio: "Aditya is a Corporate Law Attorney with 10+ years of experience in Indian company incorporations and MCA filing frameworks.",
    expertise: "Company Incorporations & MCA Laws",
    photo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150",
    twitter: "aditya_sen_law",
    linkedin: "aditya-sen-corporate-law"
  },
  {
    id: "auth-2",
    name: "Neha Sharma",
    bio: "Neha is a practicing Chartered Accountant specializing in GST reconciliation audits, corporate returns, and Virtual CFO advising.",
    expertise: "GST Compliance & Corporate Taxes",
    photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150",
    twitter: "neha_sharma_ca",
    linkedin: "neha-sharma-gst-audit"
  }
];

export const MOCK_KNOWLEDGE_CATEGORIES = [
  { id: "business-registration", name: "Business Registration", slug: "business-registration" },
  { id: "gst", name: "GST Services", slug: "gst" },
  { id: "taxation", name: "Taxation Desk", slug: "taxation" },
  { id: "trademark", name: "Trademark & IP", slug: "trademark" },
  { id: "compliance", name: "MCA Compliance", slug: "compliance" },
  { id: "accounting", name: "Bookkeeping & Audit", slug: "accounting" },
  { id: "government-schemes", name: "Govt Schemes", slug: "government-schemes" },
  { id: "startup", name: "Startup India Hub", slug: "startup" }
];

export const MOCK_ARTICLES: Article[] = [
  {
    id: "art-1",
    title: "The Ultimate Guide to Private Limited Company Registration in India",
    slug: "pvt-ltd-incorporation-guide",
    categoryId: "business-registration",
    authorId: "auth-1",
    publishedDate: "July 22, 2026",
    readingTime: "6 Min Read",
    summary: "Learn everything about SPICe+ forms, DIN allocations, Class 3 DSC requirements, and legal office proof documents needed to incorporate your startup.",
    content: `
      <h2>1. Understanding the Pvt Ltd Entity</h2>
      <p>A Private Limited Company is the most popular corporate business structure in India for startups. It offers limited liability protection to its shareholders, enabling founders to raise venture capital easily.</p>
      
      <h2>2. Mandatory Pre-requisites</h2>
      <p>To initiate the MCA registration, you require at least two directors, a unique proposed name, and a registered office address in India.</p>
      
      <h2>3. The SPICe+ Filing Process</h2>
      <p>Incorporation is processed via the SPICe+ web form on the Ministry of Corporate Affairs (MCA) portal. Part A covers name reservation, and Part B handles DIN allocation, PAN/TAN activation, and EPFO registration.</p>
    `,
    tags: ["Incorporation", "Pvt Ltd", "MCA", "Startup"],
    featured: true
  },
  {
    id: "art-2",
    title: "GST Reconciliation: Resolving GSTR-2B Input Tax Credit Discrepancies",
    slug: "gst-reconciliation-guide",
    categoryId: "gst",
    authorId: "auth-2",
    publishedDate: "July 23, 2026",
    readingTime: "5 Min Read",
    summary: "A step-by-step guide for CAs and retail business founders to reconcile GSTR-2B data against purchases and avoid tax penalties.",
    content: `
      <h2>1. What is GSTR-2B Reconciliation?</h2>
      <p>GSTR-2B is an auto-drafted Input Tax Credit (ITC) statement generated for every tax registered buyer in India based on details filed by their suppliers.</p>
      
      <h2>2. Identifying Supplier Mismatches</h2>
      <p>Mismatches happen when suppliers delay filing GSTR-1 returns. Claiming un-reflected credit risks queries from GST officers under Rule 36(4).</p>
      
      <h2>3. Monthly Auditing Checklist</h2>
      <p>Reconcile purchase ledgers monthly against portal files. Follow up with suppliers who fail to report sales within deadlines.</p>
    `,
    tags: ["GST", "ITC", "Compliance", "Taxation"],
    featured: false
  },
  {
    id: "art-3",
    title: "Trademark Filing: Protecting Brand Logos & Slogans in 2026",
    slug: "trademark-filing-guide",
    categoryId: "trademark",
    authorId: "auth-1",
    publishedDate: "July 24, 2026",
    readingTime: "4 Min Read",
    summary: "Discover how to classify brand logos, sign TM-48 legal proxies, and safely use the ™ symbol upon filing applications.",
    content: `
      <h2>1. The Power of a Trademark</h2>
      <p>A trademark protects unique brand symbols, logos, and slogans from duplication. It constitutes an valuable intangible asset for high growth brands.</p>
      
      <h2>2. Selection of Trademark Classes</h2>
      <p>The IP registry classifies goods and services across 45 distinct classes. Selecting correct classes prevents trademark oppositions.</p>
      
      <h2>3. Filing Steps and the ™ Receipt</h2>
      <p>Draft TM-48 authorisation. Submit filings on the IP India e-gate. Receive your application number within 24 hours to use the ™ mark.</p>
    `,
    tags: ["Trademark", "IP Protection", "Branding"],
    featured: false
  }
];

export const MOCK_DOWNLOADS: DownloadItem[] = [
  {
    id: "dl-1",
    title: "Company Registration Checklist",
    category: "business-registration",
    fileSize: "1.2 MB",
    fileType: "PDF",
    description: "Full checklist of DIN documents, NOC templates, and registration files."
  },
  {
    id: "dl-2",
    title: "GST Monthly Reconciliation Sheet",
    category: "gst",
    fileSize: "450 KB",
    fileType: "XLSX",
    description: "Excel formula template to reconcile purchase logs against GSTR-2B sheets."
  },
  {
    id: "dl-3",
    title: "Sample Founders Agreement Template",
    category: "startup",
    fileSize: "850 KB",
    fileType: "PDF",
    description: "Standard legal draft outlining equity splits, vesting schedules, and IP assignments."
  }
];

export const MOCK_KNOWLEDGE_FAQS = [
  {
    question: "Do I need a commercial office to register a company in India?",
    answer: "No, a residential address is fully valid under MCA rules. You must provide a utility bill and an NOC signed by the property owner.",
    category: "business-registration"
  },
  {
    question: "What happens if a supplier does not upload GSTR-1?",
    answer: "The buyer will not see the credit in their GSTR-2B. Under CGST guidelines, you can only claim ITC that is properly reported by the seller.",
    category: "gst"
  }
];
