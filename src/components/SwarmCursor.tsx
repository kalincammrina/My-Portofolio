import { useEffect, useRef } from "react";
import { useTheme } from "../lib/theme";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  swirl: number;
  color: string;
};

/**
 * A lightweight particle swarm that orbits the pointer.
 * Disabled for coarse pointers (touch) and for reduced-motion users.
 */
export default function SwarmCursor() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { mode, paletteId } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // hide the OS pointer while the custom ring is on screen
    const root = document.documentElement;
    root.classList.add("cursor-swarm");

    const styles = getComputedStyle(document.documentElement);
    const read = (name: string, fallback: string) =>
      styles.getPropertyValue(name).trim() || fallback;
    const colors = [
      read("--accent-2", "#22d3ee"),
      read("--accent", "#3b82f6"),
      read("--accent-3", "#8b5cf6"),
    ];
    // light mode multiplies against a pale page, so particles need more ink to read
    const isLight = mode === "light";
    const sizeBoost = isLight ? 1.02 : 0.88;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0;
    let height = 0;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    // start centred and live so the ring is on screen from the first paint
    const pointer = { x: width / 2, y: height * 0.42, active: true };
    const count = 58;
    const particles: Particle[] = Array.from({ length: count }, () => ({
      x: pointer.x,
      y: pointer.y,
      vx: 0,
      vy: 0,
      r: (0.9 + Math.random() * 1.8) * sizeBoost,
      swirl: 0.012 + Math.random() * 0.045,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));

    const onMove = (event: PointerEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.active = true;
    };

    let frame = 0;
    let raf = 0;

    const tick = () => {
      frame += 1;
      ctx.clearRect(0, 0, width, height);

      if (pointer.active) {
        const t = frame / 60;

        for (let i = 0; i < particles.length; i += 1) {
          const p = particles[i];
          const dx = pointer.x - p.x;
          const dy = pointer.y - p.y;
          const dist = Math.hypot(dx, dy) || 1;
          const nx = dx / dist;
          const ny = dy / dist;
          const ring = 38 + (i % 7) * 15;

          // spring toward an orbit ring around the pointer
          const spring = (dist - ring) * 0.021;
          p.vx += nx * spring - ny * p.swirl * 9;
          p.vy += ny * spring + nx * p.swirl * 9;

          // organic drift
          p.vx += Math.sin(t * 0.7 + i * 1.7) * 0.014;
          p.vy += Math.cos(t * 0.6 + i * 1.3) * 0.014;

          p.vx *= 0.925;
          p.vy *= 0.925;
          p.x += p.vx;
          p.y += p.vy;

          const speed = Math.min(Math.hypot(p.vx, p.vy), 5);
          ctx.globalAlpha = isLight ? 0.42 + speed * 0.13 : 0.34 + speed * 0.12;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }

        // soft core
        ctx.globalAlpha = 1;
        const coreRadius = isLight ? 36 : 35;
        const glow = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, coreRadius);
        glow.addColorStop(0, `${colors[0]}${isLight ? "cc" : "aa"}`);
        glow.addColorStop(0.55, `${colors[1]}${isLight ? "26" : "33"}`);
        glow.addColorStop(1, "transparent");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, coreRadius, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;

        // defined rings + a centre dot are the pointer now that the OS cursor is hidden
        ctx.globalAlpha = isLight ? 0.85 : 0.7;
        ctx.strokeStyle = colors[0];
        ctx.lineWidth = isLight ? 1.8 : 1.7;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 17, 0, Math.PI * 2);
        ctx.stroke();

        ctx.globalAlpha = isLight ? 0.4 : 0.3;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 24, 0, Math.PI * 2);
        ctx.stroke();

        ctx.globalAlpha = isLight ? 0.95 : 0.85;
        ctx.fillStyle = colors[0];
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 2.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      raf = window.requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("resize", resize);
    raf = window.requestAnimationFrame(tick);

    return () => {
      root.classList.remove("cursor-swarm");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", resize);
      window.cancelAnimationFrame(raf);
    };
  }, [mode, paletteId]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100] hidden md:block"
      style={{ opacity: mode === "dark" ? 0.92 : 1 }}
    />
  );
}
