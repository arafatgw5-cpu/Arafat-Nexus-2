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
    "Full-Stack Web Developer building clean, responsive, and scalable web applications with React, Next.js, TypeScript, Node.js, NestJS, Express.js, MongoDB, and PostgreSQL. Experienced with REST APIs, authentication, role-based access, and modern web application development.",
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
  { num: 1, text: "Years Full-Stack Experience" },
  { num: 10, text: "Projects Completed" },
  { num: 25, text: "Technologies & Tools" },
  { num: 50, text: "Problem Solving Practice" },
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
