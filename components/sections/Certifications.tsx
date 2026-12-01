"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import Section from "@/components/ui/Section";
import { certifications } from "@/data/portfolio";

export default function Certifications() {
  const [open, setOpen] = useState<string | null>(null);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  return (
    <Section id="certifications" title="Certifications">
      <ul className="space-y-5">
        {certifications.map((c) => (
          <li key={c.name} className="grid gap-4 rounded-xl border border-line bg-surface p-5 md:grid-cols-2">
            <div className="space-y-1">
              <h3 className="font-medium">{c.name}</h3>
              <p className="text-sm text-muted">{c.issuer}</p>
              <p className="text-sm text-muted">{c.date}</p>
              {c.credentialId && <p className="text-sm text-muted">Credential ID: {c.credentialId}</p>}
              {c.verifyUrl && <a href={c.verifyUrl} className="inline-block pt-2 text-sm text-accent hover:underline">Verify credential</a>}
            </div>
            <button onClick={() => setOpen(c.image)} aria-label={`Enlarge ${c.name} certificate`}
              className="grid place-items-center rounded-lg border border-line bg-white p-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent">
              <Image src={c.image} alt={`${c.name} certificate`} width={600} height={420} className="h-auto max-h-64 w-full object-contain" />
            </button>
          </li>
        ))}
      </ul>
      {open && (
        <div role="dialog" aria-modal="true" aria-label="Certificate preview" onClick={() => setOpen(null)}
          className="fixed inset-0 z-50 grid place-items-center bg-black/80 p-4">
          <Image src={open} alt="Certificate enlarged" width={1600} height={1200} className="max-h-[90vh] w-auto rounded bg-white object-contain" />
        </div>
      )}
    </Section>
  );
}
