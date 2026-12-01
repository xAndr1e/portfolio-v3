import Image from "next/image";
import type { TimelineEntry } from "@/data/portfolio";

export default function Timeline({ entries }: { entries: TimelineEntry[] }) {
  return (
    <ol className="relative space-y-6 border-l border-line pl-8">
      {entries.map((e) => (
        <li key={e.org + e.period} className="relative">
          <span className="absolute -left-[3.25rem] top-0 grid size-10 place-items-center overflow-hidden rounded-full border border-line bg-surface in-data-[theme=light]:border-transparent in-data-[theme=light]:bg-bg">
            {e.logo ? <Image src={e.logo} alt="" width={28} height={28} className={e.invertOnLight ? "in-data-[theme=light]:invert" : undefined} /> : <span className="text-xs">{e.org[0]}</span>}
          </span>
          <article className="rounded-xl border border-line bg-surface p-5">
            <header className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <div><h3 className="font-medium">{e.org}</h3><p className="text-sm text-muted">{e.role}</p></div>
              <p className="text-sm text-muted">{e.period}</p>
            </header>
            {e.summary && <p className="mt-3 text-sm text-muted">{e.summary}</p>}
            {e.points && <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted">{e.points.map((p) => <li key={p}>{p}</li>)}</ul>}
          </article>
        </li>
      ))}
    </ol>
  );
}