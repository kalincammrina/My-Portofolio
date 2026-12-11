import { Activity, ArrowUpRight, Compass, Languages, Target } from "lucide-react";
import {
  credentials,
  education,
  experiences,
  languages,
  marqueeItems,
  person,
} from "../data/portfolio";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

const expectedGraduation = education.period.split("—").pop()?.trim() ?? education.period;

const quickFacts = [
  { value: expectedGraduation, label: "Expected graduation" },
  { value: String(experiences.length).padStart(2, "0"), label: "Internships & traineeships" },
  { value: String(credentials.length).padStart(2, "0"), label: "Certifications" },
  { value: education.cgpa, label: `CGPA / ${education.cgpaMax}` },
];

const rightNow = [
  { label: "building", value: "AI-enhanced interfaces, Django components and small data tools" },
  { label: "exploring", value: "Cloud fundamentals, Linux administration and Power BI reporting" },
  { label: "based in", value: person.location },
];

export default function About() {
  return (
    <section id="about" className="section relative">
      <div className="shell">
        <SectionHeader
          eyebrow="01 — About"
          title={
            <>
              Curious by default.
              <br />
              Practical <span className="gradient-text">by habit</span>.
            </>
          }
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-7">
            <div className="flex h-full flex-col">
              <p className="text-lg leading-relaxed text-[var(--text)] sm:text-xl">
                I&apos;m a third-year Computer Science Engineering student at KPR Institute of Engineering
                and Technology, interested in the space where software development, cloud platforms and
                data meet.
              </p>
              <p className="mt-6 text-[0.95rem] leading-relaxed text-[var(--muted)]">
                I learn by building — picking up new tools, working out how the pieces of a system fit
                together, and turning the idea into something that actually runs. Most of the week goes
                into AI-flavoured interfaces, Django components, and a Linux box I keep breaking on
                purpose, because that is the only way the RHCSA material ever stuck.
              </p>
              <p className="mt-4 text-[0.95rem] leading-relaxed text-[var(--muted)]">
                What I have shipped is small but honest: a mentor–learner prototype, a hackathon build that
                clawed its way into a national final, and a dashboard that replaced a spreadsheet nobody
                wanted to open. I&apos;m currently looking for opportunities where I can contribute, learn
                from experienced teams, and grow as a software or cloud-focused engineer.
              </p>

              <a
                href="#contact"
                className="group mt-8 inline-flex w-fit items-center gap-2 border-b border-[var(--border-strong)] pb-1.5 text-[0.9rem] font-medium text-[var(--text)] transition-colors hover:border-[var(--accent-2)] hover:text-[var(--accent-2)]"
              >
                Let&apos;s connect
                <ArrowUpRight
                  className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </Reveal>

          <div className="lg:col-span-5">
            <div className="grid grid-cols-2 gap-3">
              {quickFacts.map((fact, index) => (
                <Reveal key={fact.label} delay={index * 0.05}>
                  <div className="card h-full p-5">
                    <p className="font-display text-[1.75rem] font-semibold leading-none tracking-tight">
                      {fact.value}
                    </p>
                    <p className="mt-2.5 font-mono text-[0.56rem] uppercase leading-relaxed tracking-[0.14em] text-[var(--muted)]">
                      {fact.label}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.08} className="mt-3">
              <div className="card p-5 sm:p-6">
                <p className="flex items-center gap-2 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-[var(--muted)]">
                  <Activity className="size-3.5 text-[var(--accent-2)]" aria-hidden="true" />
                  Right now
                </p>

                <dl className="mt-4 divide-y divide-[var(--border)]">
                  {rightNow.map((item) => (
                    <div
                      key={item.label}
                      className="grid grid-cols-[4.75rem_1fr] items-baseline gap-3 py-3 first:pt-0 last:pb-0"
                    >
                      <dt className="font-mono text-[0.58rem] uppercase tracking-[0.12em] text-[var(--accent-2)]">
                        {item.label}
                      </dt>
                      <dd className="text-[0.85rem] leading-relaxed text-[var(--text)]">{item.value}</dd>
                    </div>
                  ))}
                </dl>

              </div>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.05} className="mt-4">
          <div className="card flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:gap-8 sm:p-7">
            <div className="flex items-center gap-3 sm:w-44 sm:shrink-0">
              <span className="grid size-9 place-items-center rounded-lg border border-[var(--border)] text-[var(--accent-2)]">
                <Languages className="size-4" aria-hidden="true" />
              </span>
              <p className="font-mono text-[0.6rem] uppercase leading-relaxed tracking-[0.14em] text-[var(--muted)]">
                Languages
              </p>
            </div>
            <ul className="flex flex-wrap gap-2">
              {languages.map((language) => (
                <li key={language.name} className="chip">
                  {language.name}
                  <span className="text-[var(--muted)] opacity-70">· {language.level}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.05} className="mt-4">
          <div className="flex flex-col gap-5 rounded-2xl border border-[var(--border)] px-5 py-5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3 sm:w-56 sm:shrink-0">
              <span className="grid size-9 place-items-center rounded-lg border border-[var(--border)] text-[var(--accent-2)]">
                <Compass className="size-4" aria-hidden="true" />
              </span>
              <p className="font-mono text-[0.6rem] uppercase leading-relaxed tracking-[0.14em] text-[var(--muted)]">
                Focus areas
              </p>
            </div>
            <div className="marquee-mask relative w-full overflow-hidden">
              <div className="marquee-track gap-2">
                {[...marqueeItems, ...marqueeItems].map((item, index) => (
                  <span key={`${item}-${index}`} className="chip">
                    <Target className="size-2.5 opacity-60" aria-hidden="true" />
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
