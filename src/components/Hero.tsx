import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Cloud,
  Code2,
  Download,
  Github,
  Linkedin,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Terminal,
} from "lucide-react";
import { person } from "../data/portfolio";
import TypingText from "./TypingText";

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0 },
};

function CodeRow({ k, v, last }: { k: string; v: string; last?: boolean }) {
  return (
    <div className="pl-3">
      <span className="text-[var(--accent-3)]">{k}</span>
      <span className="text-[var(--muted)]">: </span>
      <span className="text-[var(--text)]">{v}</span>
      {last ? null : <span className="text-[var(--muted)]">,</span>}
    </div>
  );
}

function HeroVisual() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[21rem] sm:max-w-[27rem] lg:max-w-[32rem]">
      <div aria-hidden="true" className="orbit-halo absolute inset-[-12%] rounded-full" />

      <div aria-hidden="true" className="absolute inset-0 rounded-full border border-[var(--border)]" />
      <div
        aria-hidden="true"
        className="absolute inset-[7%] rounded-full border border-dashed border-[var(--border)] spin-slow"
      />
      <div aria-hidden="true" className="absolute inset-[18%] rounded-full border border-[var(--border)]" />

      <div aria-hidden="true" className="orbit-ring absolute inset-[2%] rounded-full spin-slow" />

      <div aria-hidden="true" className="absolute inset-[7%] spin-reverse">
        <span className="orbit-dot absolute left-1/2 top-0 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--accent-2)]" />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="absolute left-1/2 top-1/2 w-[82%] -translate-x-1/2 -translate-y-1/2"
      >
        <div
          className="overflow-hidden rounded-2xl border border-[var(--border-strong)] backdrop-blur-xl"
          style={{
            background: "color-mix(in oklab, var(--bg-2) 92%, transparent)",
            boxShadow: "0 40px 110px -55px rgb(var(--glow) / 1)",
          }}
        >
          <div className="flex items-center justify-between border-b border-[var(--border)] px-3 py-2">
            <div className="flex gap-1.5" aria-hidden="true">
              <span className="size-1.5 rounded-full bg-[var(--accent)]" />
              <span className="size-1.5 rounded-full bg-[var(--accent-2)]" />
              <span className="size-1.5 rounded-full bg-[var(--accent-3)]" />
            </div>
            <span className="font-mono text-[0.58rem] tracking-wide text-[var(--muted)]">profile.ts</span>
          </div>

          <div className="px-3 py-3.5 font-mono text-[0.62rem] leading-[1.85] sm:text-[0.72rem]">
            <div>
              <span className="text-[var(--accent-2)]">const</span>{" "}
              <span className="text-[var(--text)]">kalin</span>
              <span className="text-[var(--muted)]"> = {"{"}</span>
            </div>
            <CodeRow k="degree" v={'"B.E. CSE"'} />
            <CodeRow k="year" v={"3"} />
            <CodeRow k="honours" v={'"Cloud Computing"'} />
            <CodeRow k="cgpa" v={"7.82"} />
            <CodeRow k="stack" v={'["Java", "Python", "JS"]'} last />
            <div className="text-[var(--muted)]">{"}"};</div>
          </div>

          <div className="flex items-center justify-between border-t border-[var(--border)] px-3 py-2 font-mono text-[0.55rem] uppercase tracking-[0.14em] text-[var(--muted)]">
            <span>2024 — 2028</span>
            <span className="flex items-center gap-1.5 text-[var(--accent-2)]">
              <span className="size-1 rounded-full bg-[var(--accent-2)]" />
              building
            </span>
          </div>
        </div>
      </motion.div>

      <div className="absolute left-0 top-[14%] hidden sm:block">
        <div className="float-slow chip bg-[color-mix(in_oklab,var(--bg-2)_86%,transparent)] px-3 py-1.5 text-[var(--text)] shadow-lg backdrop-blur-md">
          <Cloud className="size-3 text-[var(--accent-2)]" aria-hidden="true" /> Cloud Computing
        </div>
      </div>
      <div className="absolute right-0 top-[6%] hidden sm:block" style={{ animationDelay: "1.4s" }}>
        <div
          className="float-slow chip px-3 py-1.5 text-[var(--text)] shadow-lg backdrop-blur-md"
          style={{ background: "color-mix(in oklab, var(--bg-2) 86%, transparent)", animationDelay: "1.4s" }}
        >
          <Smartphone className="size-3 text-[var(--accent-3)]" aria-hidden="true" /> Mobile UI
        </div>
      </div>
      <div className="absolute bottom-[16%] left-[-2%] hidden sm:block">
        <div
          className="float-slow chip px-3 py-1.5 text-[var(--text)] shadow-lg backdrop-blur-md"
          style={{ background: "color-mix(in oklab, var(--bg-2) 86%, transparent)", animationDelay: "2.3s" }}
        >
          <ShieldCheck className="size-3 text-[var(--accent-2)]" aria-hidden="true" /> Cyber Security
        </div>
      </div>
      <div className="absolute bottom-[6%] right-0 hidden sm:block">
        <div
          className="float-slow chip px-3 py-1.5 text-[var(--text)] shadow-lg backdrop-blur-md"
          style={{ background: "color-mix(in oklab, var(--bg-2) 86%, transparent)", animationDelay: "0.7s" }}
        >
          <Sparkles className="size-3 text-[var(--accent-3)]" aria-hidden="true" /> AI APIs
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pb-16 pt-28 md:pb-24 md:pt-36">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="glow-orb"
          style={{ width: "40rem", height: "40rem", left: "-14rem", top: "-16rem", background: "rgb(var(--glow) / 0.28)" }}
        />
        <div
          className="glow-orb"
          style={{
            width: "26rem",
            height: "26rem",
            right: "-6rem",
            top: "4rem",
            background: "color-mix(in oklab, var(--accent-3) 26%, transparent)",
          }}
        />
      </div>

      <div className="shell relative">
        <div className="grid items-center gap-14 lg:grid-cols-[1.06fr_0.94fr] lg:gap-6">
          <div>
            <motion.div
              initial="hidden"
              animate="show"
              variants={fadeUp}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-3"
            >
              <span className="chip px-3 py-1.5 text-[var(--text)]">
                <span className="relative flex size-1.5">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-[var(--accent-2)] opacity-75" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-[var(--accent-2)]" />
                </span>
                Third year · B.E. CSE
              </span>
              <span className="chip px-3 py-1.5">KPR Institute of Engineering and Technology</span>
            </motion.div>

            <motion.h1
              initial="hidden"
              animate="show"
              variants={fadeUp}
              transition={{ duration: 0.7, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 font-display text-[clamp(2.9rem,9vw,5.1rem)] font-semibold leading-[0.94] tracking-[-0.045em]"
            >
              <span className="name-solid block">
                <span className="text-[var(--accent-3)]">P</span> Kalin
              </span>
              <span className="name-gradient block pb-1">Cammrina</span>
            </motion.h1>

            <motion.p
              initial="hidden"
              animate="show"
              variants={fadeUp}
              transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-xl font-mono text-[0.68rem] uppercase leading-relaxed tracking-[0.16em] text-[var(--muted)] sm:text-[0.72rem]"
            >
              Computer Science Engineering Student
              <span className="mx-2 text-[var(--accent-2)]" aria-hidden="true">
                /
              </span>
              Aspiring Full Stack Developer
            </motion.p>

            <motion.p
              initial="hidden"
              animate="show"
              variants={fadeUp}
              transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 max-w-xl text-[0.95rem] leading-relaxed text-[var(--muted)] sm:text-base"
            >
              {person.intro}
            </motion.p>

            <motion.div
              initial="hidden"
              animate="show"
              variants={fadeUp}
              transition={{ duration: 0.7, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 flex items-center gap-2 font-mono text-[0.78rem] text-[var(--muted)] sm:text-[0.85rem]"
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
              initial="hidden"
              animate="show"
              variants={fadeUp}
              transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <a href="#projects" className="btn btn-primary group">
                Explore My Work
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
                className="btn btn-primary group shrink-0"
              >
                <Download
                  className="size-4 transition-transform duration-300 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
                Resume
              </a>
            </motion.div>

            <motion.div
              initial="hidden"
              animate="show"
              variants={fadeUp}
              transition={{ duration: 0.7, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-[0.78rem] text-[var(--muted)]"
            >
              <span className="flex items-center gap-1">
                <a
                  href={person.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="GitHub profile"
                  className="grid size-8 place-items-center rounded-lg border border-[var(--border)] transition-colors hover:border-[var(--accent-2)] hover:text-[var(--accent-2)]"
                >
                  <Github className="size-3.5" />
                </a>
                <a
                  href={person.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="LinkedIn profile"
                  className="grid size-8 place-items-center rounded-lg border border-[var(--border)] transition-colors hover:border-[var(--accent-2)] hover:text-[var(--accent-2)]"
                >
                  <Linkedin className="size-3.5" />
                </a>
                <a
                  href={person.leetcode}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="LeetCode profile"
                  className="grid size-8 place-items-center rounded-lg border border-[var(--border)] transition-colors hover:border-[var(--accent-2)] hover:text-[var(--accent-2)]"
                >
                  <Code2 className="size-3.5" />
                </a>
                <a
                  href={person.hackerrank}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="HackerRank profile"
                  className="grid size-8 place-items-center rounded-lg border border-[var(--border)] transition-colors hover:border-[var(--accent-2)] hover:text-[var(--accent-2)]"
                >
                  <Terminal className="size-3.5" />
                </a>
              </span>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.15 }}
          >
            <HeroVisual />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
