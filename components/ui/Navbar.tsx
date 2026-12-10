"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import ThemeToggle from "./ThemeToggle";

const links = [["home","Home"],["skills","Skills"],["experience","Work Experience"],["education","Education"],["projects","Projects"],["certifications","Certifications"]] as const;

export default function Navbar() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [active, setActive] = useState("home");

  useEffect(() => {
    if (!onHome) return;
    const obs = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" });
    links.forEach(([id]) => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, [onHome]);

  const current = onHome ? active : "projects"; // project pages highlight "Projects"
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-bg/85 backdrop-blur">
      <nav aria-label="Primary" className="mx-auto flex max-w-page items-center gap-2 px-5 py-3">
        <ul className="no-scrollbar flex flex-1 gap-1 overflow-x-auto text-sm">
          {links.map(([id, label]) => (
            <li key={id}><Link href={`/#${id}`} aria-current={current === id ? "true" : undefined}
              className={`block whitespace-nowrap rounded-md px-2.5 py-1.5 ${current === id ? "bg-surface text-fg" : "text-muted hover:text-fg"}`}>{label}</Link></li>
          ))}
        </ul>
        <ThemeToggle />
      </nav>
    </header>
  );
}
