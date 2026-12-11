import { ArrowUpRight, Briefcase, Sparkles } from "lucide-react";
import { experiences, person } from "../data/portfolio";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

export default function Experience() {
  return (
    <section id="experience" className="section relative">
      <div className="shell">
        <SectionHeader
          eyebrow="03 — Experience"
          title={
            <>
              The internships and <span className="gradient-text">traineeships</span> behind the work.
            </>
          }
          description="Internships and traineeships only — newest first, exactly as recorded on my resume."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute bottom-4 left-[7px] top-4 w-px"
                style={{ background: "linear-gradient(180deg, var(--accent-2), var(--border-strong) 55%, transparent)" }}
              />

              <ol className="space-y-4">
                {experiences.map((experience, index) => (
                  <Reveal as="li" key={`${experience.role}-${index}`} delay={index * 0.06} className="relative pl-8">
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-7 grid size-4 place-items-center rounded-full border border-[var(--accent-2)] bg-[var(--bg)]"
                    >
                      <span className="size-1.5 rounded-full bg-[var(--accent-2)]" />
                    </span>

                    <article className="card card-hover p-5 sm:p-6">
                      <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
                        <div>
                          <h3 className="font-display text-lg leading-snug tracking-tight">
                            {experience.role}
                          </h3>
                          <p className="mt-0.5 text-[0.82rem] text-[var(--muted)]">{experience.org}</p>
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="chip">{experience.type}</span>
                          <span className="font-mono text-[0.62rem] uppercase tracking-[0.12em] text-[var(--muted)]">
                            {experience.period}
                          </span>
                        </div>
                      </div>

                      <ul className="mt-4 space-y-2 border-t border-[var(--border)] pt-4">
                        {experience.points.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2.5 text-[0.835rem] leading-relaxed text-[var(--muted)]"
                          >
                            <span className="mt-[0.55rem] size-1 shrink-0 rounded-full bg-[var(--accent-2)]" aria-hidden="true" />
                            {point}
                          </li>
                        ))}
                      </ul>
                    </article>
                  </Reveal>
                ))}
              </ol>
            </div>
          </div>

          <div className="lg:col-span-4">
            <Reveal delay={0.1}>
              <div className="card p-6 sm:p-7">
                <span className="grid size-9 place-items-center rounded-lg border border-[var(--border)] text-[var(--accent-2)]">
                  <Briefcase className="size-4" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-lg leading-snug tracking-tight">
                  Student first, builder always
                </h3>
                <p className="mt-2 text-[0.83rem] leading-relaxed text-[var(--muted)]">
                  I&apos;m in the third year of a 2024–2028 degree. What is listed here is real: three
                  internships and traineeships across AI, UI/UX and full stack Python work, both academic
                  and industry-led.
                </p>

                <ul className="mt-5 space-y-3 border-t border-[var(--border)] pt-5">
                  {[
                    "Built AI-enhanced UI flows during a UI/UX internship",
                    "Integrated AI APIs into live interface flows",
                    "Built Django interface components",
                    "Took a prototype to a national final round",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[0.8rem] leading-relaxed">
                      <Sparkles className="mt-0.5 size-3 shrink-0 text-[var(--accent-2)]" aria-hidden="true" />
                      <span className="text-[var(--muted)]">{item}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={`mailto:${person.email}?subject=${encodeURIComponent("Internship opportunity")}`}
                  className="btn btn-ghost mt-6 w-full text-[0.8rem]"
                >
                  Talk about an internship
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
