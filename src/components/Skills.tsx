import { skillGroups } from "../data/portfolio";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

export default function Skills() {
  return (
    <section id="skills" className="section relative">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, var(--border-strong), transparent)" }}
      />
      <div className="shell">
        <SectionHeader
          eyebrow="02 — Skills"
          title={
            <>
              The stack I <span className="gradient-text">work with</span>.
            </>
          }
          description="Five categories, drawn straight from coursework, certifications and shipped prototypes. No percentages — each skill is labelled with where it comes from."
        />

        <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-6">
          {skillGroups.map((group, index) => {
            const GroupIcon = group.icon;
            const wide = group.id === "databases" || group.id === "tools";
            return (
              <Reveal
                key={group.id}
                delay={index * 0.05}
                className={wide ? "md:col-span-2 xl:col-span-3" : "xl:col-span-2"}
              >
                <article className={`card card-hover group h-full ${wide ? "p-7 sm:p-8" : "p-6"}`}>
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className="grid size-10 place-items-center rounded-xl border border-[var(--border)] text-[var(--accent-2)] transition-colors duration-300 group-hover:border-[var(--accent-2)]"
                      style={{ background: "color-mix(in oklab, var(--accent) 10%, transparent)" }}
                    >
                      <GroupIcon className="size-[1.1rem]" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[0.6rem] text-[var(--muted)]">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className={`mt-5 font-display tracking-tight ${wide ? "text-xl sm:text-2xl" : "text-lg"}`}>
                    {group.title}
                  </h3>
                  <p
                    className={`mt-1.5 leading-relaxed text-[var(--muted)] ${
                      wide ? "max-w-md text-[0.86rem]" : "text-[0.82rem]"
                    }`}
                  >
                    {group.blurb}
                  </p>

                  <ul
                    className={
                      wide
                        ? "mt-6 grid gap-x-6 gap-y-4 border-t border-[var(--border)] pt-6 sm:grid-cols-2"
                        : "mt-5 space-y-2.5 border-t border-[var(--border)] pt-5"
                    }
                  >
                    {group.skills.map((skill) => {
                      const Icon = skill.icon;
                      return (
                        <li key={skill.name} className="flex items-start gap-3">
                          <Icon
                            className="mt-[0.15rem] size-3.5 shrink-0 text-[var(--muted)] transition-colors duration-300 group-hover:text-[var(--accent-2)]"
                            aria-hidden="true"
                          />
                          <div className="min-w-0 flex-1">
                            <div className="flex items-baseline gap-2">
                              <span
                                className={`leading-snug text-[var(--text)] ${
                                  wide ? "text-[0.92rem]" : "text-[0.845rem]"
                                }`}
                              >
                                {skill.name}
                              </span>
                              {skill.tag ? (
                                <span className="font-mono text-[0.52rem] uppercase tracking-[0.12em] text-[var(--accent-2)]">
                                  {skill.tag}
                                </span>
                              ) : null}
                            </div>
                            <p
                              className={`mt-0.5 leading-relaxed text-[var(--muted)] ${
                                wide ? "text-[0.78rem]" : "text-[0.735rem]"
                              }`}
                            >
                              {skill.note}
                            </p>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.05} className="mt-4">
          <p className="rounded-xl border border-dashed border-[var(--border)] px-5 py-4 text-center font-mono text-[0.62rem] uppercase leading-relaxed tracking-[0.16em] text-[var(--muted)]">
            Proficiency is stated by context — course, certification or project — never as an invented
            percentage.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
