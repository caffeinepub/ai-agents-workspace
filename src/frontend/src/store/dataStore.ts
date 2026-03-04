// Data types
export type AgentType =
  | "Translation"
  | "DataEntry"
  | "MedicalCoding"
  | "Research"
  | "ContentWriting"
  | "DataScraping"
  | "Transcription"
  | "SEO";

export type AgentStatus = "Active" | "Idle" | "Paused";
export type TaskStatus = "Pending" | "InProgress" | "Completed" | "Submitted";
export type WorkflowStep = "Find" | "Process" | "Review" | "Submit";

export interface Agent {
  id: string;
  name: string;
  type: AgentType;
  description: string;
  status: AgentStatus;
  tools: string[];
  tasksCompleted: number;
  totalEarned: number;
}

export interface Task {
  id: string;
  agentId: string;
  agentName: string;
  title: string;
  category: AgentType;
  status: TaskStatus;
  earnings: number;
  workflowStep: WorkflowStep;
  createdAt: string;
  completedAt?: string;
}

export interface JobListing {
  id: string;
  title: string;
  description: string;
  category: AgentType;
  estimatedEarnings: number;
  platform: string;
  postedAt: string;
}

// ── Seed Data ────────────────────────────────────────────────

export const AGENT_DEFINITIONS: Omit<
  Agent,
  "id" | "status" | "tasksCompleted" | "totalEarned"
>[] = [
  {
    name: "Translation Agent",
    type: "Translation",
    description:
      "Auto-detects language pairs and translates documents, contracts, and text to 50+ languages with terminology consistency.",
    tools: [
      "Language Detector",
      "Neural MT Engine",
      "Terminology DB",
      "Quality Scorer",
    ],
  },
  {
    name: "Data Entry Agent",
    type: "DataEntry",
    description:
      "Extracts, structures, and fills forms automatically from PDFs, images, and raw text with validation.",
    tools: [
      "OCR Parser",
      "Form Auto-fill",
      "Validation Engine",
      "Spreadsheet Exporter",
    ],
  },
  {
    name: "Medical Coding Agent",
    type: "MedicalCoding",
    description:
      "Assigns ICD-10/CPT codes from clinical notes with compliance checks and audit trail.",
    tools: [
      "Clinical NLP",
      "ICD-10 Database",
      "CPT Lookup",
      "Compliance Checker",
    ],
  },
  {
    name: "Research Agent",
    type: "Research",
    description:
      "Searches web sources, summarizes findings, and compiles structured reports with citations.",
    tools: ["Web Search API", "Summarizer", "Citation Builder", "Fact Checker"],
  },
  {
    name: "Content Writing Agent",
    type: "ContentWriting",
    description:
      "Drafts articles, blog posts, SEO content, and summaries with plagiarism checks.",
    tools: [
      "Text Generator",
      "Grammar Fixer",
      "Plagiarism Checker",
      "SEO Optimizer",
    ],
  },
  {
    name: "Data Scraping Agent",
    type: "DataScraping",
    description:
      "Extracts structured data from websites, PDFs, and documents into clean, exportable formats.",
    tools: ["Web Crawler", "HTML Parser", "Data Cleaner", "CSV Exporter"],
  },
  {
    name: "Transcription Agent",
    type: "Transcription",
    description:
      "Converts audio recordings and documents to structured text with speaker labels and timestamps.",
    tools: [
      "Speech-to-Text",
      "Speaker Diarization",
      "Timestamp Extractor",
      "Format Converter",
    ],
  },
  {
    name: "SEO & Keywords Agent",
    type: "SEO",
    description:
      "Performs keyword research, SERP analysis, and competitor intelligence to optimize content strategies.",
    tools: [
      "Keyword Analyzer",
      "SERP Tracker",
      "Competitor Spy",
      "Backlink Scanner",
    ],
  },
];

export const INITIAL_AGENTS: Agent[] = AGENT_DEFINITIONS.map((def, i) => ({
  id: `agent-${i + 1}`,
  ...def,
  status: i === 0 ? "Active" : i === 1 ? "Active" : i === 2 ? "Active" : "Idle",
  tasksCompleted: [34, 67, 19, 8, 12, 5, 21, 3][i] ?? 0,
  totalEarned: [1240, 2380, 980, 420, 650, 210, 760, 140][i] ?? 0,
}));

export const INITIAL_TASKS: Task[] = [
  {
    id: "task-1",
    agentId: "agent-1",
    agentName: "Translation Agent",
    title: "Spanish Legal Contract Translation (18 pages)",
    category: "Translation",
    status: "Submitted",
    earnings: 85,
    workflowStep: "Submit",
    createdAt: "2026-02-28T10:00:00Z",
    completedAt: "2026-02-28T11:30:00Z",
  },
  {
    id: "task-2",
    agentId: "agent-2",
    agentName: "Data Entry Agent",
    title: "Invoice Data Extraction — 200 PDF Invoices",
    category: "DataEntry",
    status: "Completed",
    earnings: 120,
    workflowStep: "Review",
    createdAt: "2026-03-01T09:00:00Z",
    completedAt: "2026-03-01T14:00:00Z",
  },
  {
    id: "task-3",
    agentId: "agent-3",
    agentName: "Medical Coding Agent",
    title: "Emergency Room Visit — ICD-10 Coding (45 records)",
    category: "MedicalCoding",
    status: "InProgress",
    earnings: 65,
    workflowStep: "Process",
    createdAt: "2026-03-02T08:00:00Z",
  },
  {
    id: "task-4",
    agentId: "agent-1",
    agentName: "Translation Agent",
    title: "French Product Descriptions (E-commerce, 50 items)",
    category: "Translation",
    status: "InProgress",
    earnings: 45,
    workflowStep: "Find",
    createdAt: "2026-03-03T07:00:00Z",
  },
  {
    id: "task-5",
    agentId: "agent-2",
    agentName: "Data Entry Agent",
    title: "CRM Contact Import — 500 Business Cards",
    category: "DataEntry",
    status: "Pending",
    earnings: 95,
    workflowStep: "Find",
    createdAt: "2026-03-04T06:00:00Z",
  },
];

export const INITIAL_JOB_LISTINGS: JobListing[] = [
  {
    id: "job-1",
    title: "German Technical Manual Translation (120 pages)",
    description:
      "Need precise translation of an automotive engineering manual from German to English. Technical vocabulary required.",
    category: "Translation",
    estimatedEarnings: 140,
    platform: "Upwork",
    postedAt: "2026-03-04T04:00:00Z",
  },
  {
    id: "job-2",
    title: "Medical Records Data Entry — 300 Patient Files",
    description:
      "Extract patient demographics, diagnoses, and medications from scanned documents into structured spreadsheet.",
    category: "DataEntry",
    estimatedEarnings: 115,
    platform: "Direct",
    postedAt: "2026-03-04T03:30:00Z",
  },
  {
    id: "job-3",
    title: "Cardiology Clinic — CPT Coding Backlog",
    description:
      "Assign CPT and ICD-10 codes to 80 cardiology procedure notes for billing. HIPAA compliance required.",
    category: "MedicalCoding",
    estimatedEarnings: 95,
    platform: "Freelancer",
    postedAt: "2026-03-04T03:00:00Z",
  },
  {
    id: "job-4",
    title: "Competitor Analysis Report — SaaS Market",
    description:
      "Research 15 competitors in project management SaaS, summarize pricing, features, and positioning.",
    category: "Research",
    estimatedEarnings: 75,
    platform: "Fiverr",
    postedAt: "2026-03-04T02:30:00Z",
  },
  {
    id: "job-5",
    title: "10 SEO Blog Articles — Fintech Niche",
    description:
      "Write 1,500-word articles on cryptocurrency, DeFi, and digital banking for a fintech startup blog.",
    category: "ContentWriting",
    estimatedEarnings: 130,
    platform: "Upwork",
    postedAt: "2026-03-04T02:00:00Z",
  },
  {
    id: "job-6",
    title: "E-commerce Product Data Scraping (5,000 SKUs)",
    description:
      "Extract product titles, prices, descriptions, and images from competitor sites into CSV format.",
    category: "DataScraping",
    estimatedEarnings: 85,
    platform: "Direct",
    postedAt: "2026-03-04T01:30:00Z",
  },
  {
    id: "job-7",
    title: "Podcast Transcription — 8 Episodes (45 min each)",
    description:
      "Transcribe business podcast episodes with speaker labels and clean formatting for show notes.",
    category: "Transcription",
    estimatedEarnings: 60,
    platform: "Fiverr",
    postedAt: "2026-03-04T01:00:00Z",
  },
  {
    id: "job-8",
    title: "Keyword Strategy for Fashion Boutique",
    description:
      "Research long-tail keywords, analyze SERP competition, and deliver 100-keyword strategy with monthly volumes.",
    category: "SEO",
    estimatedEarnings: 55,
    platform: "Upwork",
    postedAt: "2026-03-04T00:30:00Z",
  },
  {
    id: "job-9",
    title: "Japanese Marketing Copy — App Launch",
    description:
      "Translate and localize app store description, push notifications, and email templates from English to Japanese.",
    category: "Translation",
    estimatedEarnings: 70,
    platform: "Freelancer",
    postedAt: "2026-03-03T23:00:00Z",
  },
  {
    id: "job-10",
    title: "Hospital Intake Forms — Batch OCR & Entry",
    description:
      "Process 150 handwritten patient intake forms, extract and validate data into EHR-compatible format.",
    category: "DataEntry",
    estimatedEarnings: 100,
    platform: "Direct",
    postedAt: "2026-03-03T22:00:00Z",
  },
  {
    id: "job-11",
    title: "Orthopedic Surgery Notes — ICD Coding",
    description:
      "Code 60 orthopedic surgery reports with ICD-10-PCS and CPT codes for insurance reimbursement.",
    category: "MedicalCoding",
    estimatedEarnings: 110,
    platform: "Upwork",
    postedAt: "2026-03-03T21:00:00Z",
  },
  {
    id: "job-12",
    title: "Market Research — EV Battery Technology",
    description:
      "Compile a 20-page research report on solid-state battery market trends, key players, and 5-year forecast.",
    category: "Research",
    estimatedEarnings: 90,
    platform: "Fiverr",
    postedAt: "2026-03-03T20:00:00Z",
  },
  {
    id: "job-13",
    title: "Product Descriptions — 100 Skincare Items",
    description:
      "Write persuasive, SEO-optimized product descriptions for luxury skincare brand launching on Amazon.",
    category: "ContentWriting",
    estimatedEarnings: 80,
    platform: "Direct",
    postedAt: "2026-03-03T19:00:00Z",
  },
  {
    id: "job-14",
    title: "Real Estate Listings Scrape — 3 Cities",
    description:
      "Scrape active property listings from three real estate portals and export to normalized CSV with 25 fields.",
    category: "DataScraping",
    estimatedEarnings: 65,
    platform: "Freelancer",
    postedAt: "2026-03-03T18:00:00Z",
  },
  {
    id: "job-15",
    title: "Legal Deposition Transcription — 6 Hours",
    description:
      "Transcribe recorded legal depositions with speaker identification, timestamps, and exhibit references.",
    category: "Transcription",
    estimatedEarnings: 75,
    platform: "Upwork",
    postedAt: "2026-03-03T17:00:00Z",
  },
  {
    id: "job-16",
    title: "Local SEO Audit — Restaurant Chain (8 locations)",
    description:
      "Audit Google Business profiles, NAP consistency, and local keyword rankings. Deliver action plan.",
    category: "SEO",
    estimatedEarnings: 45,
    platform: "Fiverr",
    postedAt: "2026-03-03T16:00:00Z",
  },
  {
    id: "job-17",
    title: "Arabic Website Localization — 40 Pages",
    description:
      "Full RTL localization of corporate website from English to Modern Standard Arabic including UI strings.",
    category: "Translation",
    estimatedEarnings: 120,
    platform: "Direct",
    postedAt: "2026-03-03T15:00:00Z",
  },
  {
    id: "job-18",
    title: "Insurance Claims Data Entry — 400 Claims",
    description:
      "Extract claim details from PDFs and enter into internal claims management system with accuracy validation.",
    category: "DataEntry",
    estimatedEarnings: 90,
    platform: "Upwork",
    postedAt: "2026-03-03T14:00:00Z",
  },
  {
    id: "job-19",
    title: "Competitor Content Analysis — 50 Articles",
    description:
      "Analyze top-ranking articles for target keywords, identify content gaps, and prepare optimization checklist.",
    category: "Research",
    estimatedEarnings: 50,
    platform: "Fiverr",
    postedAt: "2026-03-03T13:00:00Z",
  },
  {
    id: "job-20",
    title: "YouTube Video Captions — Tech Channel (20 videos)",
    description:
      "Transcribe and format captions for 20 tutorial videos, average 15 minutes each, SRT and VTT output.",
    category: "Transcription",
    estimatedEarnings: 55,
    platform: "Freelancer",
    postedAt: "2026-03-03T12:00:00Z",
  },
];

// ── localStorage helpers ─────────────────────────────────────

const AGENTS_KEY = "aiworkspace_agents";
const TASKS_KEY = "aiworkspace_tasks";

export function loadAgents(): Agent[] {
  try {
    const stored = localStorage.getItem(AGENTS_KEY);
    if (stored) return JSON.parse(stored) as Agent[];
  } catch {}
  return INITIAL_AGENTS;
}

export function saveAgents(agents: Agent[]): void {
  localStorage.setItem(AGENTS_KEY, JSON.stringify(agents));
}

export function loadTasks(): Task[] {
  try {
    const stored = localStorage.getItem(TASKS_KEY);
    if (stored) return JSON.parse(stored) as Task[];
  } catch {}
  return INITIAL_TASKS;
}

export function saveTasks(tasks: Task[]): void {
  localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
}
