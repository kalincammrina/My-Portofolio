import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, Download, Github, Linkedin, Menu, X } from "lucide-react";
import { person } from "../data/portfolio";

const links = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "credentials", label: "Credentials" },
  { id: "contact", label: "Contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.3 });

  useEffect(() => {
    const ids = ["home", ...links.map((link) => link.id)];

    const onScroll = () => {
      setScrolled(window.scrollY > 16);
      let current = "home";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 160) current = id;
      }
      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <motion.div
        style={{ scaleX: progress }}
        className="h-[2px] origin-left bg-gradient-to-r from-[var(--accent)] via-[var(--accent-2)] to-[var(--accent-3)]"
      />

      <div
        className={`transition-colors duration-500 ${
          scrolled
            ? "border-b border-[var(--border)] bg-[color-mix(in_oklab,var(--bg)_78%,transparent)] backdrop-blur-xl"
            : "border-b border-transparent"
        }`}
      >
        <div className="shell flex h-16 items-center justify-between gap-4 md:h-[4.5rem]">
          <a href="#home" className="group flex items-center gap-3" aria-label="Kalin Cammrina — home">
            <span
              className="grid size-9 place-items-center rounded-xl border border-[var(--border-strong)] font-display text-sm font-semibold text-[var(--text)] transition-colors duration-300 group-hover:border-[var(--accent-2)]"
              style={{
                background: "linear-gradient(140deg, color-mix(in oklab, var(--accent) 24%, transparent), transparent)",
              }}
            >
              KC
            </span>
            <span className="hidden leading-tight sm:block">
              <span className="block text-[1rem] font-medium tracking-tight">Kalin Cammrina</span>
              <span className="block font-mono text-[0.7rem] uppercase tracking-[0.18em] text-[var(--muted)]">
                CS Engineering
              </span>
            </span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {links.map((link) => {
              const isActive = active === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative rounded-lg px-3 py-2 text-[1.06rem] transition-colors duration-200 ${
                    isActive ? "text-[var(--text)]" : "text-[var(--muted)] hover:text-[var(--text)]"
                  }`}
                >
                  {link.label}
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-x-2 -bottom-[1px] h-[2px] rounded-full bg-[var(--accent-2)]"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  ) : null}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="hidden items-center gap-1.5 rounded-lg bg-[var(--text)] px-3.5 py-2 text-[0.98rem] font-medium text-[var(--bg)] transition-transform duration-300 hover:-translate-y-0.5 md:inline-flex"
            >
              Let&apos;s talk
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="grid size-10 place-items-center rounded-lg border border-[var(--border)] text-[var(--text)] lg:hidden"
            >
              {open ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </div>
      </div>

      {open ? (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden"
          >
            <div className="shell pt-3">
              <div className="card overflow-hidden p-3" style={{ background: "var(--bg-2)" }}>
                <nav aria-label="Mobile" className="flex flex-col">
                  {links.map((link, i) => (
                    <a
                      key={link.id}
                      href={`#${link.id}`}
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-between rounded-lg px-3 py-3 text-[1.06rem] text-[var(--text)] transition-colors hover:bg-[var(--surface-strong)]"
                    >
                      {link.label}
                      <span className="font-mono text-[0.65rem] text-[var(--muted)]">
                        0{i + 1}
                      </span>
                    </a>
                  ))}
                </nav>
                <div className="mt-2 flex items-center gap-2 border-t border-[var(--border)] pt-3">
                  <a
                    href={person.resumePath}
                    download
                    onClick={() => setOpen(false)}
                    className="btn btn-primary flex-1 text-[0.8rem]"
                  >
                    <Download className="size-4" aria-hidden="true" /> Resume
                  </a>
                  <a
                    href={person.github}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label="GitHub"
                    className="btn btn-ghost size-11 p-0"
                  >
                    <Github className="size-4" />
                  </a>
                  <a
                    href={person.linkedin}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label="LinkedIn"
                    className="btn btn-ghost size-11 p-0"
                  >
                    <Linkedin className="size-4" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        ) : null}
    </header>
  );
}
