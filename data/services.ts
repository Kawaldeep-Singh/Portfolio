export interface ServiceItem {
  id: string;
  title: string;
  category: string;
  description: string;
  icon: "globe" | "smartphone" | "layout" | "zap" | "message" | "cloud";
  highlights: string[];
  deliverables: string[];
}

export const services: ServiceItem[] = [
  {
    id: "websites-web-apps",
    title: "Custom Websites & Web Platforms",
    category: "Full Stack & Next.js",
    description:
      "High-speed, SEO-optimized business websites, SaaS portals, and e-commerce platforms engineered on Next.js, MERN Stack, and Laravel.",
    icon: "globe",
    highlights: ["Next.js SSR/ISR", "MERN Stack", "SEO Architecture", "Laravel APIs"],
    deliverables: ["100% Responsive UI", "Sub-second Page Speeds", "Dynamic CMS & Admin"],
  },
  {
    id: "mobile-apps",
    title: "Cross-Platform Mobile Apps",
    category: "React Native (iOS & Android)",
    description:
      "Native-feeling Android and iOS mobile applications built with React Native, offline caching, push notifications, and seamless API sync.",
    icon: "smartphone",
    highlights: ["React Native", "Android & iOS", "App Store & Play Store", "Push Alerts"],
    deliverables: ["Single Codebase Delivery", "Native Smooth Animations", "Offline-Ready Cache"],
  },
  {
    id: "custom-crm",
    title: "Custom CRM & Admin Dashboards",
    category: "Business Software",
    description:
      "Tailor-made CRM platforms, lead distribution systems, client management dashboards, and Role-Based Access Control (RBAC) portals.",
    icon: "layout",
    highlights: ["Custom Sales CRM", "Lead Routing", "Role-Based Access (RBAC)", "MongoDB Aggregations"],
    deliverables: ["Zero Monthly SaaS Fees", "Tailored to Your Workflow", "Export & Reporting Tools"],
  },
  {
    id: "business-automation",
    title: "Smart Business Automation",
    category: "Workflow & Cloud",
    description:
      "End-to-end automation pipelines connecting Google Sheets, webhooks, payment triggers, and operational metrics without manual data entry.",
    icon: "zap",
    highlights: ["Google Sheets API", "Automated Reporting", "Webhooks & REST", "AWS Serverless"],
    deliverables: ["Eliminate Manual Errors", "Instant Data Synchronization", "24/7 Automated Triggers"],
  },
  {
    id: "whatsapp-integration",
    title: "WhatsApp API & Chatbot Integration",
    category: "API & Messaging",
    description:
      "Instant WhatsApp notifications for new inquiries, automated client follow-ups, interactive order alerts, and custom chatbot workflows.",
    icon: "message",
    highlights: ["WhatsApp Cloud API", "Instant Lead Notifications", "Automated Follow-ups", "Two-way Chat Flows"],
    deliverables: ["Instant Lead Response", "Automated OTP/Status Alerts", "Higher Conversion Rates"],
  },
  {
    id: "cloud-devops",
    title: "Cloud Deployment & Server Management",
    category: "AWS & cPanel Hosting",
    description:
      "Reliable hosting setup and cloud infrastructure management across AWS (EC2, S3, CloudFront), Docker containers, cPanel, and domain/SSL security.",
    icon: "cloud",
    highlights: ["AWS EC2 & S3", "Docker & CI/CD", "cPanel Deployment", "Nginx, SSL & DNS"],
    deliverables: ["99.9% Uptime Architecture", "Automated Git Deployments", "DDoS & SSL Hardening"],
  },
];

export const freelancePerks = [
  {
    title: "Direct Developer Access",
    desc: "Work directly with the engineer building your product — no agency middlemen or communication delays.",
  },
  {
    title: "Agile & Fast Turnaround",
    desc: "Rapid prototyping and structured sprint milestones with regular live preview links.",
  },
  {
    title: "100% Code Ownership",
    desc: "Complete repository access, clean documentation, and zero vendor lock-in.",
  },
  {
    title: "Post-Launch Support",
    desc: "Dedicated bug-fix warranty and ongoing maintenance support after production release.",
  },
];
