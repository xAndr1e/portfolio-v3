// Single source of truth. Replace every PLACEHOLDER with real info; add entries freely.
import type { IconType } from "react-icons";
import { SiNextdotjs, SiReact, SiTypescript, SiJavascript, SiTailwindcss, SiNodedotjs, SiExpress, SiPhp, SiMysql, SiSupabase, SiGit, SiGithub, SiHtml5, SiCss, SiClaude, SiGooglegemini} from "react-icons/si";
import { AiOutlineOpenAI } from "react-icons/ai";
export const profile = {
  name: "Andrie", // PLACEHOLDER
  title: "Full-Stack Developer",
  intro: "I build practical, user-focused web applications with clean interfaces, reliable functionality, and maintainable code.",
  build: "I develop full-stack applications, from responsive frontends to backend APIs, database management, and system integrations.",
  resume: "/resume.pdf",
  github: "https://github.com/xAndr1e",
  linkedin: "https://www.linkedin.com/in/a-elbambuena/",
  email: "andrie.elbambuena1221@gmail.com",
  siteUrl: "https://dries-portfolio.vercel.app/",
};

export type Screenshot = { src: string; alt: string; caption?: string };

// Add or remove technologies here; only list what you really know.
export const skills: { name: string; icon: IconType }[] = [
  { name: "Next.js", icon: SiNextdotjs }, { name: "React", icon: SiReact },
  { name: "TypeScript", icon: SiTypescript }, { name: "JavaScript", icon: SiJavascript },
  { name: "Tailwind CSS", icon: SiTailwindcss }, { name: "Node.js", icon: SiNodedotjs },
  { name: "Express.js", icon: SiExpress }, { name: "PHP", icon: SiPhp },
  { name: "MySQL", icon: SiMysql }, { name: "Supabase", icon: SiSupabase },
  { name: "Git", icon: SiGit }, { name: "GitHub", icon: SiGithub },
  { name: "HTML5", icon: SiHtml5 }, { name: "CSS3", icon: SiCss },
  { name: "Claude", icon: SiClaude }, { name: "ChatGPT", icon: AiOutlineOpenAI },
  { name: "Gemini", icon: SiGooglegemini },
];

export type TimelineEntry = { org: string; role: string; period: string; logo?: string; invertOnLight?: boolean; summary?: string; points?: string[] };
// Leave empty if you have no formal employment; use `freelance` instead.
export const experience: TimelineEntry[] = [
  { org: "Freelance Developer", 
    role: "Full-Stack Developer", 
    period: "2025 – Present", 
    logo: "/logos/logo.png", 
    invertOnLight: true,
    summary: "I'm a freelance full-stack web developer focused on building practical, user-friendly, and responsive web applications and websites. I work with modern technologies such as React, Next.js, Node.js, TypeScript, PHP, and SQL, with an interest in AI integration and workflow automation. I enjoy turning ideas into functional digital solutions, whether for businesses, personal projects, or organizational needs. Projects I've worked on:", 
    points: ["SSC Management System – A role-based student organization management system featuring officer management, announcements, events, task monitoring, document management, permit requests, elections, and student concerns.", 
      "SariSari Buddy – A point-of-sale and sales-tracking application designed for small sari-sari stores, with inventory management, product tracking, and daily sales summaries.", 
      "HRMS Employee Engagement System – A web-based system focused on employee engagement, HR processes, and organizational management.", 
      "Personal Portfolio – A developer portfolio showcasing technical skills, experience, projects, and certifications."] },
];
export const education: TimelineEntry[] = [
  {
    org: "Bestlink College of the Philippines",
    role: "Bachelor of Science in Information Systems",
    period: "2023 - 2026",
    logo: "/logos/bcp-logo.png",
    points: [
      "Served as Lead Programmer for the academic thesis project.",
      "Participated in the design and development of web-based information systems.",
      "Applied knowledge of database management, software development, and systems analysis.",
      "Collaborated with team members in system planning, implementation, and documentation.",
    ],
  },
];

export type Project = {
  slug: string; // URL: /projects/<slug> (lowercase, hyphens, unique)
  name: string;
  description: string;
  image: string; // card cover
  tech: string[]; // chips on the card and the "Tech stack" section
  live?: string;
  repo?: string;
  featured?: boolean;
  role?: string;
  year?: string;
  status?: string;
  screenshots: Screenshot[]; // empty = the cover image is shown alone
  overview: string[]; // one string per paragraph
  features: string[];
};
export const projects: Project[] = [
  {
    slug: "supreme-student-council-system",
    name: "Supreme Student Council Management System",
    description:
      "A web-based management system designed to streamline the administrative operations, activities, and organizational workflows of the Supreme Student Council.",
    image: "/projects/ssc.png",
    tech: ["PHP", "JavaScript", "MySQL", "XAMPP"],
    live: "https://sdm.bcp-sms.com/",
    repo: "https://github.com/xAndr1e/ssc",
    featured: true,
    screenshots: [],
    overview: [
      "The Supreme Student Council Management System (SSC) is an academic thesis project developed to digitize and streamline the administrative operations of the Supreme Student Council at Bestlink College of the Philippines Bulacan Campus.",
      "The system provides a centralized platform for managing student council officers, organizational activities, announcements, documents, permits, and student concerns.",
      "As the Lead Programmer, I was responsible for implementing the system's core functionalities, developing backend and frontend features, and coordinating with the Scrum Master to clarify business requirements.",
    ],
    features: [
      "User Management – Manage system accounts, roles, and access permissions.",
      "Officer Directory – Maintain student council officer records and organizational information.",
      "Event Management – Organize and manage council events and activities.",
      "Announcement Management – Publish and manage important announcements.",
      "Task Management – Assign, organize, and monitor organizational tasks.",
      "Document Management – Centralize and manage council-related documents.",
      "Permit Requests – Handle and monitor submitted permit requests.",
      "Student Concerns – Manage and track student-submitted concerns.",
      "Duty Monitoring – Monitor officer duties and responsibilities.",
      "Role-Based Access Control – Separate system access and functionality based on user roles.",
    ],
  },
  {
    slug: "sarisari-buddy",
    name: "SariSari Buddy",
    description:
      "A web-based store management application designed to simplify product tracking, sales recording, and inventory management for small sari-sari store owners.",
    image: "/projects/sarisaribuddy.png",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "Supabase", "Vercel"],
    live: "",
    repo: "https://github.com/xAndr1e/sarisari-buddy",
    featured: true,
    screenshots: [],
    overview: [
      "SariSari Buddy is a personal software project designed to help small sari-sari store owners manage their daily store operations without relying on manual calculations and handwritten records.",
      "The application focuses on making everyday transactions easier through a simple interface for recording sales, tracking products, and monitoring inventory.",
      "The project is currently under development, with an emphasis on building a practical and accessible management tool for small business owners.",
    ],
    features: [
      "Product Management – Add, update, and manage products with customizable prices and stock quantities.",
      "Quick Sales Recording – Record transactions through an accessible product-based interface.",
      "Automatic Stock Tracking – Automatically deduct product quantities when sales are recorded.",
      "Daily Sales Summary – Review accumulated sales and transaction totals.",
      "End-of-Day Summary – Close the day's transactions and review daily sales performance.",
      "Custom Product Pricing – Support flexible pricing for products.",
      "Inventory Monitoring – Keep track of available product quantities.",
      "Simple User Interface – Provide an accessible and straightforward experience for store owners.",
    ],
  },
  {
    slug: "coffee-dev",
    name: "Coffee.Dev",
    description:
      "A web-based platform concept for coffee enthusiasts to discover coffee experiences, share reviews, and explore community recommendations.",
    image: "/projects/coffee.dev/coffee.dev.png",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "Supabase", "Vercel"],
    live: "https://coffee-dev-rho.vercel.app/",
    repo: "https://github.com/xAndr1e/coffee.dev",
    featured: true,
    screenshots: [{src: "/projects/coffee.dev/cd1.png", alt: "Coffee.Dev - Login Page"},
      {src: "/projects/coffee.dev/cd2.png", alt: "Coffee.Dev - Overview Page"},
      {src: "/projects/coffee.dev/cd3.png", alt: "Coffee.Dev - Transaction Page"},
      {src: "/projects/coffee.dev/cd4.png", alt: "Coffee.Dev - Menu Page"},
      {src: "/projects/coffee.dev/cd5.png", alt: "Coffee.Dev - Orders Page"},
    ],
    overview: [
      "Coffee.Dev is a web development project centered around creating a digital space for coffee enthusiasts to explore and share their coffee experiences.",
      "The platform concept focuses on user engagement, coffee discovery, and community-driven recommendations through a modern and responsive web interface.",
      "Built using Next.js and TypeScript, the project demonstrates my experience working with modern frontend technologies, reusable components, and responsive web design.",
    ],
    features: [
      "Coffee Discovery – Explore coffee-related content and experiences.",
      "Community Reviews – Share opinions and experiences about coffee.",
      "Recommendations – Discover coffee recommendations from other enthusiasts.",
      "Responsive Interface – Provide a consistent browsing experience across different screen sizes.",
      "Reusable Components – Maintain a modular and maintainable frontend structure.",
      "Modern Web Architecture – Utilize Next.js and TypeScript for application development.",
    ],
  },
  {
    slug: "school-directress-management-system",
    name: "School Directress Management System",
    description:
      "An academic web-based management system developed to support the administrative operations and information management of a school directress.",
    image: "/projects/sdm/sdm.png",
    tech: ["PHP", "JavaScript", "MySQL", "XAMPP"],
    live: "",
    repo: "https://github.com/xAndr1e/sms",
    featured: true,
    screenshots: [{src: "/projects/sdm/sdm1.png", alt: "School Directress Management System - Dashboard"}, 
      {src: "/projects/sdm/sdm2.png", alt: "School Directress Management System - User Profile"}, 
      {src: "/projects/sdm/sdm3.png", alt: "School Directress Management System - Department Management"}, 
      {src: "/projects/sdm/sdm4.png", alt: "School Directress Management System - Approval and Decision"}, 
      {src: "/projects/sdm/sdm5.png", alt: "School Directress Management System - Communications and Announcements"}, 
      {src: "/projects/sdm/sdm6.png", alt: "School Directress Management System - Reports and Analytics"},
      {src: "/projects/sdm/sdm7.png", alt: "School Directress Management System - Concern and Issue Tracking"}, 
      {src: "/projects/sdm/sdm8.png", alt: "School Directress Management System - Student Monitoring"},],
    overview: [
      "The School Directress Management System is an academic software project developed to provide a centralized digital platform for supporting school administrative operations.",
      "The project involved working with PHP, JavaScript, and MySQL to develop a web-based application and handle its backend functionality.",
      "During development, I also worked on debugging and troubleshooting application issues by inspecting backend errors and browser network activity.",
    ],
    features: [
      "Web-Based Management – Provide a centralized platform for school-related administrative operations.",
      "Database Integration – Store and manage application data using MySQL.",
      "Backend Processing – Handle server-side operations using PHP.",
      "Interactive Interface – Implement client-side functionality using JavaScript.",
      "Application Debugging – Identify and troubleshoot backend and network-related errors.",
    ],
  },
  { slug: "personal-portfolio", 
    name: "Personal Portfolio Version 1.0", 
    description: "A web-based system for managing human resources in an organization.", 
    image: "/projects/portfolio/portfolio.png", 
    tech: ["Next.js", "TypeScript", "Tailwind CSS","Vercel"], 
    screenshots: [], 
    overview: ["PLACEHOLDER overview"], 
    features: ["PLACEHOLDER features"]
  },
];

export const FEATURED_COUNT = 4; // the rest sit behind "View all projects"

export type Certification = { name: string; issuer: string; date: string; image: string; credentialId?: string; verifyUrl?: string };
export const certifications: Certification[] = [
  { name: "PLACEHOLDER Certification", issuer: "Issuer", date: "Month YYYY", image: "/certificates/placeholder.png" },
];
