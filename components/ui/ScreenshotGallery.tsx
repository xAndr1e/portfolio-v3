"use client";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import type { Screenshot } from "@/data/portfolio";

const navBtn = "rounded-md border border-line bg-surface p-2 text-muted hover:text-fg focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent";

export default function ScreenshotGallery({ shots }: { shots: Screenshot[] }) {
  const [i, setI] = useState(0);
  const [zoom, setZoom] = useState(false);
  const n = shots.length;
  const go = useCallback((d: number) => setI((v) => (v + d + n) % n), [n]);

  useEffect(() => {
    if (!zoom) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoom(false);
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "ArrowRight") go(1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [zoom, go]);

  if (!n) return null;
  const s = shots[i];
  return (
    <figure
      className="space-y-3"
      tabIndex={n > 1 ? 0 : undefined}
      aria-label="Project screenshots"
      onKeyDown={(e) => { if (e.key === "ArrowLeft") go(-1); if (e.key === "ArrowRight") go(1); }}
    >
      <button onClick={() => setZoom(true)} aria-label="Enlarge screenshot"
        className="block w-full cursor-zoom-in overflow-hidden rounded-xl border border-line bg-surface">
        <Image key={s.src} src={s.src} alt={s.alt} width={1600} height={1000} priority className="h-auto w-full" />
      </button>
      <div className="flex items-center justify-between gap-3">
        {n > 1 ? <span className="text-sm tabular-nums text-muted">{i + 1} / {n}</span> : <span />}
        {n > 1 && (
          <div className="flex gap-2">
            <button onClick={() => go(-1)} aria-label="Previous screenshot" className={navBtn}><ArrowLeft size={16} /></button>
            <button onClick={() => go(1)} aria-label="Next screenshot" className={navBtn}><ArrowRight size={16} /></button>
          </div>
        )}
      </div>
      {s.caption && <figcaption className="text-sm text-muted">{s.caption}</figcaption>}

      {zoom && (
        <div role="dialog" aria-modal="true" aria-label="Screenshot preview" onClick={() => setZoom(false)}
          className="fixed inset-0 z-[60] grid place-items-center bg-black/85 p-4">
          <Image src={s.src} alt={s.alt} width={2400} height={1500} onClick={(e) => e.stopPropagation()}
            className="max-h-[88vh] w-auto rounded-lg object-contain" />
          <button onClick={() => setZoom(false)} aria-label="Close" className={`${navBtn} absolute right-4 top-4`}><X size={16} /></button>
          {n > 1 && (
            <div className="absolute bottom-5 flex items-center gap-3" onClick={(e) => e.stopPropagation()}>
              <button onClick={() => go(-1)} aria-label="Previous screenshot" className={navBtn}><ArrowLeft size={16} /></button>
              <span className="text-sm tabular-nums text-white">{i + 1} / {n}</span>
              <button onClick={() => go(1)} aria-label="Next screenshot" className={navBtn}><ArrowRight size={16} /></button>
            </div>
          )}
        </div>
      )}
    </figure>
  );
}
