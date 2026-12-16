export interface SkillLayer {
  label: string;
  items: string[];
}

/** Top to bottom, matching the six layers of the 3D stack. */
export const skillLayers: SkillLayer[] = [
  {
    label: "Frontend",
    items: ["React.js", "Next.js", "React Native", "Redux", "Tailwind CSS", "HTML5", "CSS3", "JavaScript (ES6+)", "TypeScript"],
  },
  {
    label: "Backend",
    items: ["Node.js", "Express.js", "PHP", "Laravel", "REST APIs", "GraphQL", "Authentication & RBAC", "API Integrations"],
  },
  {
    label: "Databases",
    items: ["MongoDB", "MySQL", "DynamoDB", "Database Design", "Aggregation Pipelines"],
  },
  {
    label: "AWS & Cloud",
    items: ["EC2", "S3", "CloudFront", "CloudWatch", "Lambda", "Route 53", "ELB", "Target Groups", "Security Groups"],
  },
  {
    label: "DevOps",
    items: ["Docker", "CI/CD", "GitHub Actions", "Nginx", "SSL", "DNS Management", "Workflow Automation"],
  },
  {
    label: "Hosting & Tools",
    items: ["Git", "GitHub", "Postman", "VS Code", "Jira", "cPanel", "FTP", "Shared Hosting", "Domain Management"],
  },
];
