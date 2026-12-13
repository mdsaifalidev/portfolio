// Single source of truth for the home page (and, from M3, the RAG knowledge base).
// Wrap a phrase in **double asterisks** to highlight it as a metric.

export type Link = { label: string; href: string };

export type Experience = {
  company: string;
  role: string;
  location: string;
  start: string;
  end: string;
  bullets: string[];
  tags: string[];
};

export type Project = {
  slug: string;
  title: string;
  summary: string;
  highlights: string[];
  tags: string[];
  kind: "personal" | "work";
  status?: "in-progress";
  featured?: boolean;
  /** Has a case study at content/projects/<slug>.mdx */
  caseStudy?: boolean;
  /** Draft case studies only render in `pnpm dev` until reviewed. */
  draft?: boolean;
  /** Screenshot under /public, 16:10. Default / light theme. */
  image?: string;
  /** Screenshot under /public, 16:10. Dark theme variant. */
  imageDark?: string;
  live?: string;
  code?: Link[];
};

export type SkillGroup = { label: string; items: string[] };

/**
 * A HashCash platform Saif worked on. Product names are withheld under company policy.
 * `draft: true` hides the whole entry outside `pnpm dev`; `caseStudy.draft` hides only the write-up.
 */
export type Platform = {
  slug: string;
  /** Shown as `<service>.service` in the systemctl-style card. */
  service: string;
  name: string;
  tagline: string;
  /** What Saif personally did. */
  contribution: string[];
  /** Notable engineering decisions on the platform. */
  decisions: string[];
  stack: string[];
  metric?: string;
  caseStudy?: { draft?: boolean };
  draft?: boolean;
};

export type Evidence = { text: string; href?: string; draft?: boolean };

/** One row of the capability matrix: a domain, what Saif shipped in it, and the tools used. */
export type Capability = { domain: string; evidence: Evidence[]; tools: string[] };

export const profile = {
  name: "Md. Saif Ali",
  initials: "MSA",
  role: "Full-Stack Software Engineer",
  headline:
    "I build scalable Node.js backends and production AI systems (RAG, MCP).",
  location: "Durgapur, West Bengal, India",
  timezone: "IST (UTC+5:30)",
  availability: "Open to work, remote or relocation",
  email: "saifmd9536@gmail.com",
  resume: "/MD_SAIF_ALI_Resume.pdf",
  github: "https://github.com/mdsaifalidev",
  linkedin: "https://www.linkedin.com/in/mdsaifali09",
};

export const about: string[] = [
  "I'm a full-stack software engineer with **3+ years** of experience in Node.js backends, event-driven microservices, and Generative AI applications.",
  "At HashCash Consultants LLC I built a **multi-tenant RAG platform** with Python, FastAPI, LangGraph, Amazon Bedrock, and Pinecone. It serves **5+ organizations** and **100+ employees** across **10,000+ documents**, cutting search time by **30%**, with tenant-scoped S3 uploads, per-tenant auth and usage limits, PostgreSQL chat memory, prompt-injection guardrails, a human approval queue, and audit logging.",
  "I also published a read-only **MCP server** on PyPI and npm (**500+ downloads**, **20+ developers**) that helps Claude Code and Cursor generate working integration code for a large API, cutting integration time by **40%**. Before HashCash, at Ayanlabs, I built a **6+ service** microservices backend handling **5,000+ API requests/day** at **99.9% uptime**, wired with RabbitMQ and deployed to Kubernetes on AWS.",
  "I prefer work I can measure, whether that is lower p95 latency, faster deployments, or higher test coverage. Across the stack I work comfortably on REST APIs, React and Next.js interfaces, and AWS CI/CD.",
];

export const experience: Experience[] = [
  {
    company: "HashCash Consultants LLC",
    role: "Software Engineer",
    location: "Kolkata, West Bengal",
    start: "Sep 2025",
    end: "Present",
    bullets: [
      "Developed a multi-tenant RAG platform using Python, FastAPI, LangGraph, Amazon Bedrock Nova Lite and Pinecone that answers employee questions from internal documents (such as HR, IT and travel policies), serving **5+ organizations** and **100+ employees** over **10,000+ documents** and cutting search time by **30%**.",
      "Built the document pipeline: files upload from the browser to tenant-scoped S3 prefixes through presigned URLs, then a worker extracts and chunks the text and stores Titan embeddings in isolated Pinecone namespaces.",
      "Enforced per-tenant auth, usage limits and PostgreSQL chat memory for follow-up questions, plus guardrails against prompt injection, a human approval queue for sensitive requests, audit logs and GlassFlow Rius tracing.",
      "Published a read-only MCP server on PyPI and npm (**500+ downloads**, **20+ developers**) that helps Claude Code and Cursor generate working integration code for a large API, cutting integration time by **40%**.",
      "Cut REST API p95 latency by **20%** in a production MERN app by adding database indexes and rewriting slow queries.",
    ],
    tags: [
      "RAG",
      "Python",
      "FastAPI",
      "LangGraph",
      "Amazon Bedrock",
      "Pinecone",
      "S3",
      "PostgreSQL",
      "MongoDB",
      "MCP",
      "PyPI",
      "npm",
    ],
  },
  {
    company: "Ayanlabs Solutions Pvt. Ltd.",
    role: "Full Stack Developer",
    location: "Remote",
    start: "Aug 2024",
    end: "Aug 2025",
    bullets: [
      "Designed and built a Node.js/Express.js backend of **6+ microservices** handling **5,000+ API requests/day** at **99.9% uptime**, containerised with Docker (images in AWS ECR) and deployed on Kubernetes.",
      "Managed the production AWS environment: EC2, S3 (media and backups), IAM roles and permissions, Route 53 domains, and CloudWatch logs.",
      "Connected services asynchronously with RabbitMQ using RPC and event-driven messaging.",
      "Automated CI/CD with GitHub Actions and Mocha/Chai unit and integration tests, making deployments **60% faster** and raising test coverage to **80%+**.",
    ],
    tags: ["Node.js", "Express", "Docker", "Kubernetes", "AWS", "RabbitMQ", "GitHub Actions"],
  },
  {
    company: "Sasefied",
    role: "Full Stack Developer Intern",
    location: "Remote",
    start: "Jan 2024",
    end: "Jun 2024",
    bullets: [
      "Implemented Stripe payments and asynchronous RabbitMQ order confirmations in a PERN-stack app, processing **1,000+ transactions (INR 1 lakh+)** and **1,000+ order confirmations** in production.",
      "Isolated high-traffic workloads into microservices and reduced page load by **~40%** through PostgreSQL tuning, Redis caching and TanStack Query.",
    ],
    tags: ["PostgreSQL", "Express", "React", "Node.js", "Stripe", "RabbitMQ", "Redis"],
  },
  {
    company: "E-SUTRA Technologies Pvt. Ltd.",
    role: "Full Stack Developer Intern",
    location: "Remote",
    start: "Jun 2023",
    end: "Nov 2023",
    bullets: [
      "Built MERN-stack features, including RESTful APIs and third-party payment gateway integrations.",
      "Integrated OAuth2-based social login and refined UI/UX iteratively within an Agile/Scrum team.",
    ],
    tags: ["MongoDB", "Express", "React", "Node.js", "OAuth2"],
  },
];

export const projects: Project[] = [
  {
    slug: "insightflow",
    title: "InsightFlow",
    summary:
      "Upload a CSV or Excel file and get an interactive dashboard plus an AI-written executive brief where code computes every figure instead of the model.",
    highlights: [
      "p95 filtered queries **368-377 ms**",
      "1M rows (86.7 MB) to a dashboard in **~12 s**",
      "**189** unit & integration tests + Playwright E2E",
    ],
    tags: ["Next.js 16", "Fastify", "FastAPI", "Polars", "PostgreSQL", "Redis", "S3", "Docker", "Turborepo"],
    kind: "personal",
    featured: true,
    caseStudy: true,
    image: "/projects/dashboard-light.webp",
    imageDark: "/projects/dashboard-dark.webp",
    live: "https://useinsightflow.vercel.app",
    code: [{ label: "Code", href: "https://github.com/mdsaifalidev/InsightFlow" }],
  },
  {
    slug: "portfolio-ai-assistant",
    title: "Portfolio AI Assistant",
    summary:
      "The assistant on this site: ask about my experience and get streamed answers grounded in my CV and case studies, with numbered links to the sources.",
    highlights: [
      "RAG over a build-time embeddings index, with no vector DB needed at this scale",
      "Streaming answers with **[n]** source citations in **~1.2 s** to first token",
      "Upstash rate limiting + prompt-injection guardrails, verified by a **24/24** evaluation suite",
    ],
    tags: ["Next.js", "Vercel AI SDK", "Gemini", "Embeddings", "Upstash Redis", "TypeScript"],
    kind: "personal",
    caseStudy: true,
    image: "/projects/portfolio-ai-assistant-v3.jpg",
    // TODO(Saif): add `code: [{ label: "Code", href: "https://github.com/mdsaifalidev/<repo>" }]` once pushed.
  },
  {
    slug: "event-driven-microservices",
    title: "Event-driven Microservices on AWS",
    summary:
      "A Node.js/Express microservices backend communicating over RabbitMQ (RPC and events), containerised and shipped to Kubernetes on AWS with GitHub Actions.",
    highlights: [
      "**60%** faster deployments",
      "**80%+** test coverage",
      "**6+** services on Kubernetes (5,000+ req/day, 99.9% uptime)",
    ],
    tags: ["Node.js", "Express", "RabbitMQ", "Docker", "Kubernetes", "AWS", "GitHub Actions"],
    kind: "work",
    caseStudy: true,
    draft: true,
  },
];

export const skills: SkillGroup[] = [
  { label: "Languages", items: ["JavaScript", "TypeScript", "Python", "SQL"] },
  {
    label: "Generative AI",
    items: [
      "RAG (Retrieval-Augmented Generation)",
      "MCP (Model Context Protocol)",
      "LangGraph",
      "Amazon Bedrock",
      "OpenAI",
      "Gemini",
      "Vercel AI SDK",
      "Vector Search",
      "Embeddings",
      "Prompt Engineering",
      "LLM Guardrails",
      "LLM Evaluation",
    ],
  },
  {
    label: "Backend",
    items: [
      "Node.js",
      "Express.js",
      "NestJS",
      "Fastify",
      "FastAPI",
      "REST APIs",
      "GraphQL",
      "Microservices",
      "Multi-tenancy",
      "RabbitMQ",
      "BullMQ",
      "JWT",
      "OAuth2",
    ],
  },
  {
    label: "Frontend",
    items: [
      "React.js",
      "Next.js",
      "Redux",
      "TanStack Query",
      "Zustand",
      "Tailwind CSS",
      "HTML",
      "CSS",
      "Socket.IO (WebSockets)",
    ],
  },
  {
    label: "Databases & Data",
    items: ["PostgreSQL", "MongoDB", "Redis", "Pinecone", "Prisma ORM", "Polars"],
  },
  {
    label: "Cloud & DevOps",
    items: [
      "AWS (EC2, S3, Lambda, SQS, ECR, IAM, CloudWatch)",
      "Docker",
      "Kubernetes",
      "GitHub Actions",
      "CI/CD",
      "Render",
    ],
  },
  {
    label: "Testing & Tools",
    items: [
      "Jest",
      "Mocha",
      "Chai",
      "Playwright (E2E)",
      "Unit & Integration Testing",
      "Git",
      "Agile/Scrum",
    ],
  },
];

// ---------------------------------------------------------------------------
// HashCash Consultants LLC platforms. Published fields stick to facts on Saif's CV;
// anything drafted from a teammate's public write-up stays `draft` until Saif confirms it.
// ---------------------------------------------------------------------------
export const platforms: Platform[] = [
  {
    slug: "mcp-knowledge-server",
    service: "mcp-knowledge",
    name: "MCP Knowledge Server",
    tagline:
      "A read-only Model Context Protocol server: developers ask about a large API in plain English from any MCP-capable AI assistant and get working, auth-aware integration code.",
    contribution: [
      "Built the read-only MCP knowledge server used from Claude Code, Cursor, Codex and Gemini.",
      "Built the pipeline that turns a large published API into one clean, queryable model.",
      "Shipped it as a Python package on PyPI (FastMCP) and a TypeScript package on npm (@modelcontextprotocol/sdk), both from one generated model with a regression test suite.",
    ],
    decisions: [
      "The server is read-only and serves documentation, so it never executes live calls, moves funds, or reads balances.",
      "A normalisation step merges duplicate operations and keeps each operation's auth scheme and request schema intact, so assistants generate the right call without guessing.",
      "Intent-based routing asks what the developer is building and limits results to that product area.",
      "Generated code reads a developer-supplied BASE_URL instead of hard-coded hosts.",
    ],
    stack: ["MCP", "Python", "FastMCP", "TypeScript", "PyPI", "npm"],
    metric: "**500+** downloads · **20+** developers · **40%** faster integration",
    caseStudy: {},
  },
  {
    slug: "multi-tenant-rag",
    service: "rag-platform",
    name: "Multi-tenant RAG Platform",
    tagline:
      "A multi-tenant RAG platform where each client or organization gets an isolated knowledge base for internal documents, with guardrails, chat memory and auditability.",
    contribution: [
      "Built the multi-tenant platform using Python, FastAPI, LangGraph, Amazon Bedrock Nova Lite and Pinecone, serving 5+ organizations and 100+ employees over 10,000+ documents and cutting search time by 30%.",
      "Built the document pipeline: files upload from the browser to tenant-scoped S3 prefixes through presigned URLs, then a worker extracts and chunks the text and stores Titan embeddings in isolated Pinecone namespaces.",
      "Enforced per-tenant auth, usage limits and PostgreSQL chat memory for follow-up questions, plus guardrails against prompt injection, a human approval queue for sensitive requests, audit logs and GlassFlow Rius tracing.",
    ],
    decisions: [
      "Storage and vector isolation use tenant-scoped S3 prefixes, separate Pinecone namespaces, and per-tenant auth and usage limits so one tenant cannot query another organization's files.",
      "Direct-to-S3 presigned uploads keep large files off the FastAPI server while a background worker handles extraction, chunking and Titan embedding.",
      "Prompt-injection guardrails, a human approval queue for sensitive requests, audit logs and GlassFlow Rius tracing keep multi-tenant runs safe and inspectable.",
    ],
    stack: [
      "Python",
      "FastAPI",
      "LangGraph",
      "Amazon Bedrock (Nova Lite & Titan)",
      "Pinecone",
      "S3",
      "PostgreSQL",
      "GlassFlow Rius",
    ],
    metric: "**5+** orgs · **100+** employees · **10,000+** docs · **30%** faster search",
    caseStudy: {},
  },
  {
    slug: "hrms",
    service: "hrms",
    name: "HRMS",
    tagline: "Internal human-resources platform: onboarding, attendance, leave, payroll and the org hierarchy.",
    contribution: [
      // TODO(Saif): replace with the modules and features you personally built.
      "Contributed to the HRMS platform across onboarding, attendance, leave and payroll workflows.",
    ],
    decisions: [
      "Approval-workflow engine routes leave requests through configurable approval chains.",
      "Approved leave and attendance feed payroll, so pay calculations use the same records HR approves.",
      "Access follows the org hierarchy: managers act on their own reports' requests.",
    ],
    stack: [], // TODO(Saif): add the stack you used.
    caseStudy: { draft: true },
    draft: true,
  },
  {
    slug: "realtime-communication",
    service: "realtime-comms",
    name: "Real-Time Communication Platform",
    tagline: "Slack-style team messaging with channels, threads, presence, and audio/video calls.",
    contribution: [
      // TODO(Saif): replace with the parts you personally built (messaging, presence, calling, ...).
      "Contributed to the real-time messaging and calling features.",
    ],
    decisions: [
      "One Socket.IO event model carries messages, delivery and read receipts, presence and typing indicators.",
      "Calling moved from peer-to-peer WebRTC to a LiveKit SFU so group calls stay smooth without overloading clients.",
    ],
    stack: ["Socket.IO", "WebRTC", "LiveKit", "Node.js"],
    caseStudy: { draft: true },
    draft: true,
  },
];

export const capabilities: Capability[] = [
  {
    domain: "Generative AI & RAG",
    evidence: [
      { text: "Multi-tenant RAG platform serving 5+ orgs and 100+ employees (30% faster search)", href: "/#platforms" },
      { text: "Grounded AI briefs in InsightFlow", href: "/projects/insightflow" },
      { text: "This site's cited AI assistant", href: "/projects/portfolio-ai-assistant" },
    ],
    tools: ["RAG", "LangGraph", "Amazon Bedrock", "OpenAI", "Gemini", "Pinecone", "LLM Guardrails", "LLM Evaluation", "Prompt engineering"],
  },
  {
    domain: "AI agent tooling",
    evidence: [
      { text: "Read-only MCP server cutting API integration time by 40%", href: "/#platforms" },
      { text: "Published on PyPI (FastMCP) and npm (500+ downloads, 20+ developers)", href: "/#platforms" },
    ],
    tools: ["MCP", "FastMCP", "TypeScript SDK", "Vector search"],
  },
  {
    domain: "Backend & APIs",
    evidence: [
      { text: "p95 REST latency cut by 20% through indexing and query work", href: "/#experience" },
      { text: "Fastify + FastAPI services in InsightFlow", href: "/projects/insightflow" },
    ],
    tools: ["Node.js", "Express", "NestJS", "Fastify", "FastAPI", "GraphQL", "REST", "Multi-tenancy", "Python", "JWT", "OAuth2"],
  },
  {
    domain: "Distributed systems",
    evidence: [{ text: "6+ microservices over RabbitMQ handling 5,000+ API requests/day at 99.9% uptime", href: "/#experience" }],
    tools: ["Microservices", "RabbitMQ", "BullMQ", "Redis", "AWS SQS", "Event-driven design"],
  },
  {
    domain: "Real-time systems",
    evidence: [
      { text: "Full-stack real-time chat app", href: "https://github.com/mdsaifalidev/Full-Stack-Realtime-Chat-App" },
      { text: "Team messaging and calling platform at HashCash", href: "/#platforms", draft: true },
    ],
    tools: ["Socket.IO", "WebSockets", "WebRTC", "LiveKit"],
  },
  {
    domain: "Frontend",
    evidence: [
      { text: "Shopfinity admin dashboard and storefront", href: "https://shopfinity-xi.vercel.app" },
      { text: "InsightFlow dashboards and this site", href: "/projects/insightflow" },
    ],
    tools: ["React", "Next.js", "TypeScript", "Redux", "TanStack Query", "Zustand", "Tailwind CSS"],
  },
  {
    domain: "Data",
    evidence: [
      { text: "Page loads ~40% faster via PostgreSQL tuning and Redis caching", href: "/#experience" },
      { text: "1M-row datasets queried at p95 under 400 ms with Polars", href: "/projects/insightflow" },
    ],
    tools: ["PostgreSQL", "MongoDB", "Pinecone", "Redis", "Prisma", "Polars"],
  },
  {
    domain: "Cloud & DevOps",
    evidence: [
      { text: "Services on Kubernetes on AWS, with images in ECR", href: "/#experience" },
      { text: "CI/CD making deployments 60% faster", href: "/#experience" },
    ],
    tools: ["Docker", "Kubernetes", "AWS (EC2, S3, Lambda, SQS)", "GitHub Actions", "Render"],
  },
  {
    domain: "Payments & auth",
    evidence: [
      { text: "Stripe payments (1,000+ transactions, INR 1 lakh+) and 1,000+ order confirmations at Sasefied", href: "/#experience" },
      { text: "OAuth2 social login and payment gateway integrations at E-SUTRA", href: "/#experience" },
    ],
    tools: ["Stripe", "PayPal", "JWT", "OAuth2"],
  },
  {
    domain: "Testing & quality",
    evidence: [
      { text: "80%+ coverage with Mocha/Chai at Ayanlabs", href: "/#experience" },
      { text: "189 tests + Playwright E2E in InsightFlow", href: "/projects/insightflow" },
    ],
    tools: ["Jest", "Mocha", "Chai", "Vitest", "Playwright"],
  },
];

export const education = {
  degree: "Bachelor of Computer Applications (BCA)",
  school: "Bengal College of Engineering and Technology (BCET), Durgapur",
  start: "2022",
  end: "2025",
};

export const certifications: (Link & { issuer: string })[] = [
  {
    label: "NodeJS - The Complete Guide (MVC, REST APIs, GraphQL, Deno)",
    issuer: "Udemy",
    href: "https://ude.my/UC-d9afe7b1-4a9f-4111-8355-cd1d05775d53",
  },
];

export type NavItem = { id: string; label: string; primary?: boolean };

/** `primary` sections appear in the stub's nav; the command palette lists them all. */
export const navSections: NavItem[] = [
  { id: "work", label: "Work", primary: true },
  { id: "platforms", label: "Platforms" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience", primary: true },
  { id: "capabilities", label: "Capabilities", primary: true },
  { id: "telemetry", label: "Visitors" },
  { id: "writing", label: "Writing" },
  { id: "about", label: "About", primary: true },
  { id: "contact", label: "Contact", primary: true },
];
