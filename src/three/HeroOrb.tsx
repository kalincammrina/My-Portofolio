import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, type RefObject } from "react";
import * as THREE from "three";
import { useTheme } from "../lib/theme";

type DragState = { vx: number; vy: number };

type OrbColors = {
  dot: string;
  accent: string;
  grid: string;
  arc: string;
};

const RADIUS = 1.8;

const dotVertex = /* glsl */ `
  attribute float aSize;
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uAmp;

  varying float vFacing;

  void main() {
    vec3 p = normalize(position) * (length(position) + sin(position.y * 5.0 + uTime * 1.1) * uAmp);
    vec4 viewPosition = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * viewPosition;
    gl_PointSize = aSize * uPixelRatio * (15.0 / -viewPosition.z);

    vec3 n = normalize(mat3(modelViewMatrix) * normalize(position));
    vFacing = clamp(n.z * 0.5 + 0.5, 0.0, 1.0);
  }
`;

const dotFragment = /* glsl */ `
  uniform vec3 uColor;

  varying float vFacing;

  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    if (d > 0.5) discard;
    float alpha = smoothstep(0.5, 0.2, d);
    float fade = mix(0.24, 1.0, smoothstep(0.0, 0.55, vFacing));
    gl_FragColor = vec4(uColor, alpha * fade);
  }
`;

function useDotGeometry(count: number, spread: number) {
  return useMemo(() => {
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const golden = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < count; i += 1) {
      const y = 1 - (i / (count - 1)) * 2;
      const ring = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = golden * i;
      const radius = RADIUS * (1 + (Math.random() - 0.5) * spread);
      positions[i * 3] = Math.cos(theta) * ring * radius;
      positions[i * 3 + 1] = y * radius;
      positions[i * 3 + 2] = Math.sin(theta) * ring * radius;
      sizes[i] = 0.8 + Math.random() * 1.1;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
    return geometry;
  }, [count, spread]);
}

function DotGlobe({ colors, count }: { colors: OrbColors; count: number }) {
  const material = useRef<THREE.ShaderMaterial>(null);
  const geometry = useDotGeometry(count, 0.012);

  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame((state) => {
    if (material.current) material.current.uniforms.uTime.value = state.clock.elapsedTime;
  });

  return (
    <points geometry={geometry}>
      <shaderMaterial
        ref={material}
        vertexShader={dotVertex}
        fragmentShader={dotFragment}
        uniforms={{
          uTime: { value: 0 },
          uPixelRatio: { value: 1 },
          uAmp: { value: 0.02 },
          uColor: { value: new THREE.Color(colors.dot) },
        }}
        transparent
        depthWrite={false}
      />
    </points>
  );
}

function Grid({ color }: { color: string }) {
  const geometry = useMemo(() => {
    const segments: number[] = [];
    const steps = 72;

    const push = (a: THREE.Vector3, b: THREE.Vector3) => {
      segments.push(a.x, a.y, a.z, b.x, b.y, b.z);
    };

    for (let lat = -60; lat <= 60; lat += 30) {
      const phi = (lat * Math.PI) / 180;
      const ringRadius = Math.cos(phi) * RADIUS;
      const y = Math.sin(phi) * RADIUS;
      for (let i = 0; i < steps; i += 1) {
        const a = (i / steps) * Math.PI * 2;
        const b = ((i + 1) / steps) * Math.PI * 2;
        push(
          new THREE.Vector3(Math.cos(a) * ringRadius, y, Math.sin(a) * ringRadius),
          new THREE.Vector3(Math.cos(b) * ringRadius, y, Math.sin(b) * ringRadius),
        );
      }
    }

    for (let lon = 0; lon < 360; lon += 30) {
      const angle = (lon * Math.PI) / 180;
      for (let i = 0; i < steps; i += 1) {
        const a = (i / steps) * Math.PI * 2;
        const b = ((i + 1) / steps) * Math.PI * 2;
        push(
          new THREE.Vector3(
            Math.cos(a) * Math.cos(angle) * RADIUS,
            Math.sin(a) * RADIUS,
            Math.cos(a) * Math.sin(angle) * RADIUS,
          ),
          new THREE.Vector3(
            Math.cos(b) * Math.cos(angle) * RADIUS,
            Math.sin(b) * RADIUS,
            Math.cos(b) * Math.sin(angle) * RADIUS,
          ),
        );
      }
    }

    const buffer = new THREE.BufferGeometry();
    buffer.setAttribute("position", new THREE.Float32BufferAttribute(segments, 3));
    return buffer;
  }, []);

  useEffect(() => () => geometry.dispose(), [geometry]);

  return (
    <lineSegments geometry={geometry}>
      <lineBasicMaterial color={color} transparent opacity={0.22} depthWrite={false} />
    </lineSegments>
  );
}

function Arcs({ color, base }: { color: string; base: string }) {
  const geometry = useMemo(() => {
    const positions: number[] = [];
    const colorsOut: number[] = [];
    const bright = new THREE.Color(color);
    const dim = new THREE.Color(base);
    const segments = 42;
    const arcs = 9;

    for (let i = 0; i < arcs; i += 1) {
      const a = new THREE.Vector3().randomDirection();
      const b = new THREE.Vector3().randomDirection();
      const lift = 1 + 0.22 + a.distanceTo(b) * 0.12;
      const curve = new THREE.QuadraticBezierCurve3(
        a.clone().multiplyScalar(RADIUS),
        a.clone().add(b).normalize().multiplyScalar(RADIUS * lift),
        b.clone().multiplyScalar(RADIUS),
      );
      const points = curve.getPoints(segments);

      for (let j = 0; j < points.length - 1; j += 1) {
        positions.push(points[j].x, points[j].y, points[j].z);
        positions.push(points[j + 1].x, points[j + 1].y, points[j + 1].z);

        [j, j + 1].forEach((k) => {
          const t = Math.abs(k / segments - 0.5) * 2;
          const c = dim.clone().lerp(bright, 1 - t * t);
          colorsOut.push(c.r, c.g, c.b);
        });
      }
    }

    const buffer = new THREE.BufferGeometry();
    buffer.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    buffer.setAttribute("color", new THREE.Float32BufferAttribute(colorsOut, 3));
    return buffer;
  }, [color, base]);

  useEffect(() => () => geometry.dispose(), [geometry]);

  return (
    <lineSegments geometry={geometry}>
      <lineBasicMaterial vertexColors transparent opacity={0.85} depthWrite={false} />
    </lineSegments>
  );
}

function Swift({ color }: { color: string }) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime * 0.4;
    if (ref.current) {
      const r = RADIUS * 1.34;
      ref.current.position.set(Math.cos(t) * r, Math.sin(t * 1.6) * r * 0.32, Math.sin(t) * r);
    }
  });

  return (
    <mesh ref={ref}>
      <octahedronGeometry args={[0.055, 0]} />
      <meshBasicMaterial color={color} />
    </mesh>
  );
}

function Globe({ colors, drag }: { colors: OrbColors; drag: RefObject<DragState> }) {
  const group = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    const node = group.current;
    if (!node) return;

    node.rotation.y += delta * 0.16 + drag.current.vy;
    node.rotation.x += drag.current.vx;
    node.rotation.x = THREE.MathUtils.clamp(node.rotation.x, -0.8, 0.8);

    const targetY = state.pointer.x * 0.3;
    const targetX = -state.pointer.y * 0.22;
    node.rotation.y += (targetY - 0) * 0.0012;
    node.rotation.x += (targetX - 0) * 0.0012;

    drag.current.vx *= 0.94;
    drag.current.vy *= 0.94;
  });

  return (
    <group ref={group} rotation={[0.28, -0.5, 0.1]}>
      <Grid color={colors.grid} />
      <DotGlobe colors={colors} count={2800} />
      <Arcs color={colors.arc} base={colors.grid} />
      <Swift color={colors.accent} />

      <mesh rotation={[Math.PI / 2.15, 0, 0.5]}>
        <torusGeometry args={[RADIUS * 1.42, 0.006, 6, 320]} />
        <meshBasicMaterial color={colors.accent} transparent opacity={0.5} />
      </mesh>
      <mesh rotation={[Math.PI / 1.7, 0.4, 0]}>
        <torusGeometry args={[RADIUS * 1.62, 0.004, 6, 320]} />
        <meshBasicMaterial color={colors.accent} transparent opacity={0.26} />
      </mesh>
    </group>
  );
}

export default function HeroOrb() {
  const { mode } = useTheme();
  const dark = mode === "dark";

  const colors = useMemo<OrbColors>(
    () => ({
      dot: dark ? "#f4f8ff" : "#16264a",
      accent: dark ? "#D4FF24" : "#2a5ee8",
      grid: dark ? "#2f4f88" : "#8fa6c8",
      arc: dark ? "#D4FF24" : "#2a5ee8",
    }),
    [dark],
  );

  const drag = useRef<DragState>({ vx: 0, vy: 0 });
  const dragging = useRef(false);
  const last = useRef({ x: 0, y: 0 });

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
        <Globe colors={colors} drag={drag} />
      </Canvas>
    </div>
  );
}
