import { ArrowUp } from "lucide-react";
import { person } from "../data/portfolio";

export default function Footer() {
  return (
    <footer className="relative border-t border-[var(--border)] pb-6 pt-8">
      <div className="shell">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-[var(--muted)]">
            © {new Date().getFullYear()} {person.fullName}
          </p>
          <p className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-[var(--muted)]">
            React · TypeScript · Tailwind · Framer Motion
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-1.5 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-[var(--muted)] transition-colors hover:text-[var(--accent-2)]"
          >
            Back to top
            <ArrowUp className="size-3" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
