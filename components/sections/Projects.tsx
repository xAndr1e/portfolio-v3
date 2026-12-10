"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import Section from "@/components/ui/Section";
import { projects, FEATURED_COUNT } from "@/data/portfolio";

export default function Projects() {
  const [all, setAll] = useState(false);
  const shown = all ? projects : projects.slice(0, FEATURED_COUNT);
  return (
    <Section id="projects" title="Projects">
      <ul className="grid gap-5 sm:grid-cols-2">
        {shown.map((p) => (
          <li key={p.slug} className="group relative flex flex-col overflow-hidden rounded-xl border border-line bg-surface focus-within:border-accent">
            <div className="aspect-video overflow-hidden border-b border-line">
              <Image src={p.image} alt={`${p.name} preview`} width={640} height={360} className="size-full object-cover transition-transform duration-300 group-hover:scale-105" />
            </div>
            <div className="flex flex-1 flex-col gap-3 p-4">
              <h3 className="font-medium">
                {/* stretched link: the whole card opens the project page */}
                <Link href={`/projects/${p.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none">{p.name}</Link>
              </h3>
              <p className="text-sm text-muted">{p.description}</p>
              <ul className="flex flex-wrap gap-1.5">{p.tech.map((t) => <li key={t} className="rounded border border-line px-2 py-0.5 text-xs text-muted">{t}</li>)}</ul>
              <div className="relative z-10 mt-auto flex gap-2 pt-1 text-sm">
                {p.live && <a href={p.live} className="inline-flex items-center gap-1.5 rounded-md bg-white px-3 py-1.5 text-black in-data-[theme=light]:bg-black in-data-[theme=light]:text-white"><ExternalLink size={14} /> Live site</a>}
                {p.repo && <a href={p.repo} className="inline-flex items-center gap-1.5 rounded-md border border-line px-3 py-1.5 hover:border-accent"><FaGithub size={14} /> Source</a>}
              </div>
            </div>
          </li>
        ))}
      </ul>
      {projects.length > FEATURED_COUNT && (
        <button onClick={() => setAll(!all)} className="mt-5 text-sm text-accent hover:underline">{all ? "Show fewer projects" : "View all projects"}</button>
      )}
    </Section>
  );
}
