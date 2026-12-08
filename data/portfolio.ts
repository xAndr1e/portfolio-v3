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

export type Project = { name: string; description: string; image: string; tech: string[]; live?: string; repo?: string; featured?: boolean };
export const projects: Project[] = [
  { name: "Supreme Student Council Management System", description: "An Academic web-based system for managing the operations and activities of the Supreme Student Council.", image: "/projects/ssc.png", tech: ["PHP", "JavaScript", "MySQL", "XAMPP"], live: "https://sdm.bcp-sms.com/", repo: "https://github.com/xAndr1e/ssc", featured: true },
  { name: "SariSari Buddy", description: "A web-based system for managing the operations and activities of SariSari stores.", image: "/projects/sarisaribuddy.png", tech: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "Supabase", "Vercel"], live: "", repo: "https://github.com/xAndr1e/sarisari-buddy", featured: true },
  { name: "Coffee.Dev", description: "A web-based platform for coffee enthusiasts to share their experiences, reviews, and recommendations.", image: "/projects/coffee.dev.png", tech: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "Supabase", "Vercel"], live: "https://coffee-dev-rho.vercel.app/", repo: "https://github.com/xAndr1e/coffee.dev", featured: true },
  { name: "School Directress Management System", description: "An Academic web-based system for managing the operations and activities of the School Directress.", image: "/projects/sdm.png", tech: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "Supabase", "Vercel"], live: "", repo: "https://github.com/xAndr1e/sms", featured: true }
];
export const FEATURED_COUNT = 4; // the rest sit behind "View all projects"

export type Certification = { name: string; issuer: string; date: string; image: string; credentialId?: string; verifyUrl?: string };
export const certifications: Certification[] = [
  { name: "PLACEHOLDER Certification", issuer: "Issuer", date: "Month YYYY", image: "/certificates/placeholder.png" },
];
