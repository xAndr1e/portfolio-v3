import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";
import ChatbotPreview from "@/components/ui/ChatbotPreview";
import ScreenshotGallery from "@/components/ui/ScreenshotGallery";
import { projects } from "@/data/portfolio";

type Props = { params: Promise<{ slug: string }> };

// These pages are prerendered from generateStaticParams, so a blocking route costs nothing.
export const instant = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return p ? { title: p.name, description: p.description } : {};
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();

  const meta = [p.role, p.year, p.status].filter(Boolean).join(" · ");
  const shots = p.screenshots.length ? p.screenshots : [{ src: p.image, alt: `${p.name} preview` }];

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-page px-5 pb-8 pt-24">
        <Link href="/#projects" className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-fg">
          <ArrowLeft size={14} /> Back to projects
        </Link>

        <header className="mt-6 space-y-3">
          <h1 className="text-3xl font-semibold tracking-tight">{p.name}</h1>
          {meta && <p className="text-sm text-muted">{meta}</p>}
          <p className="text-muted">{p.description}</p>
          <div className="flex gap-2 pt-1 text-sm">
            {p.live && <a href={p.live} className="inline-flex items-center gap-1.5 rounded-md bg-white px-3 py-1.5 text-black in-data-[theme=light]:bg-black in-data-[theme=light]:text-white"><ExternalLink size={14} /> Live site</a>}
            {p.repo && <a href={p.repo} className="inline-flex items-center gap-1.5 rounded-md border border-line px-3 py-1.5 hover:border-accent"><FaGithub size={14} /> Source</a>}
          </div>
        </header>

        <div className="mt-8"><ScreenshotGallery shots={shots} /></div>

        {p.overview.length > 0 && (
          <section aria-labelledby="overview" className="mt-10 space-y-3">
            <h2 id="overview" className="text-xl font-semibold">Overview</h2>
            {p.overview.map((para, i) => <p key={i} className="text-muted">{para}</p>)}
          </section>
        )}

        {p.features.length > 0 && (
          <section aria-labelledby="features" className="mt-10">
            <h2 id="features" className="mb-3 text-xl font-semibold">Features</h2>
            <ul className="list-disc space-y-1.5 pl-5 text-muted">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
          </section>
        )}

        <section aria-labelledby="stack" className="mt-10">
          <h2 id="stack" className="mb-3 text-xl font-semibold">Tech stack</h2>
          <ul className="flex flex-wrap gap-2">
            {p.tech.map((t) => <li key={t} className="rounded-md border border-line bg-surface px-2.5 py-1 text-sm text-muted">{t}</li>)}
          </ul>
        </section>
      </main>
      <Footer />
      <ChatbotPreview />
    </>
  );
}