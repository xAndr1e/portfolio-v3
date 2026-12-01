// Single source of truth. Replace every PLACEHOLDER with real info; add entries freely.
import type { IconType } from "react-icons";
import { SiNextdotjs, SiReact, SiTypescript, SiJavascript, SiTailwindcss, SiNodedotjs, SiExpress, SiPhp, SiMysql, SiSupabase, SiGit, SiGithub, SiHtml5, SiCss } from "react-icons/si";
export const profile = {
  name: "Andrie", // PLACEHOLDER
  title: "Full-Stack Developer",
  intro: "PLACEHOLDER: one or two sentences on what you build and how you approach it.",
  build: "PLACEHOLDER: the kinds of applications and solutions you build.",
  resume: "/resume.pdf",
  github: "https://github.com/xAndr1e",
  linkedin: "https://www.linkedin.com/in/a-elbambuena/",
  email: "andrie.elbambuena1221@gmail.com",
  siteUrl: "https://your-domain.com",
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
];

export type TimelineEntry = { org: string; role: string; period: string; logo?: string; invertOnLight?: boolean; summary?: string; points?: string[] };
// Leave empty if you have no formal employment; use `freelance` instead.
export const experience: TimelineEntry[] = [
  { org: "Freelance Developer", role: "Full-Stack Developer", period: "2025 – Present", logo: "/logos/logo.png", invertOnLight: true,
    summary: "Building responsive websites and functional web applications for businesses and personal projects.", points: ["Developed full-stack applications focused on business operations, management, and automation."] },
];
export const education: TimelineEntry[] = [
  { org: "Bestlink College of the Philippines", role: "Bachelor of Science in Information Systems", period: "2023 - 2026", logo: "/logos/bcp-logo.png",  points: ["Appointed as Lead Programmer for our Thesis Project"] },
];

export type Project = { name: string; description: string; image: string; tech: string[]; live?: string; repo?: string; featured?: boolean };
export const projects: Project[] = [
  { name: "PLACEHOLDER Project", description: "PLACEHOLDER description.", image: "/projects/placeholder.png", tech: ["Next.js", "TypeScript"], live: "", repo: "", featured: true },
];
export const FEATURED_COUNT = 4; // the rest sit behind "View all projects"

export type Certification = { name: string; issuer: string; date: string; image: string; credentialId?: string; verifyUrl?: string };
export const certifications: Certification[] = [
  { name: "PLACEHOLDER Certification", issuer: "Issuer", date: "Month YYYY", image: "/certificates/placeholder.png" },
];
