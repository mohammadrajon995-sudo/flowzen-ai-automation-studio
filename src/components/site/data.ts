import { Bot, Code2, Database, FileSearch, Mail, MessageSquare, Phone, ShoppingCart, Users, Workflow } from "lucide-react";

export const BRAND = {
  name: "Flowzen Studio",
  tagline: "Make Business Simpler with AI & Automation.",
  founder: "Mohammad Rajon",
  role: "Founder & AI Automation Engineer",
  businessEmail: "flowzenstudio.bd@gmail.com",
  personalEmail: "rajonfrelancer@gmail.com",
  linkedin: "https://www.linkedin.com/in/mohammad-rajon-103535451/",
};

/** Replace with the founder's real photo URL (e.g. a Lovable asset URL). Empty shows the placeholder. */
export const FOUNDER_PHOTO = "";

export const NAV = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/solutions", label: "Solutions" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export const SERVICES = [
  {
    id: "customer-support", icon: MessageSquare, title: "AI Customer Support Automation",
    short: "Answer common customer questions instantly, on the channels customers already use.",
    description: "We design AI assistants that handle routine inquiries using your own FAQs and product information, and hand anything complex to a person.",
    problems: ["Inquiries arrive after hours and go unanswered", "Your team repeats the same answers every day", "Slow replies cost you interested customers"],
    builds: ["AI Chatbots", "FAQ Automation", "Customer Inquiry Handling", "Customer Support Workflows"],
    flow: ["Customer message", "AI understands intent", "Answer or hand-off", "Conversation logged"],
  },
  {
    id: "lead-order", icon: ShoppingCart, title: "Lead & Order Management Automation",
    short: "Capture every lead and order in a structured, searchable place.",
    description: "We automate how customer details and orders are collected, checked and stored, so nothing is lost in chat threads or notebooks.",
    problems: ["Orders scattered across chats and spreadsheets", "Missing phone numbers or addresses", "Leads forgotten before follow-up"],
    builds: ["Lead Capture", "Customer Information Collection", "Order Collection", "Automated Follow-up"],
    flow: ["New lead or order", "Details collected", "Record stored", "Follow-up scheduled"],
  },
  {
    id: "email-assistant", icon: Mail, title: "AI Email Assistant",
    short: "Sort the inbox and prepare reply drafts your team approves.",
    description: "We build assistants that classify incoming email and draft replies for human review — drafts are never sent without approval.",
    problems: ["Important emails buried in the inbox", "Hours spent writing similar replies", "No clear view of what needs attention"],
    builds: ["Email Sorting", "AI Email Drafting", "Inquiry Classification", "Email Workflow Automation"],
    flow: ["Incoming email", "AI classification", "Draft prepared", "Human approves"],
  },
  {
    id: "workflow-api", icon: Workflow, title: "Custom Workflow & API Automation",
    short: "Connect the tools you already use and remove copy-paste work.",
    description: "We map your processes and connect your software through APIs and webhooks, so data moves where it needs to go automatically.",
    problems: ["Data copied by hand between tools", "Systems that don't talk to each other", "Processes that depend on one person remembering"],
    builds: ["Business Workflow Automation", "REST API Integration", "Webhook Integration", "Data Synchronization"],
    flow: ["Trigger event", "Data transformed", "Systems updated", "Team notified"],
  },
  {
    id: "voice-agent", icon: Phone, title: "AI Voice Agent Development",
    short: "Voice assistants that answer calls and handle simple requests.",
    description: "We develop voice agents that greet callers, answer routine questions and capture appointment requests, with clear escalation to staff.",
    problems: ["Missed calls during busy hours", "Staff tied up with routine phone questions", "Appointment requests noted inconsistently"],
    builds: ["AI Phone Receptionist", "Appointment Handling", "Voice Interaction", "Automated Call Workflows"],
    flow: ["Incoming call", "Voice AI responds", "Request captured", "Staff notified"],
  },
  {
    id: "knowledge-base", icon: FileSearch, title: "AI Chatbot & Knowledge Base Systems",
    short: "Assistants that answer from your own documents and policies.",
    description: "We turn your documents, FAQs and guides into an assistant that retrieves accurate answers for customers or staff.",
    problems: ["Information spread across many documents", "New staff keep asking the same questions", "Inconsistent answers to customers"],
    builds: ["Document-Based AI Assistant", "Business FAQ Systems", "Knowledge Retrieval", "Customer Information Assistance"],
    flow: ["Question asked", "Relevant documents found", "Answer generated", "Source referenced"],
  },
] as const;

export const CHALLENGES = [
  { problem: "Missed Customer Inquiries", solution: "AI support that replies around the clock and escalates when needed.", service: "customer-support" },
  { problem: "Repetitive Manual Tasks", solution: "Workflows that handle the routine steps automatically.", service: "workflow-api" },
  { problem: "Delayed Lead Follow-ups", solution: "Leads stored instantly with scheduled follow-up reminders.", service: "lead-order" },
  { problem: "Disorganized Order Management", solution: "Structured order collection with validated customer details.", service: "lead-order" },
  { problem: "Time-consuming Email Management", solution: "Classified inboxes and reply drafts for human approval.", service: "email-assistant" },
  { problem: "Disconnected Software Systems", solution: "API and webhook integrations that keep data in sync.", service: "workflow-api" },
] as const;

export const EXAMPLE_FLOWS = [
  { title: "Customer inquiry handling", steps: ["Customer Inquiry", "AI Classification", "Response"] },
  { title: "Order notification", steps: ["New Order", "Data Collection", "Order Notification"] },
  { title: "Lead follow-up", steps: ["New Lead", "Lead Storage", "Follow-up"] },
  { title: "Inbox organisation", steps: ["Incoming Email", "AI Classification", "Organized Inbox"] },
] as const;

export const PROCESS = [
  { n: "01", title: "Discover", text: "We learn how your business runs today and where time is lost to repetitive work." },
  { n: "02", title: "Plan", text: "We map the workflow, agree on scope and decide what should stay human." },
  { n: "03", title: "Build", text: "We build the automation with the tools that suit your setup." },
  { n: "04", title: "Test", text: "We test with realistic scenarios and refine until it behaves reliably." },
  { n: "05", title: "Deploy & Support", text: "We launch, monitor and adjust as your business needs change." },
] as const;

export const TECH = [
  { name: "n8n", icon: Workflow, text: "Visual workflow automation for connecting apps and services." },
  { name: "Python", icon: Code2, text: "Scripting, data processing and custom automation logic." },
  { name: "JavaScript", icon: Code2, text: "Custom functions, integrations and web interfaces." },
  { name: "REST APIs", icon: Database, text: "Connecting business software through standard interfaces." },
  { name: "Webhooks", icon: Workflow, text: "Real-time triggers that start workflows the moment events happen." },
  { name: "PostgreSQL", icon: Database, text: "Reliable structured storage for leads, orders and records." },
  { name: "AI Platforms", icon: Bot, text: "Language models for understanding, classifying and drafting text." },
] as const;

export const FAQ = [
  { q: "What kind of businesses do you work with?", a: "Small and growing businesses, agencies, e-commerce stores, clinics, consultancies and educational institutions — anyone with repetitive work that follows a pattern." },
  { q: "Do I need technical knowledge to use the automations?", a: "No. We build and configure everything, then show your team how to use and monitor it." },
  { q: "Will AI replace my team?", a: "No. Automation handles routine steps so your team can focus on work that needs people. Sensitive actions, such as sending emails, can always require human approval." },
  { q: "Can you connect the tools I already use?", a: "In most cases, yes — if a tool offers an API or webhooks, we can usually integrate it. We confirm this during discovery." },
  { q: "How long does a project take?", a: "It depends on scope. A focused automation can take days; larger systems take longer. We agree on a timeline after the discovery call." },
  { q: "How is pricing decided?", a: "Every project is scoped individually. After understanding your needs, we send a clear proposal before any work begins." },
] as const;

export const SOLUTIONS = [
  { id: "ecommerce", icon: ShoppingCart, title: "E-commerce Businesses",
    problems: ["Product questions arriving all day", "Orders taken manually in chat", "No consistent order records"],
    solutions: ["AI replies using your product catalog", "Structured order collection", "Automatic order notifications"] },
  { id: "agencies", icon: Users, title: "Digital Marketing Agencies",
    problems: ["Leads from many campaigns and forms", "Manual client reporting", "Slow lead response"],
    solutions: ["Central lead capture from every source", "Automated report data collection", "Instant lead alerts and follow-ups"] },
  { id: "smes", icon: Workflow, title: "SMEs",
    problems: ["Staff time lost to admin", "Data spread across tools", "Processes that live in people's heads"],
    solutions: ["Documented, automated workflows", "Connected software via APIs", "Daily summaries for owners"] },
  { id: "clinics", icon: Phone, title: "Clinics and Consultancies",
    problems: ["Missed appointment calls", "Repeated questions about hours and services", "Manual booking notes"],
    solutions: ["Voice or chat receptionist for routine requests", "FAQ assistant for common questions", "Structured appointment requests"] },
  { id: "education", icon: FileSearch, title: "Educational Institutions",
    problems: ["Admission inquiries peak seasonally", "Information across many documents", "Slow responses to parents and students"],
    solutions: ["Knowledge-base assistant for policies and courses", "Inquiry classification and routing", "Automated follow-up messages"] },
  { id: "startups", icon: Bot, title: "Growing Startups",
    problems: ["Small team, growing workload", "Tools added without integration", "Manual onboarding steps"],
    solutions: ["Automations that scale with demand", "Integrated tool stack", "Automated onboarding workflows"] },
] as const;
