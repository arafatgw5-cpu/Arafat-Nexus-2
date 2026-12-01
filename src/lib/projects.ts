export interface ProjectChallenge {
  title: string;
  problem: string;
  solution: string;
}

export interface ProjectStats {
  time: string;
  pages: string;
  components: string;
  performance: string;
}

export interface ProjectInfo {
  role: string;
  team: string;
  platform: string;
  database: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  stack: string[];
  image?: string;
  gallery?: string[];
  liveUrl?: string;
  githubUrl?: string;
  backendGithubUrl?: string;
  /** True when the codebase is not public — no GitHub link is shown. */
  codePrivate?: boolean;
  /** Featured projects appear in the main carousel; the rest go to the grid. */
  featured?: boolean;
  overview: string;
  features: string[];
  challenges: ProjectChallenge[];
  future: string[];
  stats: ProjectStats;
  info: ProjectInfo;
}

export const projects: Project[] = [
  {
    id: "01",
    slug: "jonakk",
    title: "JONAKK",
    subtitle: "Agency Platform & Admin Dashboard",
    category: "Full Stack",
    description:
      "Lead website and app development for JONAKK, a strategy-driven design agency — building the public agency platform, a per-member admin dashboard with granular permissions, order and scope workflows, and a Python AI chatbot.",
    stack: ["Next.js", "React", "TypeScript", "Python", "FastAPI", "REST API", "Tailwind CSS"],
    image:
      "https://jonakcom.vercel.app/_next/image?url=%2Fjonak.png&w=1200&q=75",
    gallery: [
      "https://jonakcom.vercel.app/_next/image?url=%2Fjonak.png&w=1200&q=75",
    ],
    liveUrl: "https://jonakcom.vercel.app/",
    codePrivate: true,
    featured: true,
    overview:
      "JONAKK is a full-service design agency platform with a public marketing site (9 services, 22 portfolio projects, team scenes, reviews) and a complete admin system: per-member dashboard permissions controlled by the Super Admin, department workspaces, orders, scopes, approvals, and a local Python AI chatbot that answers client questions from a curated knowledge base.",
    features: [
      "Per-Member Dashboard & Sidebar Permissions",
      "Department Workspaces & Team Management",
      "Orders, Scopes & Approval Workflows",
      "Python AI Chatbot with Knowledge-Base Retrieval",
      "Contact & Scope Inquiry System with Email Delivery",
      "Responsive Public Site with Scroll-Driven Showcases",
    ],
    challenges: [
      {
        title: "Granular Per-Person Access Control",
        problem:
          "Each team member needed a different dashboard — different sidebar items, different visible workspaces, and per-person delete rights — without leaking other members' data.",
        solution:
          "Built a permission model (sidebar permissions + workspace access modes + data scopes) enforced in the FastAPI backend on every endpoint, with a Super Admin control drawer in the Next.js admin.",
      },
      {
        title: "AI Chatbot Without External LLM Cost",
        problem:
          "The public chat needed accurate answers about services, pricing, team, and projects without depending on paid LLM APIs.",
        solution:
          "Implemented a local Answer-First Python agent with TF-IDF retrieval over a curated knowledge base, streaming answers through the backend chat API.",
      },
    ],
    future: [
      "Client Portal with Live Order Tracking",
      "Analytics Dashboard for Agency Performance",
      "Expanded Chatbot Knowledge Base",
    ],
    stats: {
      time: "2026 — Present",
      pages: "Public Site + Admin",
      components: "9 Services · 22 Projects",
      performance: "Live",
    },
    info: {
      role: "Head of Website & App Development",
      team: "JONAKK Team",
      platform: "Agency Platform & Admin Dashboard",
      database: "FastAPI REST API",
    },
  },
  {
    id: "02",
    slug: "realbiz-pro",
    title: "RealBiz Pro",
    subtitle: "Real Estate & Construction ERP",
    category: "Full Stack",
    description:
      "A Bengali-first SaaS ERP for real-estate and construction businesses — CRM, property sales, billing and installments, project and material tracking, HR and payroll, and business reports in one platform.",
    stack: ["Next.js", "NestJS", "REST API", "Role-Based Access"],
    image: "https://pro.realbizerp.online/assets/dashboard.png",
    gallery: ["https://pro.realbizerp.online/assets/dashboard.png"],
    liveUrl: "https://pro.realbizerp.online/",
    codePrivate: true,
    featured: true,
    overview:
      "RealBiz Pro replaces spreadsheets for property developers, agencies, and construction teams: lead-to-contract CRM, property and flat sales, invoices and installment collection, purchase and vendor management, project progress and material tracking, HR with attendance and payroll, and profit-and-loss reporting — with role-based security, audit logs, and backups.",
    features: [
      "CRM & Lead-to-Contract Sales Pipeline",
      "Property Listing, Sales & Booking",
      "Billing, Installments & Credit Collection",
      "Project Progress, Materials & BOQ Tracking",
      "HR, Attendance & Payroll",
      "Dashboard Reports & Automatic Reminders",
    ],
    challenges: [
      {
        title: "One Platform for Many Business Modules",
        problem:
          "Real-estate teams juggle CRM, sales, billing, inventory, and HR across disconnected spreadsheets, losing track of installments and project costs.",
        solution:
          "Structured the ERP as connected modules (CRM, sales, accounts, projects, HR) sharing one data model, so a booking flows into billing, collection, and reports automatically.",
      },
    ],
    future: [
      "Mobile App for Site Teams",
      "Advanced Financial Forecasting",
      "Customer Self-Service Portal",
    ],
    stats: {
      time: "Production SaaS",
      pages: "CRM · Billing · HR",
      components: "12+ ERP Modules",
      performance: "Live",
    },
    info: {
      role: "Full-Stack Web Developer",
      team: "Production Team",
      platform: "SaaS ERP",
      database: "NestJS REST API",
    },
  },
  {
    id: "03",
    slug: "leaves-shoes-dashboard",
    title: "Leaves Shoes Dashboard",
    subtitle: "Full-Stack ERP & E-commerce",
    category: "Full Stack",
    description:
      "Built a real-world multi-business ERP and e-commerce management dashboard with product, purchasing, inventory, supplier, order, pricing, stock, authentication, and role-based management features.",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "NestJS",
      "PostgreSQL",
      "REST API",
      "Tailwind CSS",
    ],
    image:
      "https://leaves-shoes-dashboard.vercel.app/_next/image?url=%2Fimages%2Fshoes-hero.png&w=1200&q=75",
    gallery: [
      "https://leaves-shoes-dashboard.vercel.app/_next/image?url=%2Fimages%2Fshoes-hero.png&w=1200&q=75",
    ],
    liveUrl: "https://leaves-shoes-dashboard.vercel.app/",
    codePrivate: true,
    featured: true,
    overview:
      "Leaves Shoes Dashboard is a real-world multi-business ERP and e-commerce operations platform engineered to unify product catalogs, purchasing workflows, supplier coordination, inventory and stock tracking, pricing rules, and order fulfillment under a clean role-based management interface.",
    features: [
      "Multi-business ERP & E-commerce Management",
      "Product, Pricing & Stock Control",
      "Purchasing, Inventory & Supplier Workflows",
      "Order Management & Fulfillment Tracking",
      "Authentication & Role-Based Access Control",
      "NestJS + PostgreSQL REST API Architecture",
    ],
    challenges: [
      {
        title: "Multi-Business Data Isolation & Role Control",
        problem:
          "Ensuring products, stock levels, suppliers, and orders remain cleanly scoped across multiple business units with strict role-based permissions.",
        solution:
          "Structured modular NestJS services and relational PostgreSQL schemas with role-guarded REST API endpoints.",
      },
      {
        title: "Inventory, Purchasing & Stock Consistency",
        problem:
          "Keeping real-time stock quantities synchronized across purchasing orders, supplier deliveries, and e-commerce sales.",
        solution:
          "Implemented centralized pricing and stock mutation flows backed by transactional PostgreSQL updates.",
      },
    ],
    future: [
      "Automated Reorder Alerts",
      "Financial & Profit Analytics",
      "Barcode & Warehouse Scanning",
      "Multi-Warehouse Transfers",
    ],
    stats: {
      time: "8 Weeks",
      pages: "25+",
      components: "60+",
      performance: "97/100",
    },
    info: {
      role: "Full-Stack Web Developer",
      team: "Production Team",
      platform: "ERP & E-Commerce",
      database: "PostgreSQL",
    },
  },
  {
    id: "04",
    slug: "ticket-bari",
    title: "Ticket Bari",
    subtitle: "Full-Stack Ticket Booking Platform",
    category: "Full Stack",
    description:
      "Built a full-stack ticket booking platform with authentication, booking workflows, search, and Stripe payments, backed by responsive frontend and backend REST APIs.",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Express.js",
      "MongoDB",
      "JWT",
      "Stripe",
      "TanStack Query",
    ],
    image: "/ticketbari.png",
    gallery: ["/ticketbari.png"],
    liveUrl: "https://a-fff.vercel.app",
    githubUrl: "https://github.com/arafatgw5-cpu/Ticket-Booking-Platform-FFF",
    backendGithubUrl:
      "https://github.com/arafatgw5-cpu/Ticket-Booking-Platform-BBB",
    featured: true,
    overview:
      "Ticket Bari is a full-stack ticket booking platform designed to handle search, booking workflows, role-based dashboards (User, Vendor, Admin), and secure Stripe checkout with responsive frontend and Express.js REST APIs.",
    features: [
      "Authentication & Role-Based Workflows",
      "Search & Ticket Booking Workflows",
      "Secure Stripe Payment Integration",
      "Vendor & Admin Management Dashboards",
      "Optimistic Data Fetching with TanStack Query",
    ],
    challenges: [
      {
        title: "Payment Webhooks & Booking Reliability",
        problem:
          "Ensuring tickets are only confirmed after verified Stripe payment completion even during intermittent network failures.",
        solution:
          "Implemented idempotent Stripe checkout verification and JWT-protected REST API endpoints for reliable booking state.",
      },
    ],
    future: [
      "Interactive Seat Selection Map",
      "Mobile Ticket Wallet Integration",
      "Automated QR Code Check-in",
      "Promoter Analytics Reports",
    ],
    stats: {
      time: "5 Weeks",
      pages: "18+",
      components: "35+",
      performance: "99/100",
    },
    info: {
      role: "Full-Stack Web Developer",
      team: "Solo",
      platform: "Web Application",
      database: "MongoDB",
    },
  },
  {
    id: "05",
    slug: "orrderlo",
    title: "Orrderlo",
    subtitle: "Restaurant Management Platform",
    category: "Full Stack",
    description:
      "Developed a restaurant management platform with customer, waiter, and manager workflows, including food ordering, table reservation, reviews, dashboard analytics, and REST API functionality.",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Express.js",
      "MongoDB",
      "JWT",
      "Tailwind CSS",
    ],
    image: "/orrderlo.png",
    gallery: ["/orrderlo.png"],
    liveUrl: "https://task-989.vercel.app",
    githubUrl: "https://github.com/arafatgw5-cpu/Orrderlo-FFF",
    backendGithubUrl: "https://github.com/arafatgw5-cpu/Orrderlo-BBB",
    featured: true,
    overview:
      "Orrderlo modernizes restaurant operations by connecting customers, waitstaff, and managers in one platform—supporting online ordering, table reservations, customer reviews, and role-specific operational dashboards powered by Express.js and MongoDB REST APIs.",
    features: [
      "Customer, Waiter & Manager Workflows",
      "Food Ordering & Order Status Tracking",
      "Table Reservation System",
      "Customer Review & Rating Functionality",
      "Manager Dashboard & REST API Integration",
    ],
    challenges: [
      {
        title: "Multi-Role Workflow Coordination",
        problem:
          "Keeping customer orders, waiter table assignments, and manager oversight synchronized across separate role views.",
        solution:
          "Built JWT-authenticated role guards in Express.js with structured REST endpoints and clean Next.js dashboard views.",
      },
    ],
    future: [
      "POS Hardware Integration",
      "Automated Kitchen Display Alerts",
      "Dedicated Waiter Mobile App",
      "Advanced Revenue Reports",
    ],
    stats: {
      time: "6 Weeks",
      pages: "20+",
      components: "55+",
      performance: "95/100",
    },
    info: {
      role: "Full-Stack Web Developer",
      team: "Solo",
      platform: "B2B SaaS",
      database: "MongoDB",
    },
  },
  {
    id: "06",
    slug: "ceramique",
    title: "CERAMIQUE",
    subtitle: "Ceramic E-Commerce Platform",
    category: "Full Stack",
    description:
      "A modern full-stack ceramic e-commerce platform with a Next.js storefront, secure authentication, product catalog, and an Express.js + MongoDB backend.",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Express.js",
      "MongoDB",
      "Better Auth",
      "Tailwind CSS",
    ],
    image:
      "https://frontend-ceremisx.vercel.app/_next/image?url=%2Fimages%2Fblog%2Fpottery-set.jpg&w=1200&q=75",
    gallery: [
      "https://frontend-ceremisx.vercel.app/_next/image?url=%2Fimages%2Fblog%2Fpottery-set.jpg&w=1200&q=75",
    ],
    liveUrl: "https://frontend-ceremisx.vercel.app",
    githubUrl: "https://github.com/arafatgw5-cpu/CERAMIQUE-Frontend",
    backendGithubUrl: "https://github.com/arafatgw5-cpu/CERAMIQUE-Backend",
    featured: true,
    overview:
      "CERAMIQUE is a full-stack e-commerce experience for handcrafted ceramics: a fast Next.js storefront with product browsing and storytelling content, Better Auth powered accounts, and a separate Express.js + Mongoose backend API.",
    features: [
      "Ceramic Product Catalog & Storefront",
      "Better Auth Authentication",
      "Express.js + MongoDB REST API Backend",
      "Blog & Craft Storytelling Content",
      "Responsive Next.js Frontend",
    ],
    challenges: [
      {
        title: "Storefront Feel with Full-Stack Depth",
        problem:
          "Ceramic products need an editorial, gallery-like presentation while still supporting real accounts and catalog data.",
        solution:
          "Paired a visual Next.js storefront with a typed Express/Mongoose API and Better Auth sessions, keeping content and commerce data cleanly separated.",
      },
    ],
    future: [
      "Cart & Checkout Flow",
      "Admin Product Management",
      "Order Tracking",
    ],
    stats: {
      time: "2026",
      pages: "Storefront + API",
      components: "Frontend + Backend",
      performance: "Live",
    },
    info: {
      role: "Full-Stack Web Developer",
      team: "Solo",
      platform: "E-Commerce",
      database: "MongoDB",
    },
  },
  {
    id: "07",
    slug: "scic-ai-resume-builder",
    title: "SCIC AI Resume Builder",
    subtitle: "AI-Powered Resume Builder",
    category: "Full Stack",
    description:
      "An AI-assisted resume builder that helps users create polished, structured resumes with guided sections and a clean editing experience.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "REST API"],
    image: "/scic.png",
    gallery: ["/scic.png"],
    liveUrl: "https://scic-ass-frontend.vercel.app",
    githubUrl: "https://github.com/arafatgw5-cpu/Scic-assignment-Frontend",
    backendGithubUrl: "https://github.com/arafatgw5-cpu/scic-ass-backend",
    overview:
      "SCIC AI Resume Builder turns raw career details into a clean, professional resume: structured sections for experience, education, and skills with AI assistance for wording, backed by a separate API service.",
    features: [
      "AI-Assisted Resume Content",
      "Structured Resume Sections",
      "Clean Editing Experience",
      "Separate Frontend & Backend Services",
    ],
    challenges: [
      {
        title: "Guided Editing Without Friction",
        problem:
          "Resume tools overwhelm users with fields; the flow needed to stay simple while producing a professional result.",
        solution:
          "Organized the builder into guided sections with live preview, so users always see the final document taking shape.",
      },
    ],
    future: ["More Templates", "PDF Export Styles", "ATS Score Feedback"],
    stats: {
      time: "2026",
      pages: "Builder + Preview",
      components: "Frontend + Backend",
      performance: "Live",
    },
    info: {
      role: "Full-Stack Web Developer",
      team: "Solo",
      platform: "Web Application",
      database: "REST API",
    },
  },
  {
    id: "08",
    slug: "task-image-annotation-saas",
    title: "Task & Image Annotation SaaS",
    subtitle: "Kanban + Image Annotation Platform",
    category: "Full Stack",
    description:
      "A SaaS workspace combining Kanban task management with polygon image annotation, JWT refresh authentication, and a Django REST + PostgreSQL backend.",
    stack: [
      "Next.js",
      "TypeScript",
      "Django",
      "Python",
      "PostgreSQL",
      "Zustand",
      "TanStack Query",
    ],
    githubUrl: "https://github.com/arafatgw5-cpu/FFFF",
    backendGithubUrl: "https://github.com/arafatgw5-cpu/BBBB",
    overview:
      "This SaaS pairs drag-and-drop Kanban boards with an image annotation tool (polygon labeling with Pillow-backed processing), secured by JWT access/refresh flows and served by a Django REST API on PostgreSQL.",
    features: [
      "Kanban Boards with Drag & Drop",
      "Polygon Image Annotation",
      "JWT Refresh Authentication",
      "Django REST + PostgreSQL Backend",
      "Zustand + TanStack Query State",
    ],
    challenges: [
      {
        title: "Annotation Precision in the Browser",
        problem:
          "Polygon labels must stay accurate while users zoom, pan, and edit points on large images.",
        solution:
          "Normalized polygon coordinates against image dimensions and processed exports server-side with Pillow for consistent datasets.",
      },
    ],
    future: ["Team Annotation Review", "Dataset Export Formats", "AI Pre-Labeling"],
    stats: {
      time: "2026",
      pages: "Boards + Annotator",
      components: "Frontend + Django API",
      performance: "Open Source",
    },
    info: {
      role: "Full-Stack Web Developer",
      team: "Solo",
      platform: "SaaS",
      database: "PostgreSQL",
    },
  },
  {
    id: "09",
    slug: "mediqueue-tutor-booking",
    title: "MediQueue — Tutor Booking",
    subtitle: "Tutor Booking System",
    category: "Full Stack",
    description:
      "A tutor booking platform with slot management, Better Auth with Google login, and a clean HeroUI interface for students and tutors.",
    stack: ["JavaScript", "Better Auth", "Google Login", "HeroUI", "REST API"],
    liveUrl: "https://tutor-booking-system-psi.vercel.app",
    githubUrl: "https://github.com/arafatgw5-cpu/-Tutor-Booking-System-",
    overview:
      "MediQueue lets students find tutors and book time slots without double-booking conflicts, with secure Better Auth accounts (including Google login) and role-aware booking management.",
    features: [
      "Tutor Discovery & Slot Booking",
      "Better Auth + Google Login",
      "Booking Management",
      "HeroUI Interface",
    ],
    challenges: [
      {
        title: "Conflict-Free Slot Booking",
        problem:
          "Two students must never book the same tutor slot at the same time.",
        solution:
          "Validated slot availability at booking time against existing reservations and locked confirmed slots in the booking flow.",
      },
    ],
    future: ["Video Session Links", "Tutor Reviews", "Payment Integration"],
    stats: {
      time: "2026",
      pages: "Booking Flow",
      components: "Auth + Slots",
      performance: "Live",
    },
    info: {
      role: "Full-Stack Web Developer",
      team: "Solo",
      platform: "Web Application",
      database: "REST API",
    },
  },
  {
    id: "10",
    slug: "skillsphere",
    title: "SkillSphere",
    subtitle: "Online Learning Platform",
    category: "Frontend",
    description:
      "An online learning platform with authentication, protected course details, and course search for learners.",
    stack: ["JavaScript", "React", "Authentication", "Tailwind CSS"],
    liveUrl: "https://skill-sphere-b13-8-94z6.vercel.app",
    githubUrl: "https://github.com/arafatgw5-cpu/SkillSphere-B13_8",
    overview:
      "SkillSphere presents online courses with searchable listings and protected course detail pages that require an account, giving learners a focused browsing experience.",
    features: [
      "Course Search & Listings",
      "Authentication",
      "Protected Course Details",
      "Responsive Learning UI",
    ],
    challenges: [
      {
        title: "Protected Content Access",
        problem:
          "Course details should be visible to signed-in learners only, without breaking the browsing flow for guests.",
        solution:
          "Gated detail routes behind authentication while keeping public listings open for discovery.",
      },
    ],
    future: ["Course Progress Tracking", "Instructor Dashboard", "Certificates"],
    stats: {
      time: "2026",
      pages: "Courses + Details",
      components: "Auth + Search",
      performance: "Live",
    },
    info: {
      role: "Frontend Developer",
      team: "Solo",
      platform: "Web Application",
      database: "—",
    },
  },
  {
    id: "11",
    slug: "inforisen-smm-panel",
    title: "Inforisen",
    subtitle: "SMM Panel Platform",
    category: "Frontend",
    description:
      "A social media marketing panel experience for Bangladesh with a modern Next.js marketing site, animated sections, and service showcases.",
    stack: ["Next.js", "TypeScript", "Framer Motion", "Tailwind CSS"],
    image:
      "https://inforisen.vercel.app/_next/image?url=%2Fhero-image.png&w=1200&q=75",
    gallery: [
      "https://inforisen.vercel.app/_next/image?url=%2Fhero-image.png&w=1200&q=75",
    ],
    liveUrl: "https://inforisen.vercel.app",
    githubUrl: "https://github.com/arafatgw5-cpu/Infortisen",
    overview:
      "Inforisen is an SMM panel platform presented through a polished Next.js site: service highlights, animated hero and feature sections, and conversion-focused marketing pages.",
    features: [
      "SMM Service Showcase",
      "Animated Marketing Sections",
      "Modern Next.js Frontend",
      "Responsive Design",
    ],
    challenges: [
      {
        title: "Trust-First Marketing Design",
        problem:
          "SMM panels compete on trust; the site needed to feel credible and fast from the first screen.",
        solution:
          "Built a clean hero, clear service cards, and restrained motion so the offer reads instantly on mobile and desktop.",
      },
    ],
    future: ["User Dashboard", "Order Tracking", "API Access"],
    stats: {
      time: "2026",
      pages: "Marketing Site",
      components: "Animated Sections",
      performance: "Live",
    },
    info: {
      role: "Frontend Developer",
      team: "Solo",
      platform: "Web Application",
      database: "—",
    },
  },
  {
    id: "12",
    slug: "dragon-news",
    title: "Dragon News",
    subtitle: "News Portal",
    category: "Frontend",
    description:
      "A news portal with category browsing and Better Auth sign-in (email, Google, and GitHub) for readers.",
    stack: ["JavaScript", "React", "Better Auth", "Tailwind CSS"],
    liveUrl: "https://dragon-news-blush.vercel.app",
    githubUrl: "https://github.com/arafatgw5-cpu/Dragon-News",
    overview:
      "Dragon News organizes articles by category with a readable portal layout and account access through Better Auth, supporting email, Google, and GitHub sign-in.",
    features: [
      "Category News Browsing",
      "Better Auth (Email, Google, GitHub)",
      "Article Reading Layout",
      "Responsive Portal Design",
    ],
    challenges: [
      {
        title: "Readable News Layout at Scale",
        problem:
          "Dense article lists become hard to scan, especially on mobile.",
        solution:
          "Structured category navigation and article cards with clear hierarchy so headlines stay scannable at any width.",
      },
    ],
    future: ["Bookmarks", "Newsletter Signup", "Dark Reading Mode"],
    stats: {
      time: "2026",
      pages: "Portal + Articles",
      components: "Auth + Categories",
      performance: "Live",
    },
    info: {
      role: "Frontend Developer",
      team: "Solo",
      platform: "Web Application",
      database: "—",
    },
  },
  {
    id: "13",
    slug: "student-attendance-dashboard",
    title: "Student Attendance Dashboard",
    subtitle: "Attendance Management UI",
    category: "Frontend",
    description:
      "An attendance dashboard with student lists, search and filtering, and modal-based record updates.",
    stack: ["TypeScript", "React", "Tailwind CSS"],
    liveUrl: "https://screening-task-softayan.vercel.app",
    githubUrl: "https://github.com/arafatgw5-cpu/Screening-Task-Softayan-",
    overview:
      "A focused attendance tool: searchable student lists, status filters, and modal editing for updating attendance records quickly.",
    features: [
      "Student Attendance List",
      "Search & Status Filters",
      "Modal Record Updates",
      "Clean Dashboard UI",
    ],
    challenges: [
      {
        title: "Fast Record Updates",
        problem:
          "Teachers need to update many records quickly without losing context.",
        solution:
          "Kept editing in modals over the filtered list, so updates happen in place without page changes.",
      },
    ],
    future: ["Monthly Reports", "Class Management", "CSV Export"],
    stats: {
      time: "2026",
      pages: "Dashboard",
      components: "List + Filters + Modal",
      performance: "Live",
    },
    info: {
      role: "Frontend Developer",
      team: "Solo",
      platform: "Web Application",
      database: "—",
    },
  },
];

export const featuredProjects: Project[] = projects.filter(
  (project) => project.featured,
);

export const moreProjects: Project[] = projects.filter(
  (project) => !project.featured,
);
