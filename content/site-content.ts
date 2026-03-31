export type NavItem = {
  label: string;
  href: string;
};

export type Capability = {
  title: string;
  description: string;
  detail: string;
};

export type SocialLink = {
  label: string;
  href: string;
};

export type ProblemPoint = {
  title: string;
  description: string;
};

export type ValueStripItem = {
  label: string;
  title: string;
  description: string;
};

export type Project = {
  id: string;
  name: string;
  audience: string;
  order?: number;
  headline: string;
  problem: string;
  build: string;
  result: string;
  highlight: string;
  tags: string[];
  imagePath: string;
  imageAlt: string;
  liveLabel: string;
  liveHref?: string;
  githubHref?: string;
};

export type Differentiator = {
  title: string;
  description: string;
};

export type TrustMetric = {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  detail: string;
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  avatarPath: string;
};

export type SiteContent = {
  displayName: string;
  brandMark: string;
  role: string;
  navigation: NavItem[];
  audiences: string[];
  hero: {
    eyebrow: string;
    heading: string[];
    supportingText: string;
    microcopy: string;
    primaryCtaLabel: string;
    primaryCtaHref: string;
    secondaryCtaLabel: string;
    secondaryCtaHref: string;
    trustSignals: string[];
    metrics: {
      value: number;
      suffix?: string;
      prefix?: string;
      label: string;
    }[];
    visualPath: string;
    visualAlt: string;
    visualLabel: string;
    visualTitle: string;
    visualCaption: string;
  };
  valueStrip: ValueStripItem[];
  capabilities: Capability[];
  problems: {
    eyebrow: string;
    title: string;
    description: string;
    items: ProblemPoint[];
  };
  projects: {
    ordering?: "manual" | "default";
    eyebrow: string;
    title: string;
    description: string;
    items: Project[];
  };
  whyWork: {
    eyebrow: string;
    title: string;
    description: string;
    points: Differentiator[];
  };
  trust: {
    eyebrow: string;
    title: string;
    description: string;
    microcopy: string;
    metrics: TrustMetric[];
    testimonials: Testimonial[];
  };
  contact: {
    email: string;
    whatsappNumber: string;
    whatsappHref: string;
    responseWindow: string;
    qualification: string;
    socialLinks: SocialLink[];
    form: {
      title: string;
      description: string;
      budgetRanges: string[];
      whatsappCtaLabel: string;
      emailCtaLabel: string;
    };
  };
};

export const siteContent: SiteContent = {
  displayName: "Asharib Shahid",
  brandMark: "AS",
  role: "Web & AI Systems Engineer",
  navigation: [
    { label: "Build", href: "#capabilities" },
    { label: "Problems", href: "#problems" },
    { label: "Systems", href: "#projects" },
    { label: "Trust", href: "#trust" },
    { label: "Contact", href: "#contact" },
  ],
  audiences: [
    "Founders",
    "Startup owners",
    "SaaS businesses",
    "Agencies",
    "Premium global clients",
  ],
  hero: {
    eyebrow: "Automation built for serious founders",
    heading: ["AI Systems That Remove Bottlenecks.", "Built for Serious Founders."],
    supportingText: "Systems that automate operations and clear bottlenecks fast.",
    microcopy: "Built for founders who need tighter ops, faster response, less drag.",
    primaryCtaLabel: "Start on WhatsApp",
    primaryCtaHref: "https://wa.me/923390068033",
    secondaryCtaLabel: "Email directly",
    secondaryCtaHref: "mailto:asharibshahid2@gmail.com",
    trustSignals: [
      "10+ restaurants live",
      "90%+ calling style accuracy",
      "100K+ content views",
    ],
    metrics: [
      {
        value: 10,
        suffix: "+",
        label: "restaurants using Tastiq AI",
      },
      {
        value: 90,
        suffix: "%+",
        label: "calling style accuracy",
      },
      {
        value: 100,
        suffix: "K+",
        label: "views across managed channels",
      },
    ],
    visualPath: "/portfolio/hero.png",
    visualAlt: "Asharib Shahid luxury AI systems hero visual",
    visualLabel: "Founder-facing AI systems",
    visualTitle: ".",
    visualCaption:
      "One strong system can remove the friction that slows the whole business down.",
  },
  valueStrip: [
    {
      label: "AI systems",
      title: "Built around operational leverage",
      description: "Designed to reduce lag, tighten execution, and increase output quality.",
    },
    {
      label: "Automation systems",
      title: "Structured to remove manual drag",
      description: "Less repetitive work. Less inconsistency. Stronger flow across the business.",
    },
    {
      label: "Product infrastructure",
      title: "Made for serious scale",
      description: "Clean interfaces, internal tooling, and stable foundations around the AI layer.",
    },
  ],
  capabilities: [
    {
      title: "AI systems",
      description: "Operational AI that handles support, ops, and customer flow with speed.",
      detail: "Responds fast, thinks clean, built for real workloads.",
    },
    {
      title: "Automation systems",
      description: "Automation that removes repetitive steps and fixes broken handoffs.",
      detail: "Stops manual drift and keeps flow consistent.",
    },
    {
      title: "Agentic workflows",
      description: "Multi-step agentic flows that move work forward with control.",
      detail: "For when one prompt isn’t enough to finish the job.",
    },
    {
      title: "Web + AI product infrastructure",
      description: "Interfaces and foundations that make AI products usable and scalable.",
      detail: "Credible surfaces, disciplined architecture, production-ready.",
    },
  ],
  problems: {
    eyebrow: "Problems I solve",
    title: "Weak systems make growth heavy. Strong systems make it clean.",
    description: "",
    items: [
      {
        title: "Operational bottlenecks",
        description: "Critical work gets stuck between people, tools, and unclear process.",
      },
      {
        title: "Slow manual processes",
        description: "The business still depends on repetition where a system should already exist.",
      },
      {
        title: "Missed opportunities",
        description: "Orders, leads, and follow-ups lose momentum when response speed is weak.",
      },
      {
        title: "Inconsistent workflows",
        description: "Execution quality changes because the system underneath it is not stable.",
      },
      {
        title: "Poor scaling systems",
        description: "Growth exposes weak foundations instead of creating leverage.",
      },
      {
        title: "Disconnected tools",
        description: "The stack exists, but nothing flows together in a clean operational way.",
      },
    ],
  },
  projects: {
    ordering: "manual",
    eyebrow: "Selected systems / projects",
    title: "Real systems. Real operating pressure. Real outcomes.",
    description: "Built to remove a specific bottleneck and hold up under real usage.",
    items: [
      {
        id: "tastiq-ai-whatsapp-bot",
        name: "Tastiq AI WhatsApp Bot",
        audience: "For restaurants",
        order: 1,
        headline: "AI receptionist that takes orders and support instantly.",
        problem: "Late handling, manual entry, no 24/7 coverage.",
        build: "AI WhatsApp agent + dashboard notifications.",
        result: "10+ restaurants live with faster handling and scale.",
        highlight: "10+ restaurants using it",
        tags: ["WhatsApp AI", "Restaurant ops", "Orders", "Support"],
        imagePath: "/portfolio/tastiq.png",
        imageAlt: "Tastiq AI WhatsApp Bot featured visual",
        liveLabel: "Check Live",
        liveHref: "https://tastiqai.vercel.app/",
        githubHref: "https://github.com/asharibshahid?tab=repositories",
      },
      {
        id: "ai-cold-calling-agent",
        name: "AI Cold Calling Agent",
        audience: "For software houses and outbound operators",
        order: 2,
        headline: "AI outbound calling built for consistent, human-like conversations.",
        problem: "Human calling is inconsistent, costly, and conversion weakens.",
        build: "Scheduling + prompt-controlled AI caller with natural delivery.",
        result: "Human-like quality with 90%+ style accuracy at scale.",
        highlight: "90%+ style accuracy",
        tags: ["Outbound AI", "Cold calling", "Scheduling", "Prompt control"],
        imagePath: "/portfolio/coldcall.png",
        imageAlt: "AI Cold Calling Agent featured visual",
        liveLabel: "View System",
        liveHref:
          "https://www.linkedin.com/feed/update/urn:li:groupPost:14441347-7352109261071486980?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAEuvhZ4BQcxul22iK__NsDK9PZ0ksh_ddUI",
        githubHref: "https://github.com/asharibshahid/Cold_Calling_Ai_Agent_Docs",
      },
      {
        id: "content-manager-ai-agent",
        name: "Content Manager AI Agent",
        audience: "Built for my own content operations",
        order: 3,
        headline: "Agentic content system that removes multi-channel chaos.",
        problem: "Inconsistent channels, messy planning, too much manual effort.",
        build: "Agentic AI that plans, organizes, and manages content workflows.",
        result: "4 channels scaled to 100K+ views with less overhead.",
        highlight: "4 channels scaled to 100K+ views",
        tags: ["Agentic workflow", "Content ops", "Planning", "Channel management"],
        imagePath: "/portfolio/content.png",
        imageAlt: "Content Manager AI Agent featured visual",
        liveLabel: "View Workflow",
        liveHref:
          "https://www.linkedin.com/posts/asharibshahid-_aiautomation-artificialintelligence-contentstrategy-activity-7436430193113812992-oATd?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAEuvhZ4BQcxul22iK__NsDK9PZ0ksh_ddUI",
        githubHref: "https://github.com/asharibshahid/Auto_Content_Uploader",
      },
    ],
  },
  whyWork: {
    eyebrow: "Why founders work with me",
    title: "Builder. Systems thinker. Serious execution partner.",
    description: "Clear bottlenecks, ship the right system, deliver commercial results.",
    points: [
      {
        title: "I build what matters",
        description: "You get real systems, not abstract advice and vague recommendations.",
      },
      {
        title: "I think in bottlenecks",
        description: "The job is to remove friction from how the business actually runs.",
      },
      {
        title: "I engineer AI products seriously",
        description: "The work is built for control, use, adoption, and scale.",
      },
      {
        title: "I work like a partner",
        description: "Clear communication, strong priorities, and delivery that respects founder time.",
      },
    ],
  },
  trust: {
    eyebrow: "Proof / trust",
    title: "Results that already point in the right direction.",
    description:
      "The strongest proof is simple: systems in use, measurable traction, and outcomes tied to real operating improvement.",
    microcopy: "Restaurants. Outbound sales. Content operations.",
    metrics: [
      {
        value: 10,
        suffix: "+",
        label: "restaurants using Tastiq AI",
        detail: "Live usage in a real hospitality workflow.",
      },
      {
        value: 90,
        suffix: "%+",
        label: "calling style accuracy",
        detail: "Human-like outbound quality with prompt control.",
      },
      {
        value: 100,
        suffix: "K+",
        label: "views generated",
        detail: "Across 4 channels managed by the content agent.",
      },
    ],
    testimonials: [
      {
        quote: "The system felt like a real reception layer, not just another chatbot.",
        name: "Restaurant Operator",
        role: "Tastiq AI user",
        avatarPath: "/portfolio/avatar1.png",
      },
      {
        quote: "The calling quality made outbound feel consistent, usable, and much easier to scale.",
        name: "Outbound Team Lead",
        role: "AI Cold Calling user",
        avatarPath: "/portfolio/avatar2.png",
      },
      {
        quote: "The content workflow stopped feeling chaotic and started running like a real system.",
        name: "Founder / Creator",
        role: "Content Manager AI user",
        avatarPath: "/portfolio/avatar3.png",
      },
    ],
  },
  contact: {
    email: "asharibshahid2@gmail.com",
    whatsappNumber: "+92 339 0068033",
    whatsappHref: "https://wa.me/923390068033",
    responseWindow: "Serious inquiries only. I reply with intent, not templates.",
    qualification:
      "Best fit for founders and teams who want stronger systems, sharper execution, and AI built around real operating problems.",
    socialLinks: [
      { label: "WhatsApp", href: "https://wa.me/923390068033" },
      { label: "Email", href: "mailto:asharibshahid2@gmail.com" },
    ],
    form: {
      title: "Send the bottleneck",
      description: "Share the problem, company, and budget range. Only the essentials.",
      budgetRanges: ["$500 - $1.5K", "$1.5K - $5K", "$5K - $10K", "$10K+"],
      whatsappCtaLabel: "Send on WhatsApp",
      emailCtaLabel: "Email this brief",
    },
  },
};
