import { ArrowUpRight, GraduationCap, Rocket, Trophy } from "lucide-react";
import { achievements, credentials } from "../data/portfolio";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

const highlightIcons = [Trophy, Rocket, GraduationCap];

function ColumnHeading({ children, count }: { children: string; count?: string }) {
  return (
    <div className="flex items-center gap-4">
      <h3 className="font-mono text-[0.66rem] uppercase tracking-[0.2em] text-[var(--muted)]">
        {children}
      </h3>
      <span
        aria-hidden="true"
        className="h-px flex-1"
        style={{ background: "linear-gradient(90deg, var(--border-strong), transparent)" }}
      />
      {count ? <span className="font-mono text-[0.66rem] text-[var(--muted)]">{count}</span> : null}
    </div>
  );
}

export default function Credentials() {
  return (
    <section id="credentials" className="section relative">
      <div className="shell">
        <SectionHeader
          eyebrow="05 — Credentials"
          title={
            <>
              Every certificate I hold, <span className="gradient-text">on the record</span>.
            </>
          }
          description={`All ${credentials.length} certifications listed below are issued in my name — Red Hat, NPTEL and WhiteHat Jr — with the results they sit beside.`}
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <ColumnHeading count={`0${credentials.length}`}>Certifications &amp; courses</ColumnHeading>

            <ul className="mt-1 divide-y divide-[var(--border)]">
              {credentials.map((credential, index) => (
                <Reveal
                  as="li"
                  key={`${credential.title}-${index}`}
                  delay={index * 0.04}
                  className="group flex items-start gap-5 py-6"
                >
                  <span
                    className="grid size-12 shrink-0 place-items-center rounded-2xl border border-[var(--border)] font-mono text-[0.66rem] uppercase tracking-[0.08em] text-[var(--accent-2)] transition-colors duration-300 group-hover:border-[var(--accent-2)]"
                    style={{ background: "color-mix(in oklab, var(--accent) 9%, transparent)" }}
                    aria-hidden="true"
                  >
                    {credential.badge}
                  </span>

                  <div className="min-w-0 flex-1">
                    <h4 className="font-display text-[1.05rem] leading-snug tracking-tight sm:text-[1.12rem]">
                      {credential.title}
                    </h4>
                    <p className="mt-1.5 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-[var(--muted)]">
                      {credential.issuer} · {credential.short}
                    </p>
                  </div>

                  <ArrowUpRight
                    className="mt-1.5 size-4 shrink-0 text-[var(--border-strong)] transition-colors duration-300 group-hover:text-[var(--accent-2)]"
                    aria-hidden="true"
                  />
                </Reveal>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <ColumnHeading count={`0${achievements.length}`}>Outside the syllabus</ColumnHeading>
            <p className="mt-4 text-[0.85rem] leading-relaxed text-[var(--muted)]">
              Where the coursework actually got tested — hackathon rounds, a national final, and the one
              award that came from being stubborn about finishing courses.
            </p>

            <ul className="mt-5 space-y-3">
              {achievements.map((item, index) => {
                const Icon = highlightIcons[index % highlightIcons.length];
                return (
                  <Reveal as="li" key={item.title} delay={index * 0.06}>
                    <div
                      className="group flex items-start gap-4 rounded-2xl border border-[var(--border)] p-4 transition-colors duration-300 hover:border-[var(--border-strong)] sm:p-5"
                      style={{ background: "color-mix(in oklab, var(--surface) 55%, transparent)" }}
                    >
                      <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-[var(--border)] text-[var(--accent-2)]">
                        <Icon className="size-3.5" aria-hidden="true" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="font-display text-[0.98rem] leading-snug tracking-tight">
                          {item.title}
                        </p>
                        <p className="mt-1.5 text-[0.79rem] leading-relaxed text-[var(--muted)]">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </ul>

            <p className="mt-5 font-mono text-[0.58rem] uppercase leading-relaxed tracking-[0.14em] text-[var(--muted)]">
              Listed only where there is a certificate or a result to point at.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
