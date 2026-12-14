import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, type RefObject } from "react";
import * as THREE from "three";
import { useTheme } from "../lib/theme";

type DragState = { vx: number; vy: number };
type ScrollState = { target: number; value: number };

type VeilColors = {
  edge: string;
  deep: string;
  line: string;
  spark: string;
};

/* ------------------------------------------------------------------ */
/* shared GLSL                                                         */
/* ------------------------------------------------------------------ */

const NOISE = /* glsl */ `
  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 permute(vec4 x) { return mod289(((x * 34.0) + 10.0) * x); }
  vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

  float snoise(vec3 v) {
    const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);

    vec3 i = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);

    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);

    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;

    i = mod289(i);
    vec4 p = permute(permute(permute(
        i.z + vec4(0.0, i1.z, i2.z, 1.0))
      + i.y + vec4(0.0, i1.y, i2.y, 1.0))
      + i.x + vec4(0.0, i1.x, i2.x, 1.0));

    float n_ = 0.142857142857;
    vec3 ns = n_ * D.wyz - D.xzx;

    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);

    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);

    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);

    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);

    vec4 s0 = floor(b0) * 2.0 + 1.0;
    vec4 s1 = floor(b1) * 2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));

    vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;

    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);

    vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
    p0 *= norm.x;
    p1 *= norm.y;
    p2 *= norm.z;
    p3 *= norm.w;

    vec4 m = max(0.5 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
    m = m * m;
    return 105.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
  }
`;

/**
 * The shape itself: a soft blob that flows on its own and opens up as the
 * page scrolls (uScroll 0 -> 1). Every layer (surface, lines, sparks) uses
 * this one function, so the lines always sit on the surface.
 */
const FLOW = /* glsl */ `
  uniform float uTime;
  uniform float uScroll;
  uniform float uEnergy;
  uniform float uLift;

  ${NOISE}

  vec3 flowField(vec3 p, out float ridge) {
    vec3 n = normalize(p);
    float t = uTime * 0.26;
    float s = uScroll;

    float f1 = snoise(n * (1.45 + s * 1.8) + vec3(0.0, t * 0.9, -t * 0.55));
    float f2 = snoise(n * (3.3 + s * 2.9) + vec3(t * 0.6, -t * 0.8, t * 0.35));
    float f3 = snoise(n * (6.6 + s * 3.0) + vec3(-t * 1.2, t * 1.0, t * 0.3));

    ridge = f1;
    float r = f1 * 0.58 + f2 * 0.29 + f3 * 0.13;

    float radius = mix(1.5, 1.88, smoothstep(0.0, 1.0, s));
    float amp = mix(0.22, 0.52, s) + uEnergy * 0.22;

    vec3 q = n * radius;
    q.x *= mix(1.02, 1.30, s);
    q.y *= mix(1.00, 0.80, s);

    float twist = s * 1.15 * q.y;
    float c = cos(twist);
    float sn = sin(twist);
    q.xz = mat2(c, -sn, sn, c) * q.xz;

    return q * (1.0 + r * amp) * uLift;
  }

  void face(vec3 pos, out vec3 worldNormal, out vec3 viewDir) {
    vec4 world = modelMatrix * vec4(pos, 1.0);
    worldNormal = normalize(mat3(modelMatrix) * normalize(pos));
    viewDir = normalize(cameraPosition - world.xyz);
  }
`;

/* ------------------------------------------------------------------ */
/* shaders                                                             */
/* ------------------------------------------------------------------ */

const veilVertex = /* glsl */ `
  ${FLOW}

  varying vec3 vNormalW;
  varying vec3 vView;
  varying float vRidge;

  void main() {
    float ridge;
    vec3 pos = flowField(position, ridge);
    vRidge = ridge;

    vec3 nW;
    vec3 vD;
    face(pos, nW, vD);
    vNormalW = nW;
    vView = vD;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const veilFragment = /* glsl */ `
  uniform vec3 uEdge;
  uniform vec3 uDeep;
  uniform float uAlpha;

  varying vec3 vNormalW;
  varying vec3 vView;
  varying float vRidge;

  void main() {
    float raw = dot(normalize(vNormalW), normalize(vView));
    float facing = abs(raw);
    float rim = pow(1.0 - facing, 2.4);

    float body = mix(0.02, 0.42, rim);
    if (raw < 0.0) body *= 0.5;

    float tone = clamp(rim * 1.15 + vRidge * 0.12, 0.0, 1.0);
    vec3 color = mix(uDeep, uEdge, tone);
    gl_FragColor = vec4(color, body * uAlpha);
  }
`;

const lineVertex = /* glsl */ `
  ${FLOW}

  attribute float aPhase;

  varying vec3 vNormalW;
  varying vec3 vView;
  varying float vRidge;
  varying float vPhase;

  void main() {
    vPhase = aPhase;
    vec3 base = position;
    float spin = uTime * (0.05 + aPhase * 0.15) + uScroll * 1.6 * (0.25 + aPhase);
    float c = cos(spin);
    float sn = sin(spin);
    base.xz = mat2(c, -sn, sn, c) * base.xz;

    // bend each band off its latitude so the lines flow instead of stacking
    float wobble = snoise(base * 1.8 + vec3(0.0, uTime * 0.3, uScroll * 1.1));
    base.y += wobble * (0.2 + uScroll * 0.14);
    base = normalize(base);

    float ridge;
    vec3 pos = flowField(base, ridge);
    vRidge = ridge;

    vec3 nW;
    vec3 vD;
    face(pos, nW, vD);
    vNormalW = nW;
    vView = vD;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const lineFragment = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;

  varying vec3 vNormalW;
  varying vec3 vView;
  varying float vRidge;
  varying float vPhase;

  void main() {
    float facing = clamp(dot(normalize(vNormalW), normalize(vView)), 0.0, 1.0);
    float a = mix(0.04, 1.0, smoothstep(0.0, 0.75, facing));
    float band = mix(0.3, 1.0, vPhase);
    float hot = smoothstep(0.1, 0.9, vRidge) * 0.3;
    gl_FragColor = vec4(uColor, (a + hot) * band * uOpacity);
  }
`;

const sparkVertex = /* glsl */ `
  ${FLOW}

  attribute float aSize;
  attribute float aPhase;

  uniform float uPixelRatio;

  varying float vFacing;

  void main() {
    vec3 base = position;
    float spin = uTime * (0.06 + aPhase * 0.2) + uScroll * 1.9 * (0.2 + aPhase);
    float c = cos(spin);
    float s = sin(spin);
    base.xz = mat2(c, -s, s, c) * base.xz;

    float ridge;
    vec3 pos = flowField(base, ridge);

    vec3 nW;
    vec3 vD;
    face(pos, nW, vD);

    vec4 viewPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * viewPosition;
    gl_PointSize = aSize * uPixelRatio * (13.0 / max(0.001, -viewPosition.z));

    vFacing = clamp(dot(normalize(nW), normalize(vD)), 0.0, 1.0);
  }
`;

const sparkFragment = /* glsl */ `
  uniform vec3 uColor;

  varying float vFacing;

  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    if (d > 0.5) discard;
    float alpha = smoothstep(0.5, 0.15, d);
    float fade = mix(0.08, 1.0, smoothstep(0.0, 0.7, vFacing));
    gl_FragColor = vec4(uColor, alpha * fade * 0.9);
  }
`;

/* ------------------------------------------------------------------ */
/* geometry helpers                                                    */
/* ------------------------------------------------------------------ */

/** Latitude lines on a unit sphere; they spin at different speeds. */
function useLineGeometry(rings: number, steps: number) {
  return useMemo(() => {
    const positions: number[] = [];
    const phases: number[] = [];

    for (let r = 0; r < rings; r += 1) {
      const v = (r + 0.5) / rings;
      const phi = (v - 0.5) * Math.PI * 0.92;
      const radius = Math.cos(phi);
      const y = Math.sin(phi);
      const phase = (r * 0.371) % 1;

      for (let i = 0; i < steps; i += 1) {
        const a0 = (i / steps) * Math.PI * 2;
        const a1 = ((i + 1) / steps) * Math.PI * 2;
        positions.push(Math.cos(a0) * radius, y, Math.sin(a0) * radius);
        positions.push(Math.cos(a1) * radius, y, Math.sin(a1) * radius);
        phases.push(phase, phase);
      }
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geometry.setAttribute("aPhase", new THREE.Float32BufferAttribute(phases, 1));
    return geometry;
  }, [rings, steps]);
}

function useSparkGeometry(count: number) {
  return useMemo(() => {
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const phases = new Float32Array(count);
    const golden = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < count; i += 1) {
      const y = 1 - (i / (count - 1)) * 2;
      const ring = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = golden * i;
      positions[i * 3] = Math.cos(theta) * ring;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = Math.sin(theta) * ring;
      sizes[i] = 0.7 + Math.random() * 1.2;
      phases[i] = Math.random();
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));
    return geometry;
  }, [count]);
}

/* ------------------------------------------------------------------ */
/* layers                                                              */
/* ------------------------------------------------------------------ */

type Uniforms = {
  uTime: { value: number };
  uScroll: { value: number };
  uEnergy: { value: number };
  uPixelRatio: { value: number };
};

function Veil({ colors, uniforms }: { colors: VeilColors; uniforms: Uniforms }) {
  const geometry = useMemo(() => new THREE.IcosahedronGeometry(1, 24), []);
  useEffect(() => () => geometry.dispose(), [geometry]);

  return (
    <mesh geometry={geometry} renderOrder={1}>
      <shaderMaterial
        vertexShader={veilVertex}
        fragmentShader={veilFragment}
        uniforms={{
          ...uniforms,
          uLift: { value: 1 },
          uEdge: { value: new THREE.Color(colors.edge) },
          uDeep: { value: new THREE.Color(colors.deep) },
          uAlpha: { value: 0.95 },
        }}
        transparent
        depthWrite={false}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

function Lines({ colors, uniforms }: { colors: VeilColors; uniforms: Uniforms }) {
  const geometry = useLineGeometry(20, 160);
  useEffect(() => () => geometry.dispose(), [geometry]);

  return (
    <lineSegments geometry={geometry} renderOrder={2}>
      <shaderMaterial
        vertexShader={lineVertex}
        fragmentShader={lineFragment}
        uniforms={{
          ...uniforms,
          uLift: { value: 1.006 },
          uColor: { value: new THREE.Color(colors.line) },
          uOpacity: { value: 0.72 },
        }}
        transparent
        depthWrite={false}
      />
    </lineSegments>
  );
}

function Sparks({ colors, uniforms }: { colors: VeilColors; uniforms: Uniforms }) {
  const geometry = useSparkGeometry(1100);
  useEffect(() => () => geometry.dispose(), [geometry]);

  return (
    <points geometry={geometry} renderOrder={3}>
      <shaderMaterial
        vertexShader={sparkVertex}
        fragmentShader={sparkFragment}
        uniforms={{
          ...uniforms,
          uLift: { value: 1.02 },
          uColor: { value: new THREE.Color(colors.spark) },
        }}
        transparent
        depthWrite={false}
      />
    </points>
  );
}

/* ------------------------------------------------------------------ */
/* scene                                                              */
/* ------------------------------------------------------------------ */

function Flow({
  colors,
  drag,
  scroll,
}: {
  colors: VeilColors;
  drag: RefObject<DragState>;
  scroll: RefObject<ScrollState>;
}) {
  const group = useRef<THREE.Group>(null);

  const uniforms = useMemo<Uniforms>(
    () => ({
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uEnergy: { value: 0 },
      uPixelRatio: { value: 1 },
    }),
    [],
  );

  useFrame((state, delta) => {
    const node = group.current;
    const step = Math.min(1, delta * 4);

    scroll.current.value += (scroll.current.target - scroll.current.value) * step;
    const progress = scroll.current.value;

    const energy = Math.min(1, (Math.abs(drag.current.vx) + Math.abs(drag.current.vy)) * 6);

    uniforms.uTime.value = state.clock.elapsedTime;
    uniforms.uScroll.value = progress;
    uniforms.uEnergy.value = energy;
    uniforms.uPixelRatio.value = state.gl.getPixelRatio();

    if (!node) return;

    node.rotation.y += delta * (0.12 + progress * 0.45) + drag.current.vy;
    node.rotation.x += drag.current.vx;
    node.rotation.x = THREE.MathUtils.clamp(node.rotation.x, -0.85, 0.85);

    node.position.x += (state.pointer.x * 0.16 - node.position.x) * 0.05;
    node.position.y += (-progress * 0.4 - state.pointer.y * 0.14 - node.position.y) * 0.06;
    node.scale.setScalar(1 - progress * 0.08);

    drag.current.vx *= 0.93;
    drag.current.vy *= 0.93;
  });

  return (
    <group ref={group} rotation={[0.2, -0.4, 0.06]}>
      <Veil colors={colors} uniforms={uniforms} />
      <Lines colors={colors} uniforms={uniforms} />
      <Sparks colors={colors} uniforms={uniforms} />
    </group>
  );
}

export default function HeroOrb() {
  const { mode } = useTheme();
  const dark = mode === "dark";

  const colors = useMemo<VeilColors>(
    () => ({
      edge: dark ? "#D4FF24" : "#2a5ee8",
      deep: dark ? "#1b2a72" : "#bcd4ff",
      line: dark ? "#D4FF24" : "#2a5ee8",
      spark: dark ? "#f4f8ff" : "#0a1a3d",
    }),
    [dark],
  );

  const drag = useRef<DragState>({ vx: 0, vy: 0 });
  const scroll = useRef<ScrollState>({ target: 0, value: 0 });
  const dragging = useRef(false);
  const last = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onScroll = () => {
      const height = window.innerHeight || 1;
      scroll.current.target = Math.min(1, Math.max(0, window.scrollY / (height * 0.45)));
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      className="relative size-full cursor-grab touch-none active:cursor-grabbing"
      onPointerDown={(event) => {
        dragging.current = true;
        last.current = { x: event.clientX, y: event.clientY };
        event.currentTarget.setPointerCapture(event.pointerId);
      }}
      onPointerMove={(event) => {
        if (!dragging.current) return;
        const dx = event.clientX - last.current.x;
        const dy = event.clientY - last.current.y;
        last.current = { x: event.clientX, y: event.clientY };
        drag.current.vy = dx * 0.0016;
        drag.current.vx = dy * 0.0016;
      }}
      onPointerUp={(event) => {
        dragging.current = false;
        event.currentTarget.releasePointerCapture(event.pointerId);
      }}
      onPointerLeave={() => {
        dragging.current = false;
      }}
    >
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 8.2], fov: 40 }}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      >
        <Flow colors={colors} drag={drag} scroll={scroll} />
      </Canvas>
    </div>
  );
}
