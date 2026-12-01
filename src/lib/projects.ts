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
    id: "02",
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
    id: "03",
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
];
