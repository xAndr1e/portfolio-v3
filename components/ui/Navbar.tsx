"use client";
import { useEffect, useState } from "react";
import ThemeToggle from "./ThemeToggle";

const links = [["home","Home"],["skills","Skills"],["experience","Work Experience"],["education","Education"],["projects","Projects"],["certifications","Certifications"]] as const;

export default function Navbar() {
  const [active, setActive] = useState("home");
  useEffect(() => {
    const obs = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" });
    links.forEach(([id]) => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-bg/85 backdrop-blur">
      <nav aria-label="Primary" className="mx-auto flex max-w-page items-center gap-2 px-5 py-3">
        <ul className="no-scrollbar flex flex-1 gap-1 overflow-x-auto text-sm">
          {links.map(([id, label]) => (
            <li key={id}><a href={`#${id}`} aria-current={active === id ? "true" : undefined}
              className={`block whitespace-nowrap rounded-md px-2.5 py-1.5 ${active === id ? "bg-surface text-fg" : "text-muted hover:text-fg"}`}>{label}</a></li>
          ))}
        </ul>
        <ThemeToggle />
      </nav>
    </header>
  );
}
