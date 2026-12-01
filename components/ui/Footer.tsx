import { profile } from "@/data/portfolio";

export default async function Footer() {
  "use cache";
  const year = new Date().getFullYear();
  return (
    <footer className="mt-12 border-t border-line py-8 text-sm text-muted">
      <div className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-3 px-5">
        <p>© {year} {profile.name}. Thanks for visiting.</p>
        <p className="flex gap-4">
          <a className="hover:text-fg" href={profile.github}>GitHub</a>
          <a className="hover:text-fg" href={profile.linkedin}>LinkedIn</a>
          <a className="hover:text-fg" href={`mailto:${profile.email}`}>Email</a>
        </p>
      </div>
    </footer>
  );
}