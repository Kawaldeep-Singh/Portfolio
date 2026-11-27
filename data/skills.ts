export type TechCategoryKey =
  | "frontend"
  | "backend"
  | "databases"
  | "aws"
  | "devops"
  | "tools";

export type AccentToken = "crimson" | "emerald" | "amber" | "navy" | "white";

export interface TechTab {
  key: TechCategoryKey;
  label: string;
}

export interface TechSkillItem {
  name: string;
  iconName: string;
  level: number;
  accent: AccentToken;
}

export const techTabs: TechTab[] = [
  { key: "frontend", label: "Frontend" },
  { key: "backend", label: "Backend" },
  { key: "databases", label: "Databases" },
  { key: "aws", label: "AWS & Cloud" },
  { key: "devops", label: "DevOps" },
  { key: "tools", label: "Tools" },
];

export const techStackData: Record<TechCategoryKey, TechSkillItem[]> = {
  frontend: [
    { name: "React.js", iconName: "SiReact", level: 95, accent: "crimson" },
    { name: "Next.js", iconName: "SiNextdotjs", level: 94, accent: "white" },
    { name: "React Native", iconName: "TbBrandReactNative", level: 86, accent: "emerald" },
    { name: "Redux", iconName: "SiRedux", level: 88, accent: "amber" },
    { name: "Tailwind CSS", iconName: "SiTailwindcss", level: 96, accent: "emerald" },
    { name: "HTML5", iconName: "SiHtml5", level: 97, accent: "crimson" },
    { name: "CSS3", iconName: "FaCss3Alt", level: 95, accent: "navy" },
    { name: "JavaScript (ES6+)", iconName: "SiJavascript", level: 95, accent: "amber" },
    { name: "TypeScript", iconName: "SiTypescript", level: 90, accent: "white" },
  ],
  backend: [
    { name: "Node.js", iconName: "SiNodedotjs", level: 94, accent: "emerald" },
    { name: "Express.js", iconName: "SiExpress", level: 93, accent: "white" },
    { name: "PHP", iconName: "SiPhp", level: 84, accent: "amber" },
    { name: "Laravel", iconName: "SiLaravel", level: 85, accent: "crimson" },
    { name: "REST APIs", iconName: "TbApi", level: 96, accent: "emerald" },
    { name: "GraphQL", iconName: "SiGraphql", level: 82, accent: "crimson" },
    { name: "RBAC Auth", iconName: "MdSecurity", level: 92, accent: "amber" },
  ],
  databases: [
    { name: "MongoDB", iconName: "SiMongodb", level: 94, accent: "emerald" },
    { name: "MySQL", iconName: "SiMysql", level: 88, accent: "amber" },
    { name: "DynamoDB", iconName: "FaDatabase", level: 80, accent: "crimson" },
    { name: "Aggregation Pipelines", iconName: "MdDataObject", level: 91, accent: "white" },
  ],
  aws: [
    { name: "EC2", iconName: "FaAws", level: 90, accent: "amber" },
    { name: "S3", iconName: "MdCloudQueue", level: 92, accent: "emerald" },
    { name: "CloudFront", iconName: "MdPublic", level: 87, accent: "crimson" },
    { name: "CloudWatch", iconName: "MdAnalytics", level: 85, accent: "amber" },
    { name: "Lambda", iconName: "TbAutomation", level: 84, accent: "crimson" },
    { name: "Route 53", iconName: "TbRoute", level: 88, accent: "emerald" },
    { name: "ELB", iconName: "TbServer", level: 85, accent: "white" },
    { name: "Target Groups", iconName: "MdHub", level: 84, accent: "emerald" },
    { name: "Security Groups", iconName: "MdShield", level: 89, accent: "crimson" },
  ],
  devops: [
    { name: "Docker", iconName: "SiDocker", level: 88, accent: "white" },
    { name: "CI/CD", iconName: "TbAutomation", level: 90, accent: "emerald" },
    { name: "GitHub Actions", iconName: "SiGithubactions", level: 90, accent: "amber" },
    { name: "Nginx", iconName: "SiNginx", level: 89, accent: "emerald" },
    { name: "SSL", iconName: "MdLock", level: 92, accent: "amber" },
    { name: "DNS", iconName: "MdDns", level: 90, accent: "crimson" },
    { name: "Production Deployment", iconName: "MdRocketLaunch", level: 94, accent: "crimson" },
  ],
  tools: [
    { name: "Git", iconName: "SiGit", level: 95, accent: "crimson" },
    { name: "GitHub", iconName: "SiGithub", level: 95, accent: "white" },
    { name: "Postman", iconName: "SiPostman", level: 93, accent: "crimson" },
    { name: "VS Code", iconName: "VscVscode", level: 96, accent: "emerald" },
    { name: "Jira", iconName: "SiJira", level: 87, accent: "amber" },
    { name: "cPanel", iconName: "SiCpanel", level: 90, accent: "crimson" },
    { name: "FTP", iconName: "MdFolderShared", level: 90, accent: "emerald" },
  ],
};
