"use client";
import { Bot, X } from "lucide-react";
import { useState } from "react";

export default function ChatbotPreview() {
  const [open, setOpen] = useState(false);
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div role="dialog" aria-label="Portfolio assistant" className="w-72 rounded-xl border border-line bg-surface p-4 shadow-lg">
          <div className="mb-2 flex items-center justify-between"><p className="font-medium">Portfolio assistant</p>
            <button onClick={() => setOpen(false)} aria-label="Close" className="text-muted hover:text-fg"><X size={16} /></button></div>
          <p className="text-sm text-muted">The assistant is still in development. Soon you will be able to ask it about my skills, projects, experience and certifications.</p>
          <input disabled placeholder="Chat is not available yet" className="mt-3 w-full rounded-md border border-line bg-bg px-3 py-2 text-sm opacity-60" />
        </div>
      )}
      <button onClick={() => setOpen(!open)} aria-expanded={open}
        className="flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2.5 text-sm hover:border-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent">
        <Bot size={16} /> Ask AI <span className="rounded bg-accent/15 px-1.5 py-0.5 text-xs text-accent">Coming soon</span>
      </button>
    </div>
  );
}
