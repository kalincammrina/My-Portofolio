import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, type RefObject } from "react";
import * as THREE from "three";
import { useTheme } from "../lib/theme";

type DragState = { vx: number; vy: number };
type OrbColors = { base: string; glow: string; rim: string };

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uAmp;

  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying float vNoise;

  float hash(vec3 p) {
    p = fract(p * 0.3183099 + 0.1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  float noise(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash(i + vec3(0.0, 0.0, 0.0)), hash(i + vec3(1.0, 0.0, 0.0)), f.x),
          mix(hash(i + vec3(0.0, 1.0, 0.0)), hash(i + vec3(1.0, 1.0, 0.0)), f.x), f.y),
      mix(mix(hash(i + vec3(0.0, 0.0, 1.0)), hash(i + vec3(1.0, 0.0, 1.0)), f.x),
          mix(hash(i + vec3(0.0, 1.0, 1.0)), hash(i + vec3(1.0, 1.0, 1.0)), f.x), f.y),
      f.z);
  }

  float fbm(vec3 p) {
    float value = 0.0;
    float amplitude = 0.5;
    for (int i = 0; i < 3; i++) {
      value += amplitude * noise(p);
      p *= 2.02;
      amplitude *= 0.5;
    }
    return value;
  }

  void main() {
    vec3 p = position;
    float n = fbm(normalize(p) * 1.9 + vec3(0.0, uTime * 0.16, uTime * 0.05));
    float ridges = sin((p.x + p.y) * 3.0 + uTime * 0.9) * 0.5 + 0.5;
    float displacement = (n - 0.5) * uAmp + (ridges - 0.5) * uAmp * 0.22;
    p += normalize(p) * displacement;

    vNoise = n;
    vNormal = normalize(normalMatrix * normal);
    vec4 viewPosition = modelViewMatrix * vec4(p, 1.0);
    vViewPosition = -viewPosition.xyz;
    gl_Position = projectionMatrix * viewPosition;
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 uBase;
  uniform vec3 uGlow;
  uniform vec3 uRim;

  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying float vNoise;

  void main() {
    vec3 N = normalize(vNormal);
    vec3 V = normalize(vViewPosition);
    vec3 L = normalize(vec3(0.65, 0.85, 0.55));

    float diffuse = clamp(dot(N, L), 0.0, 1.0);
    float fresnel = pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 2.6);
    float spec = pow(clamp(dot(reflect(-L, N), V), 0.0, 1.0), 24.0);

    vec3 color = uBase;
    color += uGlow * diffuse * 0.7;
    color += uRim * fresnel * 1.35;
    color += uRim * smoothstep(0.6, 0.85, vNoise) * 0.35;
    color += vec3(1.0) * spec * 0.55;

    gl_FragColor = vec4(color, 1.0);
  }
`;

function Orb({ colors, drag }: { colors: OrbColors; drag: RefObject<DragState> }) {
  const group = useRef<THREE.Group>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uAmp: { value: 0.34 },
      uBase: { value: new THREE.Color(colors.base) },
      uGlow: { value: new THREE.Color(colors.glow) },
      uRim: { value: new THREE.Color(colors.rim) },
    }),
    // colours are applied in the effect below
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms,
        vertexShader,
        fragmentShader,
      }),
    [uniforms],
  );

  useEffect(() => {
    uniforms.uBase.value.set(colors.base);
    uniforms.uGlow.value.set(colors.glow);
    uniforms.uRim.value.set(colors.rim);
  }, [colors, uniforms]);

  useEffect(() => () => material.dispose(), [material]);

  useFrame((state, delta) => {
    uniforms.uTime.value += delta;
    uniforms.uAmp.value = 0.32 + Math.sin(state.clock.elapsedTime * 0.6) * 0.05;

    const node = group.current;
    if (!node) return;
    node.rotation.y += 0.004 + drag.current.vy;
    node.rotation.x += drag.current.vx;
    node.rotation.x = THREE.MathUtils.clamp(node.rotation.x, -0.9, 0.9);
    node.rotation.x += state.pointer.y * 0.0009;
    node.rotation.y += state.pointer.x * 0.0012;

    drag.current.vx *= 0.95;
    drag.current.vy *= 0.95;
  });

  return (
    <group ref={group} rotation={[0.15, -0.4, 0]}>
      <mesh>
        <sphereGeometry args={[1.7, 160, 120]} />
        <primitive object={material} attach="material" />
      </mesh>

      <mesh scale={1.01}>
        <icosahedronGeometry args={[1.72, 2]} />
        <meshBasicMaterial color={colors.rim} wireframe transparent opacity={0.07} depthWrite={false} />
      </mesh>

      <OrbitRings color={colors.rim} accent={colors.glow} />
    </group>
  );
}

function OrbitRings({ color, accent }: { color: string; accent: string }) {
  const group = useRef<THREE.Group>(null);

  const nodes = useMemo(
    () => [
      { radius: 2.45, angle: 0.6, size: 0.06 },
      { radius: 2.45, angle: 3.4, size: 0.045 },
      { radius: 2.85, angle: 1.9, size: 0.05 },
    ],
    [],
  );

  useFrame((_, delta) => {
    if (group.current) group.current.rotation.y += delta * 0.09;
  });

  return (
    <group ref={group} rotation={[0.35, 0, 0.18]}>
      {[2.5, 2.85, 3.2].map((radius, index) => (
        <mesh key={radius} rotation={[index * 0.42, index * 0.3, 0]}>
          <torusGeometry args={[radius, 0.0045, 4, 240]} />
          <meshBasicMaterial color={color} transparent opacity={0.5 - index * 0.12} />
        </mesh>
      ))}

      {nodes.map((node, index) => (
        <mesh
          key={index}
          position={[
            Math.cos(node.angle) * node.radius,
            Math.sin(node.angle * 1.7) * 0.35,
            Math.sin(node.angle) * node.radius,
          ]}
          scale={node.size}
        >
          <octahedronGeometry args={[1, 0]} />
          <meshBasicMaterial color={index === 1 ? accent : color} />
        </mesh>
      ))}
    </group>
  );
}

function Dust({ color }: { color: string }) {
  const geometry = useMemo(() => {
    const count = 900;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const radius = 2.2 + Math.random() * 1.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.cos(phi);
      positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
    }
    const buffer = new THREE.BufferGeometry();
    buffer.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return buffer;
  }, []);

  useEffect(() => () => geometry.dispose(), [geometry]);

  return (
    <points geometry={geometry}>
      <pointsMaterial
        color={color}
        size={0.045}
        sizeAttenuation
        transparent
        opacity={0.7}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

export default function HeroOrb() {
  const { mode } = useTheme();
  const dark = mode === "dark";

  const colors = useMemo<OrbColors>(
    () => ({
      base: dark ? "#070d19" : "#0a1120",
      glow: dark ? "#1d4bb8" : "#3d6fd8",
      rim: dark ? "#D4FF24" : "#2a5ee8",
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
        drag.current.vy = dx * 0.0012;
        drag.current.vx = dy * 0.0012;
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
        camera={{ position: [0, 0, 8], fov: 42 }}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      >
        <Orb colors={colors} drag={drag} />
        <Dust color={colors.rim} />
      </Canvas>
    </div>
  );
}
