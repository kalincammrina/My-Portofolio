import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { palettes, type Mode, type Palette, type Tokens } from "./palettes";

type ThemeContextValue = {
  mode: Mode;
  palette: Palette;
  paletteId: string;
  palettes: Palette[];
  toggleMode: () => void;
  setPaletteId: (id: string) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

const MODE_KEY = "kc-mode";
const PALETTE_KEY = "kc-palette";

function readMode(): Mode {
  if (typeof window === "undefined") return "dark";
  const stored = window.localStorage.getItem(MODE_KEY);
  if (stored === "dark" || stored === "light") return stored;
  return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

function readPalette(): string {
  if (typeof window === "undefined") return palettes[0].id;
  const stored = window.localStorage.getItem(PALETTE_KEY);
  return palettes.some((p) => p.id === stored) ? (stored as string) : palettes[0].id;
}

function applyTokens(tokens: Tokens, mode: Mode) {
  const root = document.documentElement;
  for (const [key, value] of Object.entries(tokens)) {
    root.style.setProperty(`--${key}`, value);
  }
  root.dataset.theme = mode;
  root.style.colorScheme = mode;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", tokens.bg);
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<Mode>(readMode);
  const [paletteId, setPaletteIdState] = useState<string>(readPalette);

  const palette = useMemo(
    () => palettes.find((p) => p.id === paletteId) ?? palettes[0],
    [paletteId],
  );

  useEffect(() => {
    applyTokens(mode === "dark" ? palette.dark : palette.light, mode);
    window.localStorage.setItem(MODE_KEY, mode);
    window.localStorage.setItem(PALETTE_KEY, palette.id);
  }, [mode, palette]);

  const toggleMode = useCallback(() => setMode((m) => (m === "dark" ? "light" : "dark")), []);
  const setPaletteId = useCallback((id: string) => {
    if (palettes.some((p) => p.id === id)) setPaletteIdState(id);
  }, []);

  const value = useMemo(
    () => ({ mode, palette, paletteId: palette.id, palettes, toggleMode, setPaletteId }),
    [mode, palette, toggleMode, setPaletteId],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside ThemeProvider");
  return ctx;
}
