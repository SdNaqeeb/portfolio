import { ArrowUp } from "lucide-react";
import { nav, site, socials } from "@/lib/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-white/[0.07] px-6 py-12 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
          <div>
            <p className="font-display text-xl font-bold tracking-[-0.03em]">
              {site.name}
            </p>
            <p className="mt-1.5 font-mono text-[11px] tracking-[0.14em] text-white/30 uppercase">
              {site.role} · {site.location}
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-6 gap-y-2">
            {nav.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                className="text-[13px] text-white/40 transition-colors hover:text-white"
              >
                {n.label}
              </a>
            ))}
            <a
              href={site.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[13px] text-white/40 transition-colors hover:text-white"
            >
              Résumé
            </a>
          </nav>
        </div>

        <div className="rule-fade my-9" />

        <div className="flex flex-col-reverse items-start justify-between gap-5 sm:flex-row sm:items-center">
          <p className="font-mono text-[11px] text-white/25">
            © {year} {site.name}. Built with Next.js & Framer Motion.
          </p>

          <div className="flex items-center gap-5">
            <a
              href={socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[11px] tracking-[0.14em] text-white/30 uppercase transition-colors hover:text-white"
            >
              GitHub
            </a>
            <a
              href={socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[11px] tracking-[0.14em] text-white/30 uppercase transition-colors hover:text-white"
            >
              LinkedIn
            </a>
            <a
              href="#top"
              aria-label="Back to top"
              className="grid h-9 w-9 place-items-center rounded-full border border-white/10 text-white/40 transition-colors hover:border-white/25 hover:text-white"
            >
              <ArrowUp size={15} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
