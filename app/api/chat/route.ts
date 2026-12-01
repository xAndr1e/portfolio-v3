import { NextResponse } from "next/server";
import { CHAT_ENABLED, rateLimited, validateInput } from "@/lib/gemini";

export async function POST(req: Request) {
  if (!CHAT_ENABLED) return NextResponse.json({ error: "The assistant is not available yet." }, { status: 503 });
  const ip = req.headers.get("x-forwarded-for") ?? "unknown";
  if (rateLimited(ip)) return NextResponse.json({ error: "Too many requests." }, { status: 429 });
  const message = validateInput((await req.json().catch(() => ({}))).message);
  if (!message) return NextResponse.json({ error: "Invalid message." }, { status: 400 });
  // TODO: call Gemini with process.env.GEMINI_API_KEY and buildSystemPrompt() (server-side only).
  return NextResponse.json({ error: "Not implemented." }, { status: 501 });
}
