import { profile, closing } from "@/lib/data";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-content flex-col justify-between gap-6 px-5 py-12 sm:flex-row sm:items-end sm:px-8">
        <div className="max-w-sm">
          <p className="flex items-center gap-2.5 text-base font-semibold">
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-purple text-[13px] font-bold text-white">
              R
            </span>
            {profile.name}
          </p>
          <p className="mt-3 text-sm text-muted">{closing}</p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="transition hover:text-purple-hover">
            LinkedIn
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="transition hover:text-purple-hover">
            GitHub
          </a>
          <a href={`mailto:${profile.email}`} className="transition hover:text-purple-hover">
            E-mail
          </a>
          <span className="text-muted/60">© 2025 · Ituiutaba, MG</span>
        </div>
      </div>
    </footer>
  );
}
