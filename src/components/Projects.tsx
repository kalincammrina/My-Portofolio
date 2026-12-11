import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Github, Layers, Sparkles } from "lucide-react";
import { person, projectFilters, projects, type Project } from "../data/portfolio";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

function ProjectArt({ project, index }: { project: Project; index: number }) {
  const gradientId = `art-gradient-${project.id}`;
  const glowId = `art-glow-${project.id}`;

  return (
    <div className="group/art relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[var(--border)]">
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            index === 0
              ? "radial-gradient(120% 120% at 20% 15%, color-mix(in oklab, var(--accent) 30%, transparent), transparent 62%), radial-gradient(100% 100% at 85% 90%, color-mix(in oklab, var(--accent-3) 30%, transparent), transparent 60%)"
              : "radial-gradient(120% 120% at 80% 20%, color-mix(in oklab, var(--accent-2) 26%, transparent), transparent 60%), radial-gradient(100% 100% at 10% 90%, color-mix(in oklab, var(--accent) 28%, transparent), transparent 62%)",
        }}
      />
      <svg aria-hidden="true" viewBox="0 0 400 300" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--accent-2)" stopOpacity="0.9" />
            <stop offset="100%" stopColor="var(--accent-3)" stopOpacity="0.15" />
          </linearGradient>
          <radialGradient id={glowId}>
            <stop offset="0%" stopColor="var(--accent-2)" stopOpacity="0.5" />
            <stop offset="100%" stopColor="var(--accent-2)" stopOpacity="0" />
          </radialGradient>
          <pattern id={`grid-${project.id}`} width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M28 0H0V28" fill="none" stroke="var(--border)" strokeWidth="0.6" />
          </pattern>
        </defs>

        <rect width="400" height="300" fill={`url(#grid-${project.id})`} opacity="0.55" />
        <circle cx="318" cy="52" r="86" fill={`url(#glowId)`} />

        <g fill="none" stroke={`url(#gradientId)`}>
          <circle cx="300" cy="86" r="46" strokeWidth="1" opacity="0.85" />
          <circle cx="300" cy="86" r="72" strokeWidth="0.8" opacity="0.5" strokeDasharray="3 6" />
          <circle cx="300" cy="86" r="100" strokeWidth="0.8" opacity="0.3" />
          <circle cx="300" cy="86" r="132" strokeWidth="0.6" opacity="0.18" />
        </g>

        <g stroke="var(--border-strong)" strokeWidth="1" opacity="0.7">
          <path d="M24 24h18M24 24v18" />
          <path d="M376 276h-18M376 276v-18" />
        </g>

        <g fill="var(--accent-2)" opacity="0.75">
          <circle cx="300" cy="40" r="2.4" />
          <circle cx="252" cy="118" r="1.8" />
          <circle cx="344" cy="140" r="1.6" />
        </g>

        <path
          d="M20 232 L88 232 L118 196 L166 250 L214 168 L268 214 L330 160"
          fill="none"
          stroke="var(--accent-2)"
          strokeWidth="1.2"
          strokeOpacity="0.45"
        />
      </svg>

      <span className="absolute left-5 top-4 font-mono text-[0.58rem] uppercase tracking-[0.2em] text-[var(--muted)]">
        {project.kind}
      </span>
      <span className="absolute bottom-4 left-5 font-display text-4xl font-semibold tracking-tight text-[var(--text)] sm:text-5xl">
        {project.monogram}
      </span>
      <span className="absolute bottom-5 right-5 rounded-full border border-[var(--border)] px-2.5 py-1 font-mono text-[0.55rem] uppercase tracking-[0.14em] text-[var(--muted)] backdrop-blur">
        0{index + 1}
      </span>
    </div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState("All");

  const visible = useMemo(
    () => (filter === "All" ? projects : projects.filter((project) => project.tags.includes(filter))),
    [filter],
  );

  return (
    <section id="projects" className="section relative">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-24 h-[26rem] w-[46rem] max-w-[95vw] -translate-x-1/2 rounded-full"
        style={{ background: "radial-gradient(circle, rgb(var(--glow) / 0.12), transparent 70%)", filter: "blur(60px)" }}
      />
      <div className="shell relative">
        <SectionHeader
          eyebrow="04 — Selected work"
          title={
            <>
              Prototypes built to <span className="gradient-text">answer questions</span>.
            </>
          }
          description="Two builds with real outcomes: one designed end to end, one taken to a national final. Everything listed here is documented on my resume — no borrowed work."
        />

        <Reveal delay={0.08} className="mt-9">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter projects by technology">
            <span className="mr-1 hidden font-mono text-[0.6rem] uppercase tracking-[0.16em] text-[var(--muted)] sm:inline">
              Filter
            </span>
            {projectFilters.map((item) => {
              const selected = filter === item;
              const count =
                item === "All" ? projects.length : projects.filter((p) => p.tags.includes(item)).length;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setFilter(item)}
                  aria-pressed={selected}
                  className={`rounded-full border px-3.5 py-1.5 font-mono text-[0.65rem] uppercase tracking-[0.1em] transition-all duration-300 ${
                    selected
                      ? "border-transparent bg-[var(--text)] text-[var(--bg)]"
                      : "border-[var(--border)] text-[var(--muted)] hover:border-[var(--accent-2)] hover:text-[var(--text)]"
                  }`}
                >
                  {item}
                  <span className={`ml-1.5 ${selected ? "opacity-50" : "opacity-40"}`}>{count}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-6 space-y-4">
          {visible.map((project) => {
              const originalIndex = projects.findIndex((item) => item.id === project.id);
              return (
                <motion.article
                  key={`${filter}-${project.id}`}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="card card-hover overflow-hidden"
                >
                  <div className="grid gap-0 lg:grid-cols-[0.92fr_1.08fr]">
                    <div className={`p-3 sm:p-4 ${originalIndex % 2 === 1 ? "lg:order-2" : ""}`}>
                      <ProjectArt project={project} index={originalIndex} />
                    </div>

                    <div className="flex flex-col gap-5 p-5 pb-7 sm:p-7 lg:p-8">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="chip border-[color-mix(in_oklab,var(--accent-2)_45%,var(--border))] text-[var(--accent-2)]">
                          <Sparkles className="size-2.5" aria-hidden="true" />
                          {project.status}
                        </span>
                        {project.tags.map((tag) => (
                          <span key={tag} className="chip">
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div>
                        <h3 className="font-display text-2xl tracking-tight sm:text-[1.7rem]">
                          {project.title}
                        </h3>
                        <p className="mt-2.5 text-[0.9rem] leading-relaxed text-[var(--muted)]">
                          {project.summary}
                        </p>
                      </div>

                      <ul className="space-y-2">
                        {project.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-2.5 text-[0.83rem] leading-relaxed">
                            <Check
                              className="mt-0.5 size-3.5 shrink-0 text-[var(--accent-2)]"
                              aria-hidden="true"
                            />
                            <span className="text-[var(--muted)]">{feature}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-4">
                        <ul className="flex flex-wrap gap-1.5" aria-label="Technologies used">
                          {project.tech.map((tech) => (
                            <li key={tech} className="chip">
                              {tech}
                            </li>
                          ))}
                        </ul>
                        {project.repo ? (
                          <a
                            href={project.repo}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="inline-flex items-center gap-1.5 text-[0.78rem] font-medium text-[var(--accent-2)] transition-opacity hover:opacity-75"
                          >
                            <Github className="size-3.5" aria-hidden="true" />
                            Explore GitHub
                            <ArrowUpRight className="size-3.5" aria-hidden="true" />
                          </a>
                        ) : (
                          <a
                            href={`mailto:${person.email}?subject=${encodeURIComponent(
                              `Question about ${project.title}`,
                            )}`}
                            className="inline-flex items-center gap-1.5 text-[0.78rem] font-medium text-[var(--accent-2)] transition-opacity hover:opacity-75"
                          >
                            Ask about this build
                            <ArrowUpRight className="size-3.5" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
        </div>

        <Reveal delay={0.05} className="mt-4">
          <div className="card flex flex-col items-start justify-between gap-4 p-5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <span className="grid size-9 place-items-center rounded-lg border border-[var(--border)] text-[var(--accent-2)]">
                <Layers className="size-4" aria-hidden="true" />
              </span>
              <p className="max-w-md text-[0.82rem] leading-relaxed text-[var(--muted)]">
                Source for prototypes and coursework lives on GitHub. Repositories are shared on request —
                several are academic submissions.
              </p>
            </div>
            <a
              href={person.github}
              target="_blank"
              rel="noreferrer noopener"
              className="btn btn-ghost shrink-0 text-[0.8rem]"
            >
              <Github className="size-4" aria-hidden="true" />
              github.com/kalincammrina
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
