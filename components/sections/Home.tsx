import { Download, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { profile } from "@/data/portfolio";

const btn = "inline-flex items-center gap-2 rounded-md border border-line px-3 py-2 text-sm hover:border-accent";

export default function Home() {
  return (
    <section id="home" className="grid items-center gap-8 py-12 md:grid-cols-[1.2fr_1fr]">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Hi, I&apos;m {profile.name}.</h1>
        <p className="mt-1 text-lg text-fg">{profile.title}</p>
        <p className="mt-4 text-muted">{profile.intro}</p>
        <p className="mt-2 text-muted">{profile.build}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          <a href={profile.resume} download className={`${btn} bg-white text-black`}><Download size={16} /> Download resume</a>
          <a href={profile.github} className={btn} aria-label="GitHub"><FaGithub size={16} /></a>
          <a href={profile.linkedin} className={btn} aria-label="LinkedIn"><FaLinkedin size={16} /></a>
          <a href={`mailto:${profile.email}`} className={btn} aria-label="Email"><Mail size={16} /></a>
        </div>
      </div>
      <div aria-hidden className="rounded-xl border border-line bg-surface font-mono text-xs shadow-sm">
        <div className="flex gap-1.5 border-b border-line px-3 py-2"><i className="size-2.5 rounded-full bg-muted/40" /><i className="size-2.5 rounded-full bg-muted/40" /><i className="size-2.5 rounded-full bg-muted/40" /></div>
        <pre className="overflow-x-auto p-4 leading-relaxed text-muted">{`const developer = {
  role: "${profile.title}",
  stack: ["Next.js", "TypeScript",
          "Tailwind", "Supabase"],
  building: "things that ship",
};`}</pre>
      </div>
    </section>
  );
}