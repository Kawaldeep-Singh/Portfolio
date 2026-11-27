export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
  techStack: string[];
  liveUrl: string;
  githubUrl?: string;
  isLive: boolean;
  category: string;
  highlights: string[];
}

/**
 * Typed project catalog for Variant 2.
 * Replace placeholder screenshots in /public/projects/ and update `liveUrl` / `githubUrl` as needed.
 */
export const projects: ProjectItem[] = [
  {
    id: "propertydekho247",
    title: "PropertyDekho247",
    tagline: "Large-Scale Real Estate Platform",
    description:
      "End-to-end real estate marketplace engineered for high-volume property discovery, verified owner listings, RBAC dashboards, advanced MongoDB aggregation search, and scalable AWS cloud infrastructure.",
    image: "/projects/propertydekho247.png",
    techStack: [
      "React",
      "Next.js",
      "Node.js",
      "Express",
      "MongoDB",
      "AWS",
      "Docker",
      "GitHub Actions",
    ],
    liveUrl: "https://propertydekho247.com",
    isLive: true,
    category: "PropTech / Full Stack",
    highlights: [
      "SEO-optimized Next.js SSR/ISR property pages",
      "Multi-role RBAC & CRM lead workflows",
      "Zero-downtime Docker + GitHub Actions CI/CD on AWS",
    ],
  },
  {
    id: "turban-digital-studio",
    title: "Turban Digital Studio",
    tagline: "Digital Marketing Platform with CMS",
    description:
      "High-converting digital agency platform featuring a custom content management system, dynamic portfolio showcase, and automated lead capture pipelines.",
    image: "/projects/turban-digital-studio.png",
    techStack: ["React", "Node.js", "MongoDB"],
    liveUrl: "https://turbandigitalstudio.com",
    isLive: true,
    category: "Agency & CMS",
    highlights: [
      "Custom CMS for services, case studies & blogs",
      "Automated lead capture and campaign tracking",
    ],
  },
  {
    id: "gls-avenue-81",
    title: "GLS Avenue 81",
    tagline: "Real Estate Builder & Project Platform",
    description:
      "Dedicated builder and residential project portal built for fast search indexing, interactive floor/project listings, and streamlined buyer inquiry workflows.",
    image: "/projects/gls-avenue-81.png",
    techStack: ["Next.js", "Node.js", "MongoDB"],
    liveUrl: "https://glsavenue81.com",
    isLive: true,
    category: "Real Estate / SEO",
    highlights: [
      "SEO-first landing pages & structured metadata",
      "Instant inquiry capture with backend validation",
    ],
  },
  {
    id: "speakfluent",
    title: "SpeakFluent",
    tagline: "Interactive English Learning Platform",
    description:
      "Structured language learning web application offering modular courses, authenticated student accounts, and real-time lesson progress tracking.",
    image: "/projects/speakfluent.png",
    techStack: ["React", "Node.js", "MongoDB"],
    liveUrl: "https://speakfluent.in",
    isLive: true,
    category: "EdTech",
    highlights: [
      "Course modules with milestone & progress tracking",
      "JWT-based authentication & student dashboards",
    ],
  },
  {
    id: "vastu-rentals",
    title: "Vastu Rentals",
    tagline: "Property Rental & Listing Platform",
    description:
      "Smart rental marketplace simplifying property discovery with multi-criteria search filters, landlord listing management, and responsive mobile-first UX.",
    image: "/projects/vastu-rentals.png",
    techStack: ["React", "Node.js", "MongoDB"],
    liveUrl: "https://vasturentals.com",
    isLive: true,
    category: "Rental Marketplace",
    highlights: [
      "Dynamic price, locality & amenity filtering",
      "Owner listing management & inquiry routing",
    ],
  },
  {
    id: "ddjay-jhajjar",
    title: "DDJAY Property Information Platform",
    tagline: "Shree Krishna Heritage, Sector 9A, Jhajjar",
    description:
      "Dedicated DDJAY plotted development information platform providing transparent project details, layout insights, and buyer registration workflows deployed on Vercel.",
    image: "/projects/ddjay-jhajjar.png",
    techStack: ["React", "Node.js", "MongoDB", "Vercel"],
    liveUrl: "https://shreekrishnaheritage.vercel.app",
    isLive: true,
    category: "Real Estate / Vercel",
    highlights: [
      "Fast edge delivery via Vercel",
      "Project specs, location highlights & lead capture",
    ],
  },
  {
    id: "business-client-websites",
    title: "Business & Client Websites",
    tagline: "Multi-Industry Production Web Solutions",
    description:
      "Suite of production business websites, admin portals, and custom CRM/CMS integrations engineered for speed, reliability, and effortless client maintenance.",
    image: "/projects/client-websites.png",
    techStack: ["React", "PHP", "Laravel", "MySQL", "cPanel"],
    liveUrl: "https://github.com/Kawaldeep-Singh",
    isLive: true,
    category: "Enterprise & Client Delivery",
    highlights: [
      "Custom Laravel & React architectures",
      "Managed cPanel hosting, SSL & database tuning",
    ],
  },
];
