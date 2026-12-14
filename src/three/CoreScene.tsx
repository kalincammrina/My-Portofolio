import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, type RefObject } from "react";
import * as THREE from "three";
import { useTheme } from "../lib/theme";

export type CoreMode = "cloud" | "mobile" | "ai" | "security";

type DragState = { vx: number; vy: number };

const geometryFactories: Record<CoreMode, () => THREE.BufferGeometry> = {
  cloud: () => new THREE.IcosahedronGeometry(2.15, 1),
  mobile: () => new THREE.BoxGeometry(2.7, 2.7, 2.7, 2, 2, 2),
  ai: () => new THREE.TorusKnotGeometry(1.45, 0.44, 140, 20),
  security: () => new THREE.OctahedronGeometry(2.3, 1),
};

function CoreShape({
  mode,
  drag,
  color,
  accent,
}: {
  mode: CoreMode;
  drag: RefObject<DragState>;
  color: string;
  accent: string;
}) {
  const group = useRef<THREE.Group>(null);
  const appear = useRef(0);
  const edges = useMemo(() => new THREE.EdgesGeometry(geometryFactories[mode]()), [mode]);

  useEffect(() => {
    appear.current = 0;
  }, [mode]);

  useEffect(() => () => edges.dispose(), [edges]);

  useFrame((state, delta) => {
    appear.current = Math.min(1, appear.current + delta * 2.8);
    const node = group.current;
    if (!node) return;

    node.scale.setScalar(0.78 + appear.current * 0.22);
    node.rotation.y += 0.0025 + drag.current.vy;
    node.rotation.x += drag.current.vx + state.pointer.y * 0.0008;
    node.rotation.y += state.pointer.x * 0.0012;

    drag.current.vx *= 0.94;
    drag.current.vy *= 0.94;
  });

  return (
    <group ref={group}>
      <lineSegments>
        <primitive object={edges} attach="geometry" />
        <lineBasicMaterial color={color} transparent opacity={0.85} blending={THREE.AdditiveBlending} />
      </lineSegments>

      <mesh scale={0.985}>
        <primitive object={geometryFactories[mode]()} attach="geometry" />
        <meshBasicMaterial color={color} wireframe transparent opacity={0.16} />
      </mesh>

      <mesh scale={1}>
        <sphereGeometry args={[2.9, 32, 24]} />
        <meshBasicMaterial color={accent} wireframe transparent opacity={0.045} />
      </mesh>
    </group>
  );
}

function Satellites({ color, accent }: { color: string; accent: string }) {
  const group = useRef<THREE.Group>(null);
  const items = useMemo(
    () =>
      Array.from({ length: 7 }, (_, index) => {
        const angle = (index / 7) * Math.PI * 2;
        return {
          position: [Math.cos(angle) * 3.45, Math.sin(angle * 2.2) * 0.9, Math.sin(angle) * 3.45] as [
            number,
            number,
            number,
          ],
          scale: 0.07 + (index % 3) * 0.04,
          color: index % 2 === 0 ? color : accent,
        };
      }),
    [color, accent],
  );

  useFrame((_, delta) => {
    if (group.current) group.current.rotation.y += delta * 0.22;
  });

  return (
    <group ref={group}>
      {items.map((item, index) => (
        <mesh key={index} position={item.position} scale={item.scale}>
          <octahedronGeometry args={[1, 0]} />
          <meshBasicMaterial color={item.color} />
        </mesh>
      ))}
    </group>
  );
}

export default function CoreCanvas({ mode }: { mode: CoreMode }) {
  const { mode: themeMode } = useTheme();
  const dark = themeMode === "dark";
  const color = dark ? "#D4FF24" : "#1558C9";
  const accent = dark ? "#4C7BFF" : "#6E9BE8";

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
        drag.current.vy = dx * 0.0011;
        drag.current.vx = dy * 0.0011;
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
        dpr={[1, 1.8]}
        camera={{ position: [0, 0, 8], fov: 45 }}
        gl={{ alpha: true, antialias: true }}
      >
        <CoreShape mode={mode} drag={drag} color={color} accent={accent} />
        <Satellites color={color} accent={accent} />
      </Canvas>
    </div>
  );
}
