export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  current?: boolean;
  summary: string;
  achievements: string[];
  tech: string[];
}

export const experiences: ExperienceItem[] = [
  {
    id: "bridgexcel",
    company: "Bridgexcel Innovations Pvt. Ltd.",
    role: "Full Stack Developer",
    period: "Aug 2026 - Present",
    location: "Gurgaon",
    current: true,
    summary:
      "Architecting scalable business websites, custom CRM platforms, and serverless automation workflows with cloud and cPanel infrastructure.",
    achievements: [
      "Engineered responsive business websites and internal CRM systems tailored to operational sales and client pipelines.",
      "Built Google Sheets automation workflows to sync leads, reporting metrics, and operational triggers in real time.",
      "Managed cPanel hosting/deployments alongside serverless and cloud workloads on AWS Lambda, EC2, and S3.",
    ],
    tech: ["React", "Next.js", "Node.js", "CRM", "Google Sheets API", "AWS Lambda", "EC2", "S3", "cPanel"],
  },
  {
    id: "propfuture",
    company: "PropFuture AI Technologies Pvt. Ltd.",
    role: "Full Stack Developer",
    period: "July 2024 - July 2026",
    location: "Gurgaon",
    summary:
      "Led end-to-end engineering, mobile expansion, cloud infrastructure, and developer mentorship for PropertyDekho247 and companion web platforms.",
    achievements: [
      "Led end-to-end development and deployment of PropertyDekho247 (MERN + Next.js) with an SEO-optimized frontend.",
      "Built and shipped the React Native mobile application for both Android and iOS.",
      "Designed secure REST APIs with Role-Based Access Control (RBAC) and high-throughput MongoDB aggregation pipelines.",
      "Provisioned and maintained AWS infrastructure (EC2, S3, CloudFront, CloudWatch, Route 53, ELB), Docker containers, GitHub Actions CI/CD, Nginx, DNS, and SSL.",
      "Delivered PHP/Laravel modules, third-party API & CRM integrations, and led code reviews while mentoring junior developers and interns.",
    ],
    tech: [
      "Next.js",
      "MERN Stack",
      "React Native",
      "RBAC",
      "MongoDB Pipelines",
      "AWS",
      "Docker",
      "GitHub Actions",
      "Nginx",
      "PHP / Laravel",
    ],
  },
  {
    id: "ri-websoft",
    company: "RI Websoft Pvt. Ltd.",
    role: "Full Stack Developer Intern",
    period: "Jan 2024 - Jun 2024",
    location: "India",
    summary:
      "Contributed to production MERN web applications, API integrations, quality assurance, and collaborative Git delivery workflows.",
    achievements: [
      "Developed frontend modules and backend endpoints for React.js + Node.js applications.",
      "Integrated third-party REST APIs, resolved UI/API bugs, and performed cross-browser functional testing.",
      "Collaborated cleanly within structured Git branching and pull-request workflows.",
    ],
    tech: ["React.js", "Node.js", "Express.js", "REST APIs", "Git"],
  },
];
