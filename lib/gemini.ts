import { profile, skills, projects, experience, education, certifications } from "@/data/portfolio";

// Future Gemini integration. Not wired to any UI yet.
export const CHAT_ENABLED = false;
export const MAX_INPUT = 500;

export function buildSystemPrompt() {
  const context = JSON.stringify({ profile, skills: skills.map((s) => s.name), projects, experience, education, certifications });
  return `You are the assistant on ${profile.name}'s portfolio. Answer only questions about their skills, projects, experience, education, certifications and contact links. Politely decline anything else. Use only this data and never invent facts:\n${context}`;
}

const hits = new Map<string, { n: number; t: number }>();
export function rateLimited(ip: string, max = 10, windowMs = 60_000) {
  const now = Date.now(), h = hits.get(ip);
  if (!h || now - h.t > windowMs) { hits.set(ip, { n: 1, t: now }); return false; }
  return ++h.n > max;
}
export function validateInput(v: unknown): string | null {
  if (typeof v !== "string") return null;
  const s = v.trim();
  return s && s.length <= MAX_INPUT ? s : null;
}
