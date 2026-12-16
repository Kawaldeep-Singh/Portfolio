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
  group?: "proptech" | "telecom" | "enterprise" | "edtech";
  highlights: string[];
}

/**
 * Production project catalog for Kawaldeep Singh.
 * Includes flagship platforms, enterprise telecom portals, and client web solutions.
 */
export const projects: ProjectItem[] = [
  {
    id: "propertydekho247",
    title: "PropertyDekho247",
    tagline: "Large-Scale Real Estate Marketplace",
    description:
      "End-to-end real estate marketplace engineered for high-volume property discovery, verified owner listings, multi-role RBAC dashboards, high-throughput MongoDB aggregation search, and scalable AWS cloud infrastructure.",
    image: "/projects/shots/propertydekho247.jpg",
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
    group: "proptech",
    highlights: [
      "SEO-optimized Next.js SSR/ISR property pages & discovery filters",
      "Multi-role RBAC dashboards & automated CRM lead workflows",
      "Zero-downtime Docker + GitHub Actions CI/CD on AWS infrastructure",
    ],
  },
  {
    id: "turban-digital-studio",
    title: "Turban Digital Studio",
    tagline: "Digital Marketing & Automation, Gurgaon",
    description:
      "Full-stack platform for a digital marketing and automation agency in Gurgaon, with content management, 18 service listings, and lead capture through free-call and growth plan enquiries.",
    image: "/projects/shots/turban-digital-studio-2026-12.jpg",
    techStack: ["Next.js", "React", "Node.js", "MongoDB"],
    liveUrl: "https://www.turbandigitalstudio.in",
    isLive: true,
    category: "Digital Marketing Agency",
    group: "enterprise",
    highlights: ["Content management for services", "Lead capture and call booking"],
  },
  {
    id: "amitel",
    title: "Amitel",
    tagline: "Internet Leased Line & Enterprise Connectivity",
    description:
      "Enterprise telecom portal providing symmetric internet bandwidth, multi-tier corporate leased line infrastructure, and real-time connectivity inquiry management across Delhi NCR.",
    image: "/projects/shots/amitel.jpg",
    techStack: ["Next.js", "React", "Node.js", "Tailwind CSS", "REST APIs"],
    liveUrl: "https://amitel.in",
    isLive: true,
    category: "Telecom / Enterprise",
    group: "telecom",
    highlights: [
      "Fast SSR/SEO architecture for telecom leased line services",
      "Multi-tier corporate bandwidth & enterprise inquiry pipelines",
      "Real-time client support and network coverage routing",
    ],
  },
  {
    id: "whiteluxerealestate",
    title: "White Luxe Real Estate",
    tagline: "Luxury Property & Commercial Real Estate Advisory",
    description:
      "Premium real estate portal showcasing high-value residential, commercial, and retail property portfolios in Gurgaon with interactive floor plans and verified inquiry captures.",
    image: "/projects/shots/whiteluxerealestate.jpg",
    techStack: ["Next.js", "React", "Node.js", "Tailwind CSS"],
    liveUrl: "https://www.whiteluxerealestate.com",
    isLive: true,
    category: "PropTech / Luxury Real Estate",
    group: "proptech",
    highlights: [
      "High-converting luxury property listings & floor plan previews",
      "Instant buyer inquiry capture with automated notification triggers",
      "Technical SEO optimization for high-ticket property searches",
    ],
  },
  {
    id: "telewire",
    title: "Telewire",
    tagline: "ISP Growth Solutions & Broadband Networks",
    description:
      "Scalable digital platform empowering Internet Service Providers with FTTH infrastructure deployment, NOC management integrations, and high-performance bandwidth scaling solutions.",
    image: "/projects/shots/telewire.jpg",
    techStack: ["React", "Next.js", "Node.js", "Tailwind CSS"],
    liveUrl: "https://telewire.in",
    isLive: true,
    category: "ISP & Broadband Networks",
    group: "telecom",
    highlights: [
      "Modern responsive UI tailored for ISP operators & network partners",
      "Bandwidth calculator and lead generation workflows",
      "High-speed cloud-hosted infrastructure with 99.9% uptime",
    ],
  },
  {
    id: "hrcore",
    title: "HR Core",
    tagline: "Human Resources, HRMS & Payroll Solutions",
    description:
      "Enterprise HR solutions portal featuring automated payroll processing workflows, candidate lifecycle tracking, and corporate workforce management integrations.",
    image: "/projects/shots/hrcore.jpg",
    techStack: ["React", "Node.js", "Express", "MongoDB", "REST APIs"],
    liveUrl: "https://hrcore.in",
    isLive: true,
    category: "HRTech & Payroll",
    group: "enterprise",
    highlights: [
      "Modular workforce management & client payroll pipeline",
      "Automated lead & candidate inquiry routing",
      "Role-based security and corporate consultation booking",
    ],
  },
  {
    id: "leadsgrow",
    title: "LeadsGrow",
    tagline: "Digital Marketing & Lead Generation Agency",
    description:
      "Agency website covering digital marketing, web and app development, and lead generation, with a filterable service catalogue, careers section and consultation enquiries.",
    image: "/projects/shots/leadsgrow.jpg",
    techStack: ["Next.js", "React"],
    liveUrl: "https://www.leadsgrow.in",
    isLive: true,
    category: "Digital Marketing Agency",
    group: "enterprise",
    highlights: ["Filterable service catalogue", "Careers section and consultation enquiries"],
  },
  {
    id: "clear-span-event",
    title: "Clear Span",
    tagline: "German Marquees & Event Infrastructure",
    description:
      "Website for an event infrastructure company that hires out German marquees and pagodas, with structure and project showcases, furniture and washroom ranges, and quote requests.",
    image: "/projects/shots/clear-span-event.jpg",
    techStack: ["Next.js", "React", "Vercel"],
    liveUrl: "https://clear-span-event.vercel.app",
    isLive: true,
    category: "Events & Infrastructure",
    group: "enterprise",
    highlights: ["Structure and project showcases", "Quote requests"],
  },
  {
    id: "amifresh",
    title: "AmiFresh",
    tagline: "Online Spice Store",
    description:
      "Online store for an Indian spice brand, with a product catalogue, cart and customer accounts, built on WordPress and WooCommerce.",
    image: "/projects/shots/amifresh.jpg",
    techStack: ["WordPress", "WooCommerce", "Elementor"],
    liveUrl: "https://amifresh.in",
    isLive: true,
    category: "E-commerce",
    group: "enterprise",
    highlights: ["Product catalogue and cart", "Customer accounts"],
  },
  {
    id: "gls-avenue-81",
    title: "GLS Avenue 81",
    tagline: "Real Estate Builder & Project Portal",
    description:
      "Dedicated builder and residential project portal built for fast search indexing, interactive floor/project listings, and streamlined buyer inquiry workflows.",
    image: "/projects/gls-avenue-81.png",
    techStack: ["Next.js", "Node.js", "MongoDB"],
    liveUrl: "https://glsavenue81.com",
    // Checked 16 Dec 2026: this address no longer serves the site. Set back to true to show the link.
    isLive: false,
    category: "Real Estate / SEO",
    group: "proptech",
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
    image: "/projects/shots/speakfluent.jpg",
    techStack: ["React", "Node.js", "MongoDB"],
    liveUrl: "https://speakfluent.in",
    isLive: true,
    category: "EdTech",
    group: "edtech",
    highlights: [
      "Course modules with milestone & progress tracking",
      "JWT-based authentication & student dashboards",
    ],
  },
  {
    id: "vastu-rentals",
    title: "Vastu Rentals",
    tagline: "Property Rental & Listing Marketplace",
    description:
      "Smart rental marketplace simplifying property discovery with multi-criteria search filters, landlord listing management, and responsive mobile-first UX.",
    image: "/projects/vastu-rentals.png",
    techStack: ["React", "Node.js", "MongoDB"],
    liveUrl: "https://vasturentals.com",
    // Checked 16 Dec 2026: this address no longer serves the site. Set back to true to show the link.
    isLive: false,
    category: "Rental Marketplace",
    group: "proptech",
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
    // Checked 16 Dec 2026: this address no longer serves the site. Set back to true to show the link.
    isLive: false,
    category: "Real Estate / Vercel",
    group: "proptech",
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
    group: "enterprise",
    highlights: [
      "Custom Laravel & React architectures",
      "Managed cPanel hosting, SSL & database tuning",
    ],
  },
];
