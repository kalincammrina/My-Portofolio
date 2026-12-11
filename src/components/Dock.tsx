import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUp, Check, Moon, Palette as PaletteIcon, Sun } from "lucide-react";
import { useTheme } from "../lib/theme";

export default function Dock() {
  const { mode, toggleMode, palette, palettes, setPaletteId } = useTheme();
  const [pickerOpen, setPickerOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!pickerOpen) return;
    const onDown = (event: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(event.target as Node)) setPickerOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPickerOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [pickerOpen]);

  const iconButton =
    "relative grid size-10 place-items-center rounded-full text-[var(--text)] transition-colors duration-300 hover:text-[var(--accent-2)]";

  return (
    <div ref={wrapRef} className="fixed bottom-5 right-4 z-50 flex flex-col items-end gap-3 md:bottom-7 md:right-7">
      {pickerOpen ? (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="w-[16.5rem] rounded-2xl border border-[var(--border-strong)] p-3 shadow-2xl backdrop-blur-2xl"
            style={{ background: "color-mix(in oklab, var(--bg-2) 92%, transparent)" }}
            role="group"
            aria-label="Colour palette"
          >
            <div className="mb-2.5 flex items-baseline justify-between">
              <p className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-[var(--muted)]">
                Palette
              </p>
              <p className="font-mono text-[0.6rem] text-[var(--muted)]">{mode} mode</p>
            </div>
            <div className="flex flex-col gap-1">
              {palettes.map((item) => {
                const selected = item.id === palette.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setPaletteId(item.id)}
                    aria-pressed={selected}
                    className={`flex items-center gap-3 rounded-xl border px-2.5 py-2 text-left transition-colors duration-200 ${
                      selected
                        ? "border-[var(--accent-2)] bg-[var(--surface-strong)]"
                        : "border-transparent hover:border-[var(--border)] hover:bg-[var(--surface)]"
                    }`}
                  >
                    <span className="flex overflow-hidden rounded-md border border-[var(--border)]">
                      {item.preview.map((color) => (
                        <span key={color} className="size-4" style={{ background: color }} />
                      ))}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[0.8rem] font-medium leading-tight">{item.name}</span>
                      <span className="block truncate text-[0.62rem] leading-tight text-[var(--muted)]">
                        {item.mood}
                      </span>
                    </span>
                    {selected ? <Check className="size-3.5 text-[var(--accent-2)]" aria-hidden="true" /> : null}
                  </button>
                );
              })}
            </div>
          </motion.div>
        ) : null}

      <div
        className="flex items-center gap-1 rounded-full border border-[var(--border-strong)] p-1.5 shadow-[0_20px_50px_-25px_rgba(0,0,0,0.7)] backdrop-blur-2xl"
        style={{ background: "color-mix(in oklab, var(--bg-2) 82%, transparent)" }}
      >
        <button
          type="button"
          onClick={() => setPickerOpen((value) => !value)}
          aria-expanded={pickerOpen}
          aria-label={`Change colour palette — current: ${palette.name}`}
          className={iconButton}
          title="Colour palette"
        >
          <PaletteIcon className="size-[1.05rem]" aria-hidden="true" />
        </button>
        <span aria-hidden="true" className="h-5 w-px bg-[var(--border)]" />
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
