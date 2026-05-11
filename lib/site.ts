export const site = {
  name: "Thrubyte",
  tagline: "Engineering the digital edge.",
  description:
    "Thrubyte is a product-first technology studio building AI systems, web platforms, and the software backbone businesses run on.",
  url: "https://thrubyte.com",
  email: "hello@thrubyte.com",
  location: "Remote-first · Global",
  social: {
    twitter: "https://twitter.com/thrubyte",
    linkedin: "https://linkedin.com/company/thrubyte",
    github: "https://github.com/thrubyte"
  }
};

export const nav = [
  { label: "Services", href: "/#services" },
  { label: "Work", href: "/#work" },
  { label: "Process", href: "/#process" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" }
];

export type Service = {
  title: string;
  description: string;
  icon: string;
  bullets: string[];
  span?: "1" | "2";
  accent?: "cyan" | "violet" | "emerald" | "amber" | "pink";
};

export const services: Service[] = [
  {
    title: "AI Development",
    description:
      "Production-grade AI agents, LLM apps, RAG pipelines, and intelligent automations tailored to your domain.",
    icon: "Sparkles",
    bullets: ["LLM apps & agents", "RAG & knowledge bases", "Voice & vision AI"],
    span: "2",
    accent: "violet"
  },
  {
    title: "Web Development",
    description:
      "Marketing sites, SaaS platforms, and complex web apps engineered for speed, SEO, and conversions.",
    icon: "Globe",
    bullets: ["Next.js & React", "Headless CMS", "Performance budgets"],
    accent: "cyan"
  },
  {
    title: "Product Engineering",
    description:
      "Full-stack product teams that ship — from zero-to-one MVPs to mature platforms scaled to millions of requests.",
    icon: "Rocket",
    bullets: ["MVP in weeks", "Mobile & web", "Design systems"],
    accent: "pink"
  },
  {
    title: "Maintain & Scale",
    description:
      "Take over inherited products with confidence — we untangle legacy code, harden infra, and ship features again.",
    icon: "Wrench",
    bullets: ["Legacy rescue", "Code audits", "On-call support"],
    accent: "amber"
  },
  {
    title: "Cloud & DevOps",
    description:
      "Pragmatic cloud architecture on AWS, GCP, and Vercel. CI/CD, observability, and cost-aware scaling.",
    icon: "Cloud",
    bullets: ["Infra as code", "CI/CD pipelines", "Observability"],
    accent: "emerald"
  },
  {
    title: "UI / UX Design",
    description:
      "Interfaces that feel inevitable. Research-driven, accessible, and engineered to convert.",
    icon: "Wand2",
    bullets: ["Brand & visual", "Product UX", "Design systems"],
    span: "2",
    accent: "cyan"
  }
];

export type Project = {
  title: string;
  category: string;
  blurb: string;
  tags: string[];
  metric?: { label: string; value: string };
};

export const projects: Project[] = [
  {
    title: "Atlas — AI Performance Copilot",
    category: "AI · Data",
    blurb:
      "An accuracy-first marketing analytics agent with a domain glossary, deterministic critic, and quality log. 0 fabrications across 41 numeric facts.",
    tags: ["LLM agent", "RAG", "FastAPI", "Postgres"],
    metric: { label: "Accuracy", value: "100%" }
  },
  {
    title: "TaxFlow — CPA Worksheet Automation",
    category: "Product · AI",
    blurb:
      "Replaced a 1–2 hour CPA worksheet with a 30-second automated YTD owner-tax report. QuickBooks + BambooHR + LLM-extracted pay stubs.",
    tags: ["Next.js", "QBO API", "GPT-4o", "Stripe"],
    metric: { label: "Time saved", value: "120×" }
  },
  {
    title: "Marketing Leads Brain",
    category: "Platform · Backend",
    blurb:
      "Single FastAPI gateway that consolidates 11 marketing modules, two-tier sync architecture, and an AI scheduler.",
    tags: ["FastAPI", "Async SQLAlchemy", "Render", "Celery"],
    metric: { label: "Modules", value: "11" }
  },
  {
    title: "Performance Tracking Dashboard",
    category: "Web · Analytics",
    blurb:
      "Spreadsheet-killer dashboard with global targets, pace-adjusted R/Y/G grading, and an Atlas-aware UI surface.",
    tags: ["React", "Vite", "ApexCharts"],
    metric: { label: "Campaigns", value: "7×11" }
  }
];

export const stack = [
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "Python",
  "FastAPI",
  "Django",
  "PostgreSQL",
  "Redis",
  "OpenAI",
  "Anthropic",
  "LangChain",
  "AWS",
  "Vercel",
  "Docker",
  "Tailwind CSS",
  "Framer Motion",
  "Stripe",
  "Supabase",
  "Cloudflare"
];

export const process = [
  {
    step: "01",
    title: "Discover",
    body: "Workshops, technical audits, and a shared north star. We define the smallest valuable bet you can ship."
  },
  {
    step: "02",
    title: "Design",
    body: "Information architecture, flows, and a polished UI prototype your team and customers can actually feel."
  },
  {
    step: "03",
    title: "Build",
    body: "Weekly increments, demoed every Friday. Production code, real data, no Figma-to-PDF theatre."
  },
  {
    step: "04",
    title: "Launch",
    body: "We own deployment, observability, and the first 30 days of metrics so the launch sticks."
  },
  {
    step: "05",
    title: "Evolve",
    body: "Retainer-style partnership for the long arc — new features, scale, and the next bet."
  }
];

export const testimonials = [
  {
    quote:
      "Thrubyte rewrote our analytics layer and shipped an AI copilot that our team actually trusts. Numbers stopped lying.",
    name: "Director of Marketing",
    role: "Multi-state services firm"
  },
  {
    quote:
      "They took over a tangled legacy codebase, stabilised it in a month, and started shipping new features the next sprint.",
    name: "CTO",
    role: "Healthtech scaleup"
  },
  {
    quote:
      "The product feels inevitable now. Customers stopped asking for the old workflow within two weeks.",
    name: "Head of Product",
    role: "Fintech startup"
  }
];

export const stats = [
  { label: "Products shipped", value: "40+" },
  { label: "Team experience", value: "8 yrs" },
  { label: "Avg. ship cadence", value: "weekly" },
  { label: "Client retention", value: "94%" }
];
