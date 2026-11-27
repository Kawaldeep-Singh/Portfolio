export interface SkillItem {
  name: string;
  level: number;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  accent: string;
  skills: SkillItem[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend",
    subtitle: "High-FPS UI, SSR & Mobile",
    accent: "from-violet-500 to-cyan-400",
    skills: [
      { name: "React.js", level: 95 },
      { name: "Next.js", level: 94 },
      { name: "React Native", level: 86 },
      { name: "Redux", level: 88 },
      { name: "Tailwind CSS", level: 96 },
      { name: "HTML5", level: 97 },
      { name: "CSS3", level: 95 },
      { name: "JavaScript (ES6+)", level: 95 },
      { name: "TypeScript", level: 90 },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    subtitle: "Scalable APIs & Security",
    accent: "from-cyan-400 to-violet-500",
    skills: [
      { name: "Node.js", level: 94 },
      { name: "Express.js", level: 93 },
      { name: "PHP", level: 84 },
      { name: "Laravel", level: 85 },
      { name: "REST APIs", level: 96 },
      { name: "GraphQL", level: 82 },
      { name: "RBAC Auth", level: 92 },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    subtitle: "Modeling & Query Optimization",
    accent: "from-violet-500 to-fuchsia-400",
    skills: [
      { name: "MongoDB", level: 94 },
      { name: "MySQL", level: 88 },
      { name: "DynamoDB", level: 80 },
      { name: "Aggregation Pipelines", level: 91 },
    ],
  },
  {
    id: "aws",
    title: "AWS & Cloud",
    subtitle: "Production Cloud Architecture",
    accent: "from-amber-400 to-cyan-400",
    skills: [
      { name: "EC2", level: 90 },
      { name: "S3", level: 92 },
      { name: "CloudFront", level: 87 },
      { name: "CloudWatch", level: 85 },
      { name: "Lambda", level: 84 },
      { name: "Route 53", level: 88 },
      { name: "ELB", level: 85 },
      { name: "Target Groups", level: 84 },
      { name: "Security Groups", level: 89 },
    ],
  },
  {
    id: "devops",
    title: "DevOps",
    subtitle: "Containers, CI/CD & Edge Routing",
    accent: "from-cyan-400 to-emerald-400",
    skills: [
      { name: "Docker", level: 88 },
      { name: "CI/CD", level: 90 },
      { name: "GitHub Actions", level: 90 },
      { name: "Nginx", level: 89 },
      { name: "SSL", level: 92 },
      { name: "DNS", level: 90 },
      { name: "Production Deployment", level: 94 },
    ],
  },
  {
    id: "tools",
    title: "Tools",
    subtitle: "Workflow, QA & Server Ops",
    accent: "from-indigo-400 to-cyan-400",
    skills: [
      { name: "Git", level: 95 },
      { name: "GitHub", level: 95 },
      { name: "Postman", level: 93 },
      { name: "VS Code", level: 96 },
      { name: "Jira", level: 87 },
      { name: "cPanel", level: 90 },
      { name: "FTP", level: 90 },
    ],
  },
];

export const marqueeSkills: string[] = [
  "React.js",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Express.js",
  "MongoDB",
  "Tailwind CSS",
  "React Native",
  "PHP / Laravel",
  "MySQL",
  "DynamoDB",
  "AWS EC2",
  "AWS S3",
  "CloudFront",
  "AWS Lambda",
  "Route 53",
  "Docker",
  "GitHub Actions",
  "Nginx",
  "GraphQL",
  "Redux",
  "REST APIs",
];

export const sphereSkills: string[] = [
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "MongoDB",
  "AWS",
  "Docker",
  "Express",
  "Laravel",
  "Tailwind",
  "React Native",
  "GraphQL",
  "Nginx",
  "CI/CD",
  "MySQL",
  "Lambda",
  "S3",
  "EC2",
  "Redux",
  "GitHub Actions",
];
