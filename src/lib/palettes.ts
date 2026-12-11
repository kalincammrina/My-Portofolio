export type Mode = "dark" | "light";

export type Tokens = {
  bg: string;
  "bg-2": string;
  surface: string;
  "surface-strong": string;
  border: string;
  "border-strong": string;
  text: string;
  muted: string;
  accent: string;
  "accent-2": string;
  "accent-3": string;
  /** primary button fill, start and end of its gradient */
  cta: string;
  "cta-2": string;
  /** text drawn on the primary button */
  "on-cta": string;
  /** brand pair used by decorative gradients (hero name, orbit arc) */
  sheen: string;
  "sheen-2": string;
  glow: string;
  grid: string;
  shadow: string;
};

export type Palette = {
  id: string;
  name: string;
  mood: string;
  /** three swatches drawn from the dark set */
  preview: [string, string, string];
  dark: Tokens;
  light: Tokens;
};

/** One theme only: Voltage. Dark and light variants stay. */
export const palettes: Palette[] = [
  {
    id: "voltage",
    name: "Voltage",
    mood: "Midnight black · electric cobalt · acid lime",
    preview: ["#030407", "#1558C9", "#D4FF24"],
    dark: {
      bg: "#04070F",
      "bg-2": "#080D18",
      surface: "rgba(255, 255, 255, 0.032)",
      "surface-strong": "rgba(255, 255, 255, 0.06)",
      border: "rgba(255, 255, 255, 0.085)",
      "border-strong": "rgba(255, 255, 255, 0.18)",
      text: "#F5F8F0",
      muted: "#8C938A",
      accent: "#1558C9",
      "accent-2": "#D4FF24",
      "accent-3": "#7EA2E8",
      cta: "#D4FF24",
      "cta-2": "#A8D400",
      "on-cta": "#0A0C06",
      sheen: "#1558C9",
      "sheen-2": "#D4FF24",
      glow: "21 88 201",
      grid: "rgba(212, 255, 36, 0.05)",
      shadow: "0 30px 80px -40px rgba(0, 0, 0, 0.95)",
    },
    light: {
      bg: "#EEF3E6",
      "bg-2": "#FFFFFF",
      surface: "rgba(255, 255, 255, 0.82)",
      "surface-strong": "rgba(3, 4, 7, 0.04)",
      border: "rgba(3, 4, 7, 0.1)",
      "border-strong": "rgba(3, 4, 7, 0.2)",
      text: "#080A06",
      muted: "#5A6157",
      accent: "#1558C9",
      "accent-2": "#4F6800",
      "accent-3": "#34527F",
      cta: "#1558C9",
      "cta-2": "#0E3F96",
      "on-cta": "#FFFFFF",
      sheen: "#1558C9",
      "sheen-2": "#4C7A05",
      glow: "21 88 201",
      grid: "rgba(3, 4, 7, 0.06)",
      shadow: "0 24px 60px -40px rgba(3, 4, 7, 0.4)",
    },
  },
];
