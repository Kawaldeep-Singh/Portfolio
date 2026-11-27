export const siteConfig = {
  name: "Kawaldeep Singh",
  shortName: "KS",
  role: "Full Stack Developer & Team Lead",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://kawaldeepsingh.dev",
  email: "kawaldeep8395@gmail.com",
  phone: "+91 9053608395",
  phoneHref: "tel:+919053608395",
  location: "Gurgaon, Haryana",
  cvPath: "/Kawaldeep_Singh_CV.pdf",
  profileImage: "/images/profile.jpg",
  socials: {
    linkedin: "https://www.linkedin.com/in/kawaldeepsingh8395",
    github: "https://github.com/Kawaldeep-Singh",
  },
  roles: [
    "Full Stack Developer",
    "Freelance Software Engineer",
    "MERN & Next.js Specialist",
    "Mobile App & CRM Builder",
    "Team Lead & DevOps",
  ],
  summary:
    "Full Stack Developer & Team Lead with 2+ years of experience building, deploying, and maintaining production-grade web applications using the MERN Stack, Next.js, PHP/Laravel, AWS, Docker, and CI/CD. Experienced in end-to-end development, cloud deployment, performance optimization, and leading development teams.",
  education: {
    degree: "B.Tech ECE (2020-2024)",
    institution: "Guru Jambheshwar University of Science & Technology, Hisar",
  },
  navLinks: [
    { label: "About", href: "#about", id: "about" },
    { label: "Skills", href: "#skills", id: "skills" },
    { label: "Experience", href: "#experience", id: "experience" },
    { label: "Projects", href: "#projects", id: "projects" },
    { label: "Services", href: "#services", id: "services" },
    { label: "Contact", href: "#contact", id: "contact" },
  ],
} as const;
