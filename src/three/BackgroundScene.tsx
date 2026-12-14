import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { useTheme } from "../lib/theme";
import { cloudFragmentShader, cloudVertexShader } from "./cloudShader";

const COUNT = 7000;
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));
const STAGES = ["SPHERE", "HELIX", "WAVE", "GALAXY"] as const;

type Palette = {
  a: string;
  b: string;
  shell: string;
  shellOpacity: number;
  opacity: number;
};

function seeded(index: number) {
  const value = Math.sin(index * 127.1 + 311.7) * 43758.5453;
  return value - Math.floor(value);
}

/** Builds the four shapes once: sphere, double helix, wave grid, spiral galaxy. */
function buildCloudGeometry() {
  const geometry = new THREE.BufferGeometry();
  const position = new Float32Array(COUNT * 3);
  const helix = new Float32Array(COUNT * 3);
  const grid = new Float32Array(COUNT * 3);
  const galaxy = new Float32Array(COUNT * 3);
  const rand = new Float32Array(COUNT);
  const cols = Math.ceil(Math.sqrt(COUNT));

  for (let i = 0; i < COUNT; i += 1) {
    const i3 = i * 3;

    // sphere — even spread with the golden angle
    const y = 1 - (i / (COUNT - 1)) * 2;
    const ring = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = i * GOLDEN_ANGLE;
    const jitter = 1 + (seeded(i) - 0.5) * 0.05;
    position[i3] = Math.cos(theta) * ring * 3.05 * jitter;
    position[i3 + 1] = y * 3.05 * jitter;
    position[i3 + 2] = Math.sin(theta) * ring * 3.05 * jitter;

    // double helix
    const t = (i / COUNT) * Math.PI * 4;
    const phase = i % 2 === 0 ? 0 : Math.PI;
    const radius = 2.65 + Math.sin(t * 0.5) * 0.22;
    helix[i3] = Math.cos(t + phase) * radius;
    helix[i3 + 1] = (i / COUNT - 0.5) * 4.6 + (seeded(i + 7) - 0.5) * 0.12;
    helix[i3 + 2] = Math.sin(t + phase) * radius;

    // wave grid
    const gx = (i % cols) / (cols - 1) - 0.5;
    const gz = Math.floor(i / cols) / (cols - 1) - 0.5;
    grid[i3] = gx * 7.2;
    grid[i3 + 1] = Math.sin(gx * Math.PI * 2.2) * Math.cos(gz * Math.PI * 2) * 0.62;
    grid[i3 + 2] = gz * 7.2;

    // spiral galaxy
    const arm = i % 3;
    const scatter = seeded(i + 3);
    const distance = Math.pow(scatter, 0.62) * 3.7;
    const angle = distance * 1.5 + arm * ((Math.PI * 2) / 3) + (seeded(i + 9) - 0.5) * 0.55;
    galaxy[i3] = Math.cos(angle) * distance;
    galaxy[i3 + 1] = (seeded(i + 13) - 0.5) * Math.max(0.15, 0.95 - distance * 0.16);
    galaxy[i3 + 2] = Math.sin(angle) * distance;

    rand[i] = seeded(i + 21);
  }

  geometry.setAttribute("position", new THREE.BufferAttribute(position, 3));
  geometry.setAttribute("aHelix", new THREE.BufferAttribute(helix, 3));
  geometry.setAttribute("aGrid", new THREE.BufferAttribute(grid, 3));
  geometry.setAttribute("aGalaxy", new THREE.BufferAttribute(galaxy, 3));
  geometry.setAttribute("aRand", new THREE.BufferAttribute(rand, 1));
  geometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 8);
  return geometry;
}

function Cloud({ palette }: { palette: Palette }) {
  const geometry = useMemo(buildCloudGeometry, []);
  const group = useRef<THREE.Group>(null);
  const progress = useRef(0);
  const tilt = useRef(new THREE.Vector2());

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uProgress: { value: 0 },
      uSize: { value: 30 },
      uPointer: { value: new THREE.Vector2() },
      uColorA: { value: new THREE.Color(palette.a) },
      uColorB: { value: new THREE.Color(palette.b) },
      uOpacity: { value: palette.opacity },
    }),
    // palette colours are applied in the effect below; uniforms stay stable
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms,
        vertexShader: cloudVertexShader,
        fragmentShader: cloudFragmentShader,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    [uniforms],
  );

  useEffect(() => {
    uniforms.uColorA.value.set(palette.a);
    uniforms.uColorB.value.set(palette.b);
    uniforms.uOpacity.value = palette.opacity;
  }, [palette, uniforms]);

  useEffect(
    () => () => {
      material.dispose();
      geometry.dispose();
    },
    [geometry, material],
  );

  useFrame((state, delta) => {
    const step = Math.min(1, delta * 2.6);
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const target = Math.min(1, Math.max(0, window.scrollY / maxScroll)) * 3;

    progress.current += (target - progress.current) * step;
    uniforms.uProgress.value = progress.current;
    uniforms.uTime.value += delta;

    // keep the field loud behind the hero, then let the sections take over
    const fade = 1 - Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 0.9))) * 0.72;
    uniforms.uOpacity.value = palette.opacity * fade;
    uniforms.uSize.value = 30 * state.viewport.dpr;

    tilt.current.x += (state.pointer.x - tilt.current.x) * step;
    tilt.current.y += (state.pointer.y - tilt.current.y) * step;
    uniforms.uPointer.value.set(tilt.current.x, tilt.current.y);

    const node = group.current;
    if (!node) return;
    const desktop = state.size.width > 900;
    const targetX = desktop ? 2.1 : 0;
    const targetY = desktop ? 0.35 : 0.55;
    node.position.x += (targetX - node.position.x) * Math.min(1, delta * 2);
    node.position.y += (targetY - node.position.y) * Math.min(1, delta * 2);
    node.rotation.y += delta * 0.06;
    node.rotation.x = tilt.current.y * -0.16;
    node.rotation.z = tilt.current.x * 0.05;
  });

  return (
    <group ref={group} position={[2.1, 0.35, 0]}>
      <points geometry={geometry} material={material} frustumCulled={false} />
      <mesh scale={1.34}>
        <icosahedronGeometry args={[3.1, 1]} />
        <meshBasicMaterial
          color={palette.shell}
          wireframe
          transparent
          opacity={palette.shellOpacity}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

function StageHud() {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      const next = Math.min(STAGES.length - 1, Math.floor(progress * 3.999));
      setStage((current) => (current === next ? current : next));
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed bottom-4 left-3 z-30 hidden items-center gap-3 rounded-full border border-[var(--border)] px-3.5 py-2 backdrop-blur-md md:bottom-6 md:left-6 md:flex"
      style={{ background: "color-mix(in oklab, var(--bg) 70%, transparent)" }}
    >
      <div className="flex flex-col gap-0.5">
        <span className="font-mono text-[0.55rem] uppercase tracking-[0.22em] text-[var(--muted)]">
          Field form
        </span>
        <span className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-[var(--text)]">
          0{stage + 1} / {STAGES[stage]}
        </span>
      </div>
      <div className="mb-1 flex flex-col gap-1" aria-hidden="true">
        {STAGES.map((name, index) => (
          <span
            key={name}
            className="h-[3px] w-8 rounded-full transition-colors duration-500"
            style={{ background: index === stage ? "var(--accent-2)" : "var(--border-strong)" }}
          />
        ))}
      </div>
    </div>
  );
}

export default function BackgroundScene() {
  const { mode } = useTheme();
  const dark = mode === "dark";

  const palette = useMemo<Palette>(
    () => ({
      a: dark ? "#D4FF24" : "#1558C9",
      b: dark ? "#3F6FFF" : "#6E9BE8",
      shell: dark ? "#7EA2E8" : "#1558C9",
      shellOpacity: dark ? 0.055 : 0.08,
      opacity: dark ? 0.62 : 0.36,
    }),
    [dark],
  );

  return (
    <>
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0, 0, 9.6], fov: 48 }}
          gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
          style={{ pointerEvents: "none" }}
        >
          <Cloud palette={palette} />
        </Canvas>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1]"
        style={{
          background:
            "radial-gradient(88% 70% at 50% 46%, transparent 34%, color-mix(in oklab, var(--bg) 78%, transparent) 100%)",
        }}
      />

      <StageHud />
    </>
  );
}
