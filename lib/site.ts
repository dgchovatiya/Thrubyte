export const site = {
  name: "Thrubyte",
  tagline: "Engineering the digital edge.",
  description:
    "Thrubyte is a full-spectrum technology studio building AI systems, web platforms, and the digital backbone modern businesses run on.",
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
  { label: "Blog", href: "/#blog" },
  { label: "Process", href: "/#process" },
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

// 4 broad services that read as full-spectrum coverage.
export const services: Service[] = [
  {
    title: "AI Development & Automation",
    description:
      "End-to-end AI capabilities — from quick automations that replace manual work, to production-grade copilots, agents, and intelligent platforms tailored to your domain.",
    icon: "Sparkles",
    bullets: [
      "LLM apps & multi-agent systems",
      "RAG & knowledge bases",
      "Voice, vision & document AI",
      "Workflow automation"
    ],
    span: "2",
    accent: "violet"
  },
  {
    title: "Web & Product Engineering",
    description:
      "Marketing sites, SaaS platforms, internal tools, mobile, and complex web apps — engineered for speed, scale, and conversions. We take ideas from blank canvas to production.",
    icon: "Rocket",
    bullets: ["Next.js & React", "Full-stack APIs", "MVP in weeks", "Design systems"],
    accent: "cyan"
  },
  {
    title: "Cloud, DevOps & Platform",
    description:
      "Pragmatic cloud architecture, CI/CD, observability, and the long-term care of the systems you depend on — including rescuing inherited products and scaling them properly.",
    icon: "Cloud",
    bullets: ["AWS, GCP, Vercel", "Infra as code", "Legacy rescue", "On-call support"],
    accent: "emerald"
  },
  {
    title: "Design, Strategy & Consulting",
    description:
      "Brand, UX, product strategy, and technical audits. We think with you before we build for you — and the result is software that feels inevitable to your users.",
    icon: "Wand2",
    bullets: ["Brand & visual", "Product UX", "Technical audits", "Roadmapping"],
    accent: "pink"
  }
];

export type Project = {
  slug: string;
  title: string;
  category: string;
  blurb: string;
  tags: string[];
  metric?: { label: string; value: string };
};

// AI-focused project showcase.
export const projects: Project[] = [
  {
    slug: "sentinel",
    title: "Sentinel — Customer Support Copilot",
    category: "AI · SaaS",
    blurb:
      "A multi-channel AI agent that resolves common support tickets without human escalation, hands off cleanly when it can't, and learns from every conversation.",
    tags: ["LLM agent", "RAG", "LangGraph", "Stripe"],
    metric: { label: "Tickets auto-resolved", value: "73%" }
  },
  {
    slug: "forecast",
    title: "Forecast — Inventory Intelligence",
    category: "AI · Retail",
    blurb:
      "An ML-driven SKU forecasting engine that fuses sales velocity, seasonality, and supplier signals to cut overstock and out-of-stock events for mid-market retailers.",
    tags: ["Time-series", "Python", "FastAPI", "Postgres"],
    metric: { label: "Overstock reduction", value: "38%" }
  },
  {
    slug: "voicewave",
    title: "Voicewave — AI Voice Agent",
    category: "AI · Voice",
    blurb:
      "A real-time voice agent that answers inbound calls, books appointments, qualifies leads, and routes complex cases to humans — 24/7 phone presence for SMBs.",
    tags: ["Realtime API", "Twilio", "TypeScript"],
    metric: { label: "Avg. response time", value: "1.4s" }
  },
  {
    slug: "lexicon",
    title: "Lexicon — Document Intelligence",
    category: "AI · Document",
    blurb:
      "Extracts structured data from contracts, invoices, and PDFs with confidence scoring and human-in-the-loop review. From 90 seconds to 9 seconds per document.",
    tags: ["OCR", "GPT-4o", "Vision", "Workflow"],
    metric: { label: "Time saved", value: "10×" }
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
  "LangGraph",
  "AWS",
  "Vercel",
  "Docker",
  "Tailwind CSS",
  "Framer Motion",
  "Stripe",
  "Supabase"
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
      "Their AI copilot quietly resolves the work our team used to dread on Monday mornings. We gained back two FTEs in capacity without hiring.",
    name: "VP of Operations",
    role: "B2B SaaS · 120 employees"
  },
  {
    quote:
      "Thrubyte shipped our document intelligence pipeline in five weeks. What used to take a paralegal an hour now runs in under a minute, with auditability.",
    name: "Head of Operations",
    role: "Professional services firm"
  },
  {
    quote:
      "They didn't just build the model — they built the whole product around it. Onboarding, dashboards, billing. We launched into revenue, not into a demo.",
    name: "Founder & CEO",
    role: "AI-native startup"
  }
];

export const stats = [
  { label: "Products shipped", value: "40+" },
  { label: "Team experience", value: "8 yrs" },
  { label: "Avg. ship cadence", value: "weekly" },
  { label: "Client retention", value: "94%" }
];

// ---------------------------------------------------------------------------
// Blog
// ---------------------------------------------------------------------------

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  author: string;
  cover: { gradient: string; emoji: string };
  body: { heading?: string; text: string }[];
};

export const blogs: BlogPost[] = [
  {
    slug: "ai-saves-business-time",
    title: "How AI Quietly Cuts Operational Hours in Half",
    excerpt:
      "The biggest wins from AI aren't moonshots — they're the boring, repetitive tasks your team has been doing manually for years. Here's where to look first.",
    date: "May 2026",
    readTime: "6 min read",
    category: "Automation",
    author: "Thrubyte Studio",
    cover: { gradient: "from-brand-500 to-accent-500", emoji: "⏱️" },
    body: [
      {
        text: "Every business has a list of tasks that no one is proud of. Triaging support tickets. Re-typing data from a PDF into a spreadsheet. Drafting the same kind of email forty times a week. These tasks aren't strategic — they're the cost of doing business — and they quietly burn through hundreds of hours a month."
      },
      {
        heading: "The 80% that AI can absorb today",
        text: "You don't need a moonshot to see real ROI from AI. The first 80% of value usually comes from absorbing this kind of work: classifying inbound messages, extracting structured data from unstructured documents, drafting first replies, and routing edge cases to humans. None of it is glamorous, and all of it compounds."
      },
      {
        heading: "Where to look first",
        text: "Audit your team's calendar for a week. Wherever someone is doing the same shape of work more than five times a day, there's an AI workflow waiting. Common candidates: customer support, accounts payable, lead qualification, internal IT, HR onboarding, and content moderation."
      },
      {
        heading: "The honest math",
        text: "A well-designed AI workflow typically handles 60–85% of cases end-to-end. The remaining 15–40% is routed to a human — who now spends their time on the hard cases instead of grinding through the easy ones. That alone, repeated across a single department, often pays for the build inside one quarter."
      },
      {
        heading: "Start with one workflow",
        text: "We always recommend starting with one workflow, not ten. Pick the highest-volume, lowest-stakes task you have. Measure the baseline. Ship a narrow agent. Measure again. The pattern that works there is the pattern you'll replicate everywhere else."
      }
    ]
  },
  {
    slug: "quiet-roi-ai-tasks",
    title: "The Quiet ROI: 5 Tasks AI Should Already Be Handling for You",
    excerpt:
      "If your team is still doing any of these by hand, you're leaving real money on the table. A field guide to the unsexy wins.",
    date: "May 2026",
    readTime: "5 min read",
    category: "Strategy",
    author: "Thrubyte Studio",
    cover: { gradient: "from-accent-500 to-pink-500", emoji: "📈" },
    body: [
      {
        text: "When founders ask 'where should we put AI?' they usually picture a product feature. A chatbot on the homepage. A 'powered by AI' badge. But the highest ROI rarely lives in the product — it lives in the operations behind the product. Here are five tasks that should already be running on autopilot."
      },
      {
        heading: "1. Inbox triage and first replies",
        text: "A model that reads inbound email, classifies intent, drafts a reply, and posts it as a draft for human review. Doesn't have to be perfect — it just has to remove the cold start. Most teams see a 40–60% reduction in time-to-first-response within the first month."
      },
      {
        heading: "2. Document data extraction",
        text: "Contracts, invoices, intake forms, ID scans — anything that arrives as a PDF and ends up as a row in your database. Modern vision models extract structured fields with confidence scores, route low-confidence cases for human review, and turn a 90-second manual task into a 9-second automated one."
      },
      {
        heading: "3. Meeting notes and follow-ups",
        text: "Transcribe, summarise, extract action items, and post them into Slack or your task tracker. The compounding win isn't the summary — it's that nothing falls through the cracks between meetings."
      },
      {
        heading: "4. Customer support tier 1",
        text: "An AI agent that handles password resets, refund status checks, account questions, and FAQ-shaped tickets — escalating cleanly when it can't. Done well, it resolves 60–75% of inbound volume without ever touching a human queue."
      },
      {
        heading: "5. Internal knowledge search",
        text: "A RAG-powered assistant that knows your wiki, your past Slack threads, your runbooks, your contracts. Onboarding for new hires drops from weeks to days because answers stop hiding in someone's head."
      },
      {
        text: "None of these are flashy. All of them save real hours every week. That's the quiet ROI nobody puts on a slide — and it's exactly where we'd start."
      }
    ]
  },
  {
    slug: "first-ai-agent",
    title: "From Inbox to Intelligence: Building Your First AI Agent",
    excerpt:
      "What an 'AI agent' actually is, what it isn't, and the pragmatic path from your first prototype to a system you'd trust in production.",
    date: "April 2026",
    readTime: "8 min read",
    category: "Engineering",
    author: "Thrubyte Studio",
    cover: { gradient: "from-cyan-500 to-emerald-500", emoji: "🤖" },
    body: [
      {
        text: "The word 'agent' has been doing a lot of work in 2026. Some teams use it for a single LLM call. Others mean a fully autonomous system that books flights and negotiates contracts. The truth — and the useful version — sits in between."
      },
      {
        heading: "What an agent actually is",
        text: "A useful working definition: an agent is an LLM that has access to tools, runs in a loop, and has goal-shaped instructions. It can read, decide, act, and observe the result of its action — and repeat. That's it. Everything else is plumbing."
      },
      {
        heading: "The minimum viable agent",
        text: "Pick one task. Give the model two or three tools it actually needs (a search, a write, an API call). Cap the loop at five steps. Log every decision. You now have an agent — and 80% of what people call 'agent frameworks' is doing exactly this with extra packaging."
      },
      {
        heading: "Where teams go wrong",
        text: "Two failure modes dominate. First, too many tools — a model with thirty tools to choose from picks the wrong one constantly. Second, no critic — the agent gets things wrong and nothing catches it. Both fixes are boring: shrink the tool surface, and add a deterministic pre-output check that audits the proposed answer."
      },
      {
        heading: "The accuracy ceiling",
        text: "Raw LLMs hallucinate. The only way to get production-grade accuracy is to constrain the model with grounded data, force it to cite tool results, and run a critic before any final answer ships. We've built systems that achieved zero fabrications across hundreds of factual claims using nothing more than a deterministic Python audit step."
      },
      {
        heading: "What 'production' really means",
        text: "Production means: cost per request is bounded, latency is bounded, errors are observable, prompts are versioned, and you have a way to evaluate quality over time. None of that is fancy. All of it is the difference between a demo and a system."
      },
      {
        text: "If you're starting now, you have an advantage: the patterns are settled. Pick one workflow, build the narrow agent, instrument the daylights out of it, and ship. The hard part isn't the AI. It's the discipline around it."
      }
    ]
  },
  {
    slug: "why-ai-pilots-fail",
    title: "Why Most AI Pilots Fail (And How to Make Yours Stick)",
    excerpt:
      "The pilot worked. The launch didn't. Here's the pattern we keep seeing — and the four things that separate AI projects that ship from the ones that don't.",
    date: "April 2026",
    readTime: "7 min read",
    category: "Strategy",
    author: "Thrubyte Studio",
    cover: { gradient: "from-amber-500 to-pink-500", emoji: "🎯" },
    body: [
      {
        text: "Gartner has been quoting it for two years: most enterprise AI pilots never reach production. The number people throw around is 80%. The reasons are weirdly consistent, and once you've seen them a few times, they're easy to predict."
      },
      {
        heading: "Failure mode 1: solving the wrong problem",
        text: "A team picks the most technically interesting use case instead of the most economically valuable one. The pilot demos beautifully and saves nobody any time. The lesson is to start with a workflow that has a clear owner, a measurable baseline, and real frustration attached to it."
      },
      {
        heading: "Failure mode 2: no humans in the loop",
        text: "AI gets it wrong. Always. The question is whether your design assumes that. Systems that ship are designed around 'AI proposes, human disposes' — at least until the model has earned trust on real production data. Systems that fail try to go fully autonomous on day one and quietly poison the database."
      },
      {
        heading: "Failure mode 3: no evaluation harness",
        text: "If you don't have a way to measure whether the model got better after this morning's prompt change, you're flying blind. The best AI teams we know have a small eval suite — twenty to fifty representative cases — that runs on every change. It's the cheapest insurance you'll ever buy."
      },
      {
        heading: "Failure mode 4: ownership ambiguity",
        text: "A pilot dies the moment the executive sponsor changes jobs. AI workflows that stick are owned by the operational team that benefits — not by an innovation lab. The team has to want it, run it, and demand more from it."
      },
      {
        heading: "What works instead",
        text: "Narrow scope. Real users from day one. Weekly demos with metrics, not screenshots. A roadmap that goes from 'AI suggests' to 'AI does' over the course of months, not days. And — this is the boring part — operational ownership before the kickoff meeting ends."
      },
      {
        text: "AI projects fail for the same reasons software projects have always failed: vague goals, no measurement, no owner. The model isn't usually the problem."
      }
    ]
  }
];
