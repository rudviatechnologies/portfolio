export type ProjectCategory =
  | "All"
  | "Web Platforms"
  | "Product Design"
  | "AI & Automation"
  | "Brand Systems"
  | "Cloud & Engineering";

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  shortDesc: string;
  description: string;
  iconBg: string;
  iconName: "globe" | "smartphone";
  capabilities: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "All">;
  label: string;
  year: string;
  summary: string;
  image: string;
  aspect: "wide" | "standard";
  overview: string;
  focusAreas: string[];
  deliverables: string[];
  accentBg: string;
}

export const BRAND = {
  name: "RUDVIA TECHNOLOGIES",
  shortName: "Rudvia",
  tagline: "Create Without Limits.",
  email: "rudviatechnologies@gmail.com",
  phone: "6304497524",
  phoneHref: "tel:6304497524",
  whatsappHref:
    "https://wa.me/916304497524?text=Hello%20Rudvia%20Technologies%2C%20I%20would%20like%20to%20discuss%20a%20project.",
  location: "Visakhapatnam · Andhra Pradesh",
  availability: "Accepting new project inquiries",
  socialLinks: [
    {
      id: "whatsapp",
      label: "WhatsApp",
      href: "https://wa.me/916304497524?text=Hello%20Rudvia%20Technologies%2C%20I%20would%20like%20to%20discuss%20a%20project.",
      handle: "+91 6304497524",
    },
    {
      id: "instagram",
      label: "Instagram",
      href: "https://instagram.com/rudvia.technologies",
      handle: "@rudvia.technologies",
    },
    {
      id: "x",
      label: "X",
      href: "https://x.com/rudviatech",
      handle: "@rudviatech",
    },
    {
      id: "github",
      label: "GitHub",
      href: "https://github.com/rudvia-technologies",
      handle: "github.com/rudvia-technologies",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      href: "https://linkedin.com/company/rudvia-technologies",
      handle: "linkedin.com/company/rudvia-technologies",
    },
  ],
};

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];

export const ABOUT_CONTENT = {
  eyebrow: "About Rudvia Technologies",
  headlineRoman: "Where imagination meets",
  headlineItalic: "disciplined engineering.",
  intro:
    "Rudvia Technologies is a modern technology studio dedicated to crafting responsive websites and mobile applications that help businesses grow online.",
  paragraphs: [
    "We believe technology should never feel rigid or formulaic. Every website and app we shape begins with clear thinking, human-centered design, and quiet precision — from the first layout sketch to the final micro-interaction.",
    "Our tagline, “Create Without Limits.”, is both a promise and a methodology: remove unnecessary friction, unite creativity with engineering rigor, and build digital experiences designed to evolve effortlessly as your business grows.",
  ],
  pillars: [
    {
      label: "Our Vision",
      text: "To empower forward-thinking organizations and founders with websites and mobile apps that feel effortless, original, and limitless in potential.",
    },
    {
      label: "Our Mission",
      text: "To craft resilient websites and thoughtful mobile applications where visual elegance and technical excellence coexist seamlessly.",
    },
    {
      label: "Our Approach",
      text: "Focused craftsmanship meets modern development — clear discovery, responsive design, clean maintainable code, and transparent collaboration.",
    },
  ],
};

export const SERVICES: ServiceItem[] = [
  {
    id: "website-development",
    index: "01",
    title: "Website Development",
    shortDesc: "Modern, responsive websites tailored to your business.",
    description:
      "We design and develop fast, mobile-responsive websites — from clean business portfolios to dynamic, database-driven platforms with WhatsApp, social, and contact integrations.",
    iconBg: "ic-lime",
    iconName: "globe",
    capabilities: [
      "Custom Responsive Business & Portfolio Websites",
      "Improved UI/UX, Animations & Interactive Sections",
      "Contact Forms, WhatsApp & Social Media Integration",
      "Dynamic Content, Database & Admin Dashboard",
      "Basic SEO & Performance Optimization",
    ],
  },
  {
    id: "mobile-app-development",
    index: "02",
    title: "Mobile App Development",
    shortDesc: "Clean, mobile-friendly apps connected to your web presence.",
    description:
      "We build intuitive mobile applications designed for everyday usability — combining clean navigation, essential screens, and seamless integration with your website.",
    iconBg: "ic-sky",
    iconName: "smartphone",
    capabilities: [
      "Clean, Mobile-Friendly Application UI",
      "Smooth App Navigation & Screen Architecture",
      "Core Business Screens & Essential Functionality",
      "Seamless Website Integration Where Applicable",
      "Add-On Pairing With Any Website Package",
    ],
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All",
  "Web Platforms",
  "Product Design",
  "AI & Automation",
  "Brand Systems",
  "Cloud & Engineering",
];

// Clearly labeled placeholder / concept showcases (no fabricated client names or achievements)
export const PROJECTS: ProjectItem[] = [
  {
    id: "studio-commerce-platform",
    title: "Editorial Commerce Flagship",
    category: "Web Platforms",
    label: "Concept Showcase · Placeholder",
    year: "Web Experience",
    summary:
      "A serene, high-speed digital storefront concept exploring editorial storytelling, modular product grids, and effortless checkout flows.",
    image: "/assets/work-web.jpg",
    aspect: "wide",
    overview:
      "Designed to demonstrate how Rudvia Technologies blends magazine-grade typography with modern React architecture. Every transition is choreographed to guide focus toward the product without visual clutter.",
    focusAreas: [
      "Minimal editorial grid system with fluid breakpoints",
      "Instant filtering and smooth shared-layout transitions",
      "Lightweight assets tuned for fast first-contentful paint",
    ],
    deliverables: ["UX Direction", "Design System", "Responsive Frontend", "Motion Prototyping"],
    accentBg: "ic-lime",
  },
  {
    id: "connected-mobile-suite",
    title: "Unified Mobile Companion",
    category: "Product Design",
    label: "Concept Showcase · Placeholder",
    year: "Mobile UI/UX",
    summary:
      "A calm, cross-device product interface concept uniting real-time updates, modular cards, and intuitive gesture navigation.",
    image: "/assets/work-mobile.jpg",
    aspect: "standard",
    overview:
      "A study in mobile clarity: replacing noisy dashboards with tactile frosted cards, clear typographic hierarchy, and single-thumb ergonomics tailored for daily use.",
    focusAreas: [
      "Component-driven interface kit for mobile & tablet",
      "Accessible contrast ratios and crisp touch targets",
      "Seamless state transitions between overview and detail views",
    ],
    deliverables: ["Information Architecture", "Interactive Prototype", "UI Kit", "Interaction Spec"],
    accentBg: "ic-lavender",
  },
  {
    id: "intelligent-workflow-engine",
    title: "Refract — AI Workflow Concept",
    category: "AI & Automation",
    label: "Concept Showcase · Placeholder",
    year: "Intelligent Systems",
    summary:
      "An internal R&D exploration showcasing human-in-the-loop automation, calm prompt canvases, and transparent AI orchestration.",
    image: "/assets/work-ai.jpg",
    aspect: "standard",
    overview:
      "Technology should amplify human judgment, not obscure it. This concept pairs clean visual flow mapping with structured AI outputs so teams stay confidently in control.",
    focusAreas: [
      "Visual pipeline composition with predictable guardrails",
      "Human-readable summaries and clear status feedback",
      "Modular API connectors adaptable to existing stacks",
    ],
    deliverables: ["System Architecture", "AI UX Patterns", "API Integration Blueprint"],
    accentBg: "ic-amber",
  },
  {
    id: "monolith-brand-system",
    title: "Tactile Brand Language System",
    category: "Brand Systems",
    label: "Concept Showcase · Placeholder",
    year: "Identity & Direction",
    summary:
      "A refined visual identity exploration combining warm neutral palettes, sculptural geometry, and expressive serif-sans typography.",
    image: "/assets/work-brand.jpg",
    aspect: "standard",
    overview:
      "An exploration of timeless digital branding — balancing tactile print sensibilities with crisp digital adaptability across websites, presentations, and product interfaces.",
    focusAreas: [
      "Expressive optical serif paired with precision sans-serif",
      "Cohesive color tokens across light, warm, and dark surfaces",
      "Flexible emblem geometry for favicon-to-billboard clarity",
    ],
    deliverables: ["Brand Strategy", "Typography System", "Color Architecture", "Digital Guidelines"],
    accentBg: "ic-rose",
  },
  {
    id: "modular-cloud-foundation",
    title: "Modular Cloud Blueprint",
    category: "Cloud & Engineering",
    label: "Concept Showcase · Placeholder",
    year: "Platform Architecture",
    summary:
      "A scalable service-architecture concept built for high availability, clean observability, and zero-friction feature evolution.",
    image: "/assets/work-cloud.jpg",
    aspect: "wide",
    overview:
      "Great experiences rely on quiet strength underneath. This blueprint outlines clean service boundaries, automated deployment pipelines, and maintainable TypeScript foundations.",
    focusAreas: [
      "Composable API layer with strict type safety",
      "Automated testing, linting, and preview deployment workflow",
      "Observability-ready structure built for future growth",
    ],
    deliverables: ["Architecture Blueprint", "API Specification", "CI/CD Workflow", "Documentation"],
    accentBg: "ic-mint",
  },
];

export interface PricingPackage {
  id: string;
  name: string;
  basePrice: number;
  comboPrice: number;
  inherits?: string;
  highlight?: boolean;
  accentClass: string;
  features: string[];
}

export const PRICING_DATA = {
  eyebrow: "Official Pricing Structure",
  intro:
    "We build modern, responsive and professional digital solutions to help businesses grow online.",
  mobileAddonPrice: 5000,
  packages: [
    {
      id: "basic",
      name: "Basic Website",
      basePrice: 4000,
      comboPrice: 9000,
      accentClass: "ic-lime",
      features: [
        "Basic website design",
        "Home page",
        "About section",
        "Services section",
        "Contact section",
        "Mobile responsive layout",
        "Basic business information",
      ],
    },
    {
      id: "standard",
      name: "Standard Website",
      basePrice: 7000,
      comboPrice: 12000,
      inherits: "Everything in the Basic Package, plus:",
      highlight: true,
      accentClass: "ic-lavender",
      features: [
        "Improved UI/UX design",
        "Additional sections",
        "Contact form",
        "WhatsApp integration",
        "Social media integration",
        "Basic animations",
        "Enhanced design",
      ],
    },
    {
      id: "professional",
      name: "Professional Website",
      basePrice: 10000,
      comboPrice: 15000,
      inherits: "Everything in the Standard Package, plus:",
      accentClass: "ic-amber",
      features: [
        "Premium website design",
        "Advanced animations",
        "Additional pages",
        "Interactive elements",
        "Enhanced user experience",
        "Basic SEO optimization",
        "Custom design elements",
      ],
    },
    {
      id: "advanced",
      name: "Advanced Website",
      basePrice: 15000,
      comboPrice: 20000,
      inherits: "Everything in the Professional Package, plus:",
      accentClass: "ic-mint",
      features: [
        "Advanced website functionality",
        "Dynamic content",
        "Database integration",
        "Basic admin dashboard",
        "Custom features",
        "Advanced UI/UX",
        "Performance optimization",
      ],
    },
  ] as PricingPackage[],
  mobileAddon: {
    title: "Mobile App Development Add-On",
    badge: "₹5,000 Extra",
    subtitle: "Add mobile app development to any website package.",
    includes: [
      "Basic mobile application",
      "Mobile-friendly UI",
      "App navigation",
      "Basic screens and functionality",
      "Website integration where applicable",
    ],
  },
  maintenance: {
    title: "Domain, Hosting & Maintenance",
    price: "₹2,000",
    period: "per year",
    includes: [
      "Domain management",
      "Website hosting",
      "Website maintenance",
      "Basic technical support",
      "Website backup (where supported)",
      "Basic website monitoring",
      "Minor content updates",
    ],
    renewal:
      "Renewal: ₹2,000 every year to continue domain, hosting and maintenance services.",
  },
  additionalFeatures: [
    "Payment gateway integration",
    "Advanced admin dashboard",
    "User login and registration",
    "E-commerce functionality",
    "Online booking system",
    "Advanced database features",
    "Custom API integration",
    "Advanced animations",
    "Additional pages and sections",
  ],
  paymentTerms: [
    {
      percentage: "50%",
      title: "Advance",
      subtitle: "Project Confirmation",
    },
    {
      percentage: "50%",
      title: "Final Delivery",
      subtitle: "Upon completion & handover",
    },
  ],
  terms: [
    "All prices are starting prices.",
    "Final pricing depends on the client's requirements.",
    "Domain, hosting and maintenance are charged separately at ₹2,000 per year.",
    "Annual renewal is required to continue domain, hosting and maintenance services.",
    "Major redesigns and additional features are charged separately.",
    "Premium third-party tools, plugins and subscriptions are not included unless specified.",
    "Complex mobile applications require a separate quotation.",
    "Project delivery timelines depend on project requirements.",
    "GST, where applicable, is additional.",
    "App store publishing fees, if applicable, are separate.",
  ],
};
