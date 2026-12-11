import { useEffect, useState } from "react";
import { ArrowUp, Moon, Sun } from "lucide-react";
import { useTheme } from "../lib/theme";

export default function Dock() {
  const { mode, toggleMode } = useTheme();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const iconButton =
    "relative grid size-10 place-items-center rounded-full text-[var(--text)] transition-colors duration-300 hover:text-[var(--accent-2)]";

  return (
    <div className="fixed bottom-5 right-4 z-50 flex flex-col items-end gap-3 md:bottom-7 md:right-7">
      <div
        className="flex items-center gap-1 rounded-full border border-[var(--border-strong)] p-1.5 shadow-[0_20px_50px_-25px_rgba(0,0,0,0.7)] backdrop-blur-2xl"
        style={{ background: "color-mix(in oklab, var(--bg-2) 82%, transparent)" }}
      >
        <button
          type="button"
          onClick={toggleMode}
          aria-label={mode === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          className={iconButton}
          title={mode === "dark" ? "Light mode" : "Dark mode"}
        >
          {mode === "dark" ? <Sun className="size-[1.05rem]" /> : <Moon className="size-[1.05rem]" />}
        </button>
        {showTop ? (
          <span className="flex items-center overflow-hidden">
            <span aria-hidden="true" className="h-5 w-px bg-[var(--border)]" />
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Back to top"
              title="Back to top"
              className={iconButton}
            >
              <ArrowUp className="size-[1.05rem]" />
            </button>
          </span>
        ) : null}
      </div>
    </div>
  );
}
