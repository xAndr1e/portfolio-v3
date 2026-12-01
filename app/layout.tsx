import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { profile } from "@/data/portfolio";
import "./globals.css";

const font = Geist({ subsets: ["latin"], variable: "--font-sans" });
export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: `${profile.name} | ${profile.title}`,
  description: profile.intro,
  openGraph: { title: `${profile.name} | ${profile.title}`, description: profile.intro, type: "website" },
  icons: {
    icon: "/logos/logo.png"
  },
};
// Runs before paint so the saved theme never flashes. Dark is the default.
const themeScript = `try{var t=localStorage.getItem("theme")||"dark";document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme="dark"}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning className={font.variable}>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body className="font-[family-name:var(--font-sans)]">{children}</body>
    </html>
  );
}
