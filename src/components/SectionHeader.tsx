import type { ReactNode } from "react";
import Reveal from "./Reveal";

type SectionHeaderProps = {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
  action?: ReactNode;
};

export default function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  action,
}: SectionHeaderProps) {
  const centered = align === "center";
  return (
    <div
      className={`flex flex-col gap-6 ${
        centered ? "items-center text-center" : "md:flex-row md:items-end md:justify-between"
      }`}
    >
      <Reveal className={centered ? "max-w-2xl" : "max-w-2xl"}>
        <span className="eyebrow">{eyebrow}</span>
        <h2 className="mt-5 text-[clamp(2rem,4.4vw,3.25rem)] text-[var(--text)]">{title}</h2>
        {description ? (
          <p className="mt-5 max-w-xl text-[0.975rem] leading-relaxed text-[var(--muted)]">
            {description}
          </p>
        ) : null}
      </Reveal>
      {action ? <Reveal delay={0.1}>{action}</Reveal> : null}
    </div>
  );
}
