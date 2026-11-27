export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: "layers" | "globe" | "smartphone" | "cloud" | "workflow" | "users";
  highlights: string[];
}

export const services: ServiceItem[] = [
  {
    id: "fullstack-web",
    title: "Full Stack Web Development",
    description:
      "Production-grade applications built on MERN, Next.js, and Laravel with clean architectures, RBAC security, and optimized databases.",
    icon: "layers",
    highlights: ["MERN & Laravel", "RBAC & REST/GraphQL", "MongoDB Pipelines"],
  },
  {
    id: "nextjs-seo",
    title: "Next.js SEO Websites",
    description:
      "Blazing-fast SSR/ISR web platforms engineered for Core Web Vitals, technical SEO, structured schema, and high conversion.",
    icon: "globe",
    highlights: ["90+ Lighthouse", "Dynamic Metadata", "Edge Caching"],
  },
  {
    id: "react-native",
    title: "React Native Apps",
    description:
      "Cross-platform Android and iOS mobile apps sharing core business logic with smooth animations and native performance.",
    icon: "smartphone",
    highlights: ["iOS & Android", "API Sync", "Push & Auth Flows"],
  },
  {
    id: "aws-devops",
    title: "AWS Deployment & DevOps",
    description:
      "Resilient cloud infrastructure on AWS with Dockerized workloads, GitHub Actions CI/CD, Nginx reverse proxies, and SSL/DNS hardening.",
    icon: "cloud",
    highlights: ["EC2 / S3 / CloudFront", "Docker & CI/CD", "Nginx & Route 53"],
  },
  {
    id: "crm-automation",
    title: "CRM and Automation",
    description:
      "Custom CRM dashboards, lead-routing engines, and Google Sheets or third-party webhook automations that eliminate manual bottlenecks.",
    icon: "workflow",
    highlights: ["Custom CRM", "Sheets Automation", "Webhook Pipelines"],
  },
  {
    id: "team-leadership",
    title: "Team Leadership",
    description:
      "Technical architecture ownership, sprint planning, rigorous code reviews, and hands-on mentorship for junior engineers and interns.",
    icon: "users",
    highlights: ["Code Reviews", "System Design", "Mentoring Juniors"],
  },
];
