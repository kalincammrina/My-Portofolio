import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

type TypingTextProps = {
  phrases: string[];
  className?: string;
};

export default function TypingText({ phrases, className }: TypingTextProps) {
  const reduce = useReducedMotion();
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduce) {
      setText(phrases[0]);
      return;
    }

    const current = phrases[index % phrases.length];

    if (!deleting && text === current) {
      const hold = window.setTimeout(() => setDeleting(true), 1900);
      return () => window.clearTimeout(hold);
    }

    if (deleting && text === "") {
      setDeleting(false);
      setIndex((value) => (value + 1) % phrases.length);
      return;
    }

    const next = window.setTimeout(
      () => setText(current.slice(0, text.length + (deleting ? -1 : 1))),
      deleting ? 28 : 58,
    );
    return () => window.clearTimeout(next);
  }, [text, deleting, index, phrases, reduce]);

  return (
    <span className={className} aria-hidden="true">
      <span>{text}</span>
      <span className="blink ml-0.5 inline-block h-[1em] w-[2px] translate-y-[0.15em] bg-[var(--accent-2)]" />
    </span>
  );
}
