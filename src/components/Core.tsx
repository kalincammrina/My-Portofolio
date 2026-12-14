import { useState } from "react";
import { motion } from "framer-motion";
import { Move3d, ScanLine } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import CoreCanvas, { type CoreMode } from "../three/CoreScene";

type Mode = {
  id: CoreMode;
  label: string;
  shape: string;
  index: string;
  title: string;
  body: string;
  points: string[];
};

const modes: Mode[] = [
  {
    id: "cloud",
    label: "Cloud",
    shape: "Icosahedron",
    index: "01",
    title: "Cloud and Linux systems",
    body: "Cloud is my honours specialisation. I study how cloud platforms are built, then test the same ideas on Red Hat Enterprise Linux — the platform the RHCSA exam covers.",
    points: [
      "NPTEL — Cloud Computing",
      "Cloud Computing honours track",
      "RHCSA — Red Hat Certified System Administrator",
    ],
  },
  {
    id: "mobile",
    label: "Mobile",
    shape: "Cube",
    index: "02",
    title: "Mobile interfaces",
    body: "On a phone, motion and touch are the whole interface. I started with mobile mini-games and educational app screens, and I still test every interaction on a real device.",
    points: [
      "WhiteHat Jr — Certified Mobile App Developer",
      "Multi-scenario mobile mini-games",
      "Motion components and device event listeners",
    ],
  },
  {
    id: "ai",
    label: "AI",
    shape: "Torus knot",
    index: "03",
    title: "AI-enhanced interfaces",
    body: "AI is a tool for the interface, not a subject apart. During two internships I connected AI APIs to live UI flows and studied regression models.",
    points: [
      "AI Enhanced UI UX internship",
      "AI APIs integrated into interface flows",
      "Machine learning regression fundamentals",
    ],
  },
  {
    id: "security",
    label: "Security",
    shape: "Octahedron",
    index: "04",
    title: "Security by practice",
    body: "Security is a habit, not a checklist. I hold NPTEL credentials in cyber security and privacy, and I learn by testing systems I own on Linux.",
    points: [
      "NPTEL — Practical Cyber Security for Practitioners",
      "NPTEL — Cyber Security and Privacy",
      "NPTEL — Privacy and Security in Online Social Media",
    ],
  },
];

export default function Core() {
  const [active, setActive] = useState<CoreMode>("cloud");
  const mode = modes.find((item) => item.id === active) ?? modes[0];

  return (
    <section id="core" className="section relative">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, var(--border-strong), transparent)" }}
      />

      <div className="shell">
        <SectionHeader
          eyebrow="03 — Interactive core"
          title={
            <>
              Four fields, one <span className="gradient-text">wireframe core</span>.
            </>
          }
          description="Pick a field of my resume and the 3D core rebuilds itself. Drag the shape to turn it — the geometry is rendered live with Three.js."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:items-center lg:gap-12">
          <Reveal>
            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Choose a field of the resume"
            >
              {modes.map((item) => {
                const selected = item.id === active;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActive(item.id)}
                    aria-pressed={selected}
                    className={`rounded-full border px-4 py-2 font-mono text-[0.68rem] uppercase tracking-[0.12em] transition-all duration-300 ${
                      selected
                        ? "border-transparent bg-[var(--text)] text-[var(--bg)]"
                        : "border-[var(--border)] text-[var(--muted)] hover:border-[var(--accent-2)] hover:text-[var(--text)]"
                    }`}
                  >
                    {item.index} · {item.label}
                  </button>
                );
              })}
            </div>

            <motion.div
              key={mode.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7"
            >
              <p className="font-mono text-[0.58rem] uppercase tracking-[0.2em] text-[var(--accent-2)]">
                {mode.shape}
              </p>
              <h3 className="mt-3 font-display text-2xl tracking-tight sm:text-[1.7rem]">
                {mode.title}
              </h3>
              <p className="mt-3 max-w-md text-[0.9rem] leading-relaxed text-[var(--muted)]">
                {mode.body}
              </p>

              <ul className="mt-5 space-y-2 border-t border-[var(--border)] pt-5">
                {mode.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-[0.82rem] leading-relaxed">
                    <span
                      className="mt-[0.55rem] size-1 shrink-0 rounded-full bg-[var(--accent-2)]"
                      aria-hidden="true"
                    />
                    <span className="text-[var(--muted)]">{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="relative mx-auto aspect-square w-full max-w-[32rem]">
              <div
                aria-hidden="true"
                className="absolute inset-[8%] rounded-full"
                style={{
                  background: "radial-gradient(circle, rgb(var(--glow) / 0.16), transparent 70%)",
                  filter: "blur(30px)",
                }}
              />
              <div
                className="absolute inset-0 overflow-hidden rounded-[1.5rem] border backdrop-blur-xl"
                style={{
                  borderColor: "var(--border)",
                  background: "color-mix(in oklab, var(--bg-2) 82%, transparent)",
                }}
              >
                <CoreCanvas mode={mode.id} />

                <div className="pointer-events-none absolute inset-x-4 top-4 flex items-center justify-between font-mono text-[0.55rem] uppercase tracking-[0.16em] text-[var(--muted)]">
                  <span className="flex items-center gap-1.5">
                    <ScanLine className="size-3 text-[var(--accent-2)]" aria-hidden="true" />
                    {mode.label} core
                  </span>
                  <span>{mode.index} / 04</span>
                </div>

                <div className="pointer-events-none absolute inset-x-4 bottom-4 flex items-center justify-between font-mono text-[0.55rem] uppercase tracking-[0.14em] text-[var(--muted)]">
                  <span>{mode.shape}</span>
                  <span className="flex items-center gap-1.5">
                    <Move3d className="size-3 text-[var(--accent-2)]" aria-hidden="true" />
                    Drag to rotate
                  </span>
                </div>

                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-4 top-1/2 h-10 w-px -translate-y-1/2"
                  style={{ background: "var(--border-strong)" }}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-4 top-1/2 h-10 w-px -translate-y-1/2"
                  style={{ background: "var(--border-strong)" }}
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
