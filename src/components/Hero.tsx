import { motion } from "framer-motion";
import { ArrowUpRight, Download, Github, Linkedin, MapPin, Move3d } from "lucide-react";
import { metrics, person } from "../data/portfolio";
import HeroOrb from "../three/HeroOrb";
import TypingText from "./TypingText";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden pb-16 pt-28 md:pb-20 md:pt-32"
    >
      <div className="shell relative w-full">
        <div className="grid items-center gap-10 lg:grid-cols-[1.06fr_0.94fr] lg:gap-10">
          <motion.div initial="hidden" animate="show" transition={{ staggerChildren: 0.08 }}>
            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-2.5"
            >
              <span className="chip px-3 py-1.5 text-[var(--text)]">
                <span className="relative flex size-1.5">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-[var(--accent-2)] opacity-70" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-[var(--accent-2)]" />
                </span>
                Open to internships · 2026
              </span>
              <span className="chip px-3 py-1.5">
                <MapPin className="size-3 text-[var(--accent-2)]" aria-hidden="true" />
                {person.location}
              </span>
            </motion.div>

            <motion.p
              variants={fadeUp}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 font-mono text-[0.62rem] uppercase tracking-[0.24em] text-[var(--accent-2)]"
            >
              {person.role}
            </motion.p>

            <motion.h1
              variants={fadeUp}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 font-display text-[clamp(3.1rem,10.5vw,6.6rem)] font-semibold uppercase leading-[0.84] tracking-[-0.05em]"
            >
              <span className="block text-[var(--text)]">P Kalin</span>
              <span className="text-outline block">Cammrina</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 max-w-xl text-[0.95rem] leading-relaxed text-[var(--muted)]"
            >
              {person.intro}
            </motion.p>

            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 flex items-center gap-2 font-mono text-[0.78rem] text-[var(--muted)]"
            >
              <span className="text-[var(--accent-2)]" aria-hidden="true">
                ▸
              </span>
              <span className="sr-only">I build {person.typingPhrases.join(", ")}.</span>
              <span aria-hidden="true" className="flex min-w-0 items-baseline gap-1.5">
                <span>I build</span>
                <span className="text-[var(--text)]">
                  <TypingText phrases={person.typingPhrases} />
                </span>
              </span>
            </motion.div>

            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <a href="#projects" className="btn btn-primary group">
                Explore the work
                <ArrowUpRight
                  className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
              <a
                href={person.resumePath}
                download
                aria-label="Download resume"
                title="Download resume"
                className="btn btn-ghost group"
              >
                <Download
                  className="size-4 transition-transform duration-300 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
                Resume
              </a>
              <span className="ml-1 flex items-center gap-1">
                {[
                  { href: person.github, label: "GitHub profile", Icon: Github },
                  { href: person.linkedin, label: "LinkedIn profile", Icon: Linkedin },
                ].map(({ href, label, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={label}
                    className="grid size-9 place-items-center rounded-lg border border-[var(--border)] text-[var(--muted)] transition-colors hover:border-[var(--accent-2)] hover:text-[var(--accent-2)]"
                  >
                    <Icon className="size-[0.95rem]" aria-hidden="true" />
                  </a>
                ))}
              </span>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-[22rem] sm:max-w-[28rem] lg:max-w-[36rem]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[14%] rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgb(var(--glow) / 0.22), color-mix(in oklab, var(--accent-2) 12%, transparent) 48%, transparent 72%)",
                filter: "blur(26px)",
              }}
            />

            <div className="relative aspect-square w-full">
              <HeroOrb />
            </div>

            <p className="mt-2 flex items-center justify-center gap-2 font-mono text-[0.56rem] uppercase tracking-[0.16em] text-[var(--muted)]">
              <Move3d className="size-3 text-[var(--accent-2)]" aria-hidden="true" />
              Drag the globe · move the pointer
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-10 flex flex-col gap-6 border-t border-[var(--border)] pt-6 sm:flex-row sm:items-end sm:justify-between"
        >
          <dl className="grid grid-cols-2 gap-x-8 gap-y-4 sm:grid-cols-4 sm:gap-x-12">
            {metrics.map((metric) => (
              <div key={metric.label}>
                <dd className="font-display text-2xl font-semibold leading-none tracking-tight">
                  {metric.value}
                  <span className="ml-1 font-mono text-[0.6rem] font-normal text-[var(--muted)]">
                    {metric.suffix}
                  </span>
                </dd>
                <dt className="mt-2 font-mono text-[0.53rem] uppercase leading-relaxed tracking-[0.14em] text-[var(--muted)]">
                  {metric.label}
                </dt>
              </div>
            ))}
          </dl>

          <p className="max-w-[19rem] font-mono text-[0.58rem] uppercase leading-relaxed tracking-[0.14em] text-[var(--muted)]">
            Third-year CSE student · cloud, mobile and security · Trivandrum, India
          </p>
        </motion.div>
      </div>
    </section>
  );
}
