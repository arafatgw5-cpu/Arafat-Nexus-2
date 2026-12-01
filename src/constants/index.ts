export interface NavItem {
  title: string;
  link: string;
}

export interface StatItem {
  num: number;
  text: string;
}

export interface ServiceItem {
  _id: string;
  title: string;
  category: string;
  level: number;
  skillLabel: string;
  description: string;
  href: string;
}

export interface SkillGroup {
  title: string;
  skills: string[];
  hot: boolean;
}

export interface ProfileData {
  name: string;
  role: string;
  phone: string;
  email: string;
  location: string;
  summary: string;
  githubUrl: string;
  linkedinUrl: string;
  portfolioUrl: string;
}

export const profileData: ProfileData = {
  name: "Easin Arafat",
  role: "Full-Stack Web Developer",
  phone: "(+88) 01876751422",
  email: "arafatgw5@gmail.com",
  location: "Bangladesh",
  summary:
    "Full-Stack Web Developer building clean, responsive, and scalable web applications with React, Next.js, TypeScript, Node.js, NestJS, Express.js, Python, FastAPI, MongoDB, and PostgreSQL. Head of Website & App Development at JONAKK, experienced with ERP systems, REST APIs, authentication, and role-based access.",
  githubUrl: "https://github.com/arafatgw5-cpu",
  linkedinUrl: "https://www.linkedin.com/in/easin-arafat-gw5",
  portfolioUrl: "https://arafat-nexus-2.vercel.app",
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "DaisyUI",
      "shadcn/ui",
      "HeroUI",
      "Framer Motion",
    ],
    hot: true,
  },
  {
    title: "Backend & Database",
    skills: [
      "Node.js",
      "Express.js",
      "NestJS",
      "Python",
      "FastAPI",
      "Django",
      "MongoDB",
      "PostgreSQL",
      "REST API",
    ],
    hot: false,
  },
  {
    title: "Auth & Tools",
    skills: [
      "Better Auth",
      "JWT",
      "TanStack Query",
      "React Hook Form",
      "Git",
      "GitHub",
      "VS Code",
      "Vercel",
      "Postman",
    ],
    hot: false,
  },
];

export const NavbarData: NavItem[] = [
  { title: "Home", link: "/" },
  { title: "Services", link: "/services" },
  { title: "Resume", link: "/resume" },
  { title: "Projects", link: "/projects" },
  { title: "Contact", link: "/contact" },
];

export const statsData: StatItem[] = [
  { num: 1, text: "Year Full-Stack Experience" },
  { num: 13, text: "Projects Completed" },
  { num: 29, text: "Technologies & Tools" },
  { num: 50, text: "Problem Solving Practice" },
];

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export const experienceData: ExperienceItem[] = [
  {
    role: "Head of Website & App Development",
    company: "JONAKK",
    period: "Present",
    location: "Bangladesh",
    summary:
      "Lead website and app development for a strategy-driven design agency — owning the public platform, the admin dashboard, and the Python AI chatbot end to end.",
    highlights: [
      "Built per-member dashboard permissions so the Super Admin controls exactly what each team member sees and can delete",
      "Delivered department workspaces, orders, scopes, and approval workflows in the admin",
      "Built a local Python AI chatbot with knowledge-base retrieval for client questions",
      "Shipped responsive homepage showcases, reviews, and a working contact system",
    ],
    stack: ["Next.js", "TypeScript", "Python", "FastAPI", "REST API"],
  },
  {
    role: "Software Engineering Intern",
    company: "NeuroSoftic",
    period: "3-Month Internship · Completed",
    location: "Bangladesh",
    summary:
      "Completed a 3-month software engineering internship, building full-stack ERP and e-commerce features with a production team.",
    highlights: [
      "Built multi-business ERP and e-commerce dashboard features (products, inventory, orders, stock)",
      "Worked with NestJS + PostgreSQL REST APIs and role-based access",
      "Delivered production UI with Next.js, React, and TypeScript",
    ],
    stack: ["Next.js", "TypeScript", "NestJS", "PostgreSQL"],
  },
];

export const servicesData: ServiceItem[] = [
  {
    _id: "01",
    title: "Frontend Development",
    category: "Frontend",
    level: 95,
    skillLabel: "React, Next.js & TypeScript",
    description:
      "I build clean, responsive, and pixel-perfect interfaces using React.js, Next.js, TypeScript, Tailwind CSS, DaisyUI, shadcn/ui, HeroUI, and Framer Motion.",
    href: "/services",
  },
  {
    _id: "02",
    title: "Full-Stack Web Development",
    category: "Full-Stack",
    level: 92,
    skillLabel: "NestJS, Express, PostgreSQL & MongoDB",
    description:
      "I architect scalable full-stack web applications with Next.js, Node.js, NestJS, Express.js, PostgreSQL, MongoDB, and cleanly structured REST APIs.",
    href: "/services",
  },
  {
    _id: "03",
    title: "Authentication & Role-Based Systems",
    category: "Auth & APIs",
    level: 90,
    skillLabel: "Better Auth, JWT & TanStack Query",
    description:
      "I implement secure authentication with Better Auth and JWT, role-based access control, form validation with React Hook Form, Stripe payments, and TanStack Query.",
    href: "/services",
  },
  {
    _id: "04",
    title: "ERP, Dashboards & Performance",
    category: "UI/UX & Systems",
    level: 94,
    skillLabel: "ERP Workflows & Performance",
    description:
      "I deliver multi-business ERP, e-commerce, booking, and restaurant dashboards featuring inventory, order, pricing, and stock workflows with optimized Core Web Vitals.",
    href: "/services",
  },
];
