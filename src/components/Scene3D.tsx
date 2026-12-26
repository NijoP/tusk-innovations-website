'use client';

import { ContactShadows, Environment, Lightformer, RoundedBox } from '@react-three/drei';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState, type RefObject } from 'react';
import * as THREE from 'three';

/**
 * Real-time 3D, rendered with three.js through react-three-fiber and drei.
 * Geometry is built in code (no model files to download), lit by a
 * procedural studio environment, and shaded with physically based materials.
 * Rotation follows the pointer and the scroll position, with a slow turntable.
 */

export type SceneKind = 'module' | 'agents';

const ORANGE = '#ff4d00';
const CHARCOAL = '#1b1d21';
const damp = THREE.MathUtils.damp;

type Input = { x: number; y: number; scroll: number };

/** Pointer position (-1..1) and how far the scene has scrolled past (0..1). */
function useInput(host: RefObject<HTMLDivElement | null>) {
  const input = useRef<Input>({ x: 0, y: 0, scroll: 0 });
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      input.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      input.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    const onScroll = () => {
      const el = host.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const start = window.innerHeight * 0.55;
      input.current.scroll = THREE.MathUtils.clamp((start - (r.top + r.height / 2)) / (window.innerHeight * 0.9), 0, 1);
    };
    onScroll();
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [host]);
  return input;
}

function Studio() {
  return (
    <>
      <ambientLight intensity={0.35} />
      <directionalLight
        castShadow
        position={[4, 7, 5]}
        intensity={1.7}
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0004}
        shadow-normalBias={0.02}
      >
        <orthographicCamera attach="shadow-camera" args={[-4, 4, 4, -4, 1, 20]} />
      </directionalLight>
      <Environment resolution={256} frames={1}>
        <color attach="background" args={['#ffffff']} />
        <Lightformer intensity={2.2} position={[0, 6, 0]} rotation-x={Math.PI / 2} scale={[10, 10, 1]} />
        <Lightformer intensity={2.2} position={[-6, 2, 2]} rotation-y={Math.PI / 2} scale={[8, 3, 1]} />
        <Lightformer intensity={1.6} position={[6, 1, -2]} rotation-y={-Math.PI / 2} scale={[8, 2, 1]} />
        <Lightformer intensity={1.2} color="#ffd9c7" position={[0, 1, 7]} scale={[6, 2, 1]} />
        <Lightformer intensity={0.6} color="#20242a" position={[0, -5, 0]} rotation-x={-Math.PI / 2} scale={[10, 10, 1]} />
      </Environment>
    </>
  );
}

/** Small parts placed many times with one draw call. */
function Parts({
  items,
  children,
}: {
  items: { p: [number, number, number]; s: [number, number, number] }[];
  children: React.ReactNode;
}) {
  const ref = useRef<THREE.InstancedMesh>(null);
  useEffect(() => {
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    items.forEach((it, i) => {
      m.compose(new THREE.Vector3(...it.p), q, new THREE.Vector3(...it.s));
      ref.current?.setMatrixAt(i, m);
    });
    if (ref.current) ref.current.instanceMatrix.needsUpdate = true;
  }, [items]);
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, items.length]} castShadow receiveShadow>
      {children}
    </instancedMesh>
  );
}

/** An embedded compute module: machined base, white board, parts, anodised heat sink. */
function Module({ input, still }: { input: RefObject<Input>; still: boolean }) {
  const root = useRef<THREE.Group>(null);
  const base = useRef<THREE.Group>(null);
  const parts = useRef<THREE.Group>(null);
  const sink = useRef<THREE.Group>(null);
  const spin = useRef(0);

  const layout = useMemo(() => {
    const chips: { p: [number, number, number]; s: [number, number, number] }[] = [
      { p: [-1.02, 0.07, -0.95], s: [0.52, 0.1, 0.52] },
      { p: [-1.02, 0.07, -0.2], s: [0.4, 0.09, 0.62] },
      { p: [0.98, 0.07, 0.98], s: [0.56, 0.1, 0.4] },
      { p: [0.2, 0.07, 1.08], s: [0.44, 0.09, 0.3] },
      { p: [1.08, 0.07, -0.25], s: [0.3, 0.08, 0.5] },
    ];
    const passives: { p: [number, number, number]; s: [number, number, number] }[] = [];
    for (let i = 0; i < 9; i++) passives.push({ p: [-1.3 + i * 0.13, 0.045, 0.62], s: [0.07, 0.05, 0.13] });
    for (let i = 0; i < 6; i++) passives.push({ p: [0.78, 0.045, -1.28 + i * 0.13], s: [0.14, 0.05, 0.07] });
    for (let i = 0; i < 5; i++) passives.push({ p: [-0.5 + i * 0.13, 0.045, -1.12], s: [0.07, 0.05, 0.13] });
    const caps: { p: [number, number, number]; s: [number, number, number] }[] = [
      { p: [-0.42, 0.14, 1.12], s: [1, 1, 1] },
      { p: [-0.78, 0.14, 1.12], s: [1, 1, 1] },
      { p: [-1.14, 0.14, 1.12], s: [1, 1, 1] },
      { p: [1.16, 0.11, -0.95], s: [0.75, 0.75, 0.75] },
    ];
    const pins: { p: [number, number, number]; s: [number, number, number] }[] = [];
    for (let i = 0; i < 14; i++)
      for (let j = 0; j < 2; j++) pins.push({ p: [-0.97 + i * 0.15, 0.13, -1.34 + j * 0.13 - 0.02], s: [1, 1, 1] });
    const traces: { p: [number, number, number]; s: [number, number, number] }[] = [];
    for (let i = 0; i < 7; i++) traces.push({ p: [-0.95 + i * 0.09, 0.003, 0.05], s: [0.03, 0.006, 0.9] });
    for (let i = 0; i < 6; i++) traces.push({ p: [0.9, 0.003, 0.25 + i * 0.09], s: [0.55, 0.006, 0.03] });
    const fins: { p: [number, number, number]; s: [number, number, number] }[] = [];
    for (let i = 0; i < 11; i++) fins.push({ p: [-0.55 + i * 0.11, 0.26, 0], s: [0.045, 0.42, 1.18] });
    return { chips, passives, caps, pins, traces, fins };
  }, []);

  useFrame((_, dt) => {
    const g = root.current;
    const i = input.current;
    if (!g || !i) return;
    const d = Math.min(dt, 0.05);
    if (!still) spin.current += d * 0.07;
    const open = THREE.MathUtils.smoothstep(i.scroll, 0.05, 0.75);
    g.rotation.y = damp(g.rotation.y, -0.62 + spin.current + i.x * 0.32 + i.scroll * 0.9, 4, d);
    g.rotation.x = damp(g.rotation.x, 0.62 + i.y * 0.14 - open * 0.2, 4, d);
    if (base.current) base.current.position.y = damp(base.current.position.y, -0.16 - open * 0.55, 5, d);
    if (parts.current) parts.current.position.y = damp(parts.current.position.y, 0.05 + open * 0.42, 5, d);
    if (sink.current) sink.current.position.y = damp(sink.current.position.y, 0.2 + open * 1.15, 5, d);
  });

  return (
    <group ref={root} rotation={[0.62, -0.62, 0]}>
      {/* machined aluminium carrier */}
      <group ref={base} position={[0, -0.16, 0]}>
        <RoundedBox args={[3.5, 0.2, 3.5]} radius={0.07} smoothness={5} castShadow receiveShadow>
          <meshStandardMaterial color="#2b2e33" metalness={0.9} roughness={0.38} />
        </RoundedBox>
        {[-1.5, 1.5].map((x) =>
          [-1.5, 1.5].map((z) => (
            <mesh key={`${x}${z}`} position={[x, 0.11, z]} castShadow>
              <cylinderGeometry args={[0.09, 0.09, 0.06, 24]} />
              <meshStandardMaterial color="#8d9299" metalness={1} roughness={0.25} />
            </mesh>
          )),
        )}
      </group>

      {/* board, white solder mask */}
      <RoundedBox args={[3.1, 0.07, 3.1]} radius={0.03} smoothness={4} castShadow receiveShadow>
        <meshPhysicalMaterial color="#eceeef" roughness={0.6} clearcoat={0.5} clearcoatRoughness={0.4} />
      </RoundedBox>

      <group ref={parts} position={[0, 0.05, 0]}>
        <Parts items={layout.traces}>
          <boxGeometry />
          <meshStandardMaterial color={ORANGE} roughness={0.5} metalness={0.2} />
        </Parts>
        <Parts items={layout.chips}>
          <boxGeometry />
          <meshPhysicalMaterial color={CHARCOAL} roughness={0.38} clearcoat={0.4} />
        </Parts>
        <Parts items={layout.passives}>
          <boxGeometry />
          <meshStandardMaterial color="#c9b59a" roughness={0.5} metalness={0.3} />
        </Parts>
        <Parts items={layout.caps}>
          <cylinderGeometry args={[0.13, 0.13, 0.26, 28]} />
          <meshStandardMaterial color="#c4c8ce" metalness={1} roughness={0.22} />
        </Parts>
        <Parts items={layout.pins}>
          <boxGeometry args={[0.045, 0.2, 0.045]} />
          <meshStandardMaterial color="#e2b34f" metalness={1} roughness={0.25} />
        </Parts>
        <mesh position={[0.02, 0.06, -1.3]} castShadow receiveShadow>
          <boxGeometry args={[2.2, 0.09, 0.34]} />
          <meshPhysicalMaterial color={CHARCOAL} roughness={0.5} />
        </mesh>
        {/* processor */}
        <RoundedBox args={[1.4, 0.1, 1.4]} radius={0.02} position={[-0.02, 0.06, 0.02]} castShadow receiveShadow>
          <meshPhysicalMaterial color="#23262b" roughness={0.45} />
        </RoundedBox>
        <RoundedBox args={[1.05, 0.06, 1.05]} radius={0.02} position={[-0.02, 0.14, 0.02]} castShadow receiveShadow>
          <meshStandardMaterial color="#e4e6e9" metalness={1} roughness={0.18} />
        </RoundedBox>
        {/* connectors */}
        <RoundedBox args={[0.5, 0.3, 0.72]} radius={0.03} position={[1.28, 0.16, 0.42]} castShadow receiveShadow>
          <meshPhysicalMaterial color={ORANGE} roughness={0.4} clearcoat={0.5} />
        </RoundedBox>
        <RoundedBox args={[0.62, 0.34, 0.5]} radius={0.03} position={[-1.2, 0.18, 0.45]} castShadow receiveShadow>
          <meshStandardMaterial color="#d7dade" metalness={1} roughness={0.28} />
        </RoundedBox>
      </group>

      {/* anodised heat sink */}
      <group ref={sink} position={[0, 0.2, 0]}>
        <RoundedBox args={[1.3, 0.08, 1.3]} radius={0.02} position={[-0.02, 0.05, 0.02]} castShadow receiveShadow>
          <meshStandardMaterial color={ORANGE} metalness={0.85} roughness={0.36} />
        </RoundedBox>
        <group position={[-0.02, 0.03, 0.02]}>
          <Parts items={layout.fins}>
            <boxGeometry />
            <meshStandardMaterial color={ORANGE} metalness={0.85} roughness={0.36} />
          </Parts>
        </group>
      </group>
    </group>
  );
}

/** A team of agents around the business they serve: six nodes linked to one core. */
function Agents({ input, still }: { input: RefObject<Input>; still: boolean }) {
  const root = useRef<THREE.Group>(null);
  const ring = useRef<THREE.Group>(null);
  const spin = useRef(0);
  const nodes = useMemo(
    () =>
      Array.from({ length: 6 }, (_, i) => {
        const a = (i / 6) * Math.PI * 2;
        const r = 1.75;
        const y = i % 2 === 0 ? 0.28 : -0.28;
        return { a, pos: new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r) };
      }),
    [],
  );
  const up = useMemo(() => new THREE.Vector3(0, 1, 0), []);

  useFrame((_, dt) => {
    const g = root.current;
    const i = input.current;
    if (!g || !i) return;
    const d = Math.min(dt, 0.05);
    if (!still) spin.current += d * 0.1;
    g.rotation.y = damp(g.rotation.y, i.x * 0.4 + i.scroll * 0.8, 4, d);
    g.rotation.x = damp(g.rotation.x, 0.42 + i.y * 0.16, 4, d);
    if (ring.current) ring.current.rotation.y = spin.current;
  });

  return (
    <group ref={root} rotation={[0.42, 0, 0]}>
      <mesh castShadow>
        <sphereGeometry args={[0.72, 64, 64]} />
        <meshPhysicalMaterial color={ORANGE} roughness={0.28} clearcoat={1} clearcoatRoughness={0.12} />
      </mesh>
      <mesh rotation-x={Math.PI / 2}>
        <torusGeometry args={[1.75, 0.012, 12, 160]} />
        <meshStandardMaterial color="#9ba1a9" metalness={1} roughness={0.3} />
      </mesh>
      <group ref={ring}>
        {nodes.map((n, i) => {
          const len = n.pos.length();
          const q = new THREE.Quaternion().setFromUnitVectors(up, n.pos.clone().normalize());
          return (
            <group key={i}>
              <mesh position={n.pos.clone().multiplyScalar(0.5)} quaternion={q}>
                <cylinderGeometry args={[0.018, 0.018, len, 12]} />
                <meshStandardMaterial color="#b9bec5" metalness={1} roughness={0.25} />
              </mesh>
              <mesh position={n.pos} castShadow>
                <sphereGeometry args={[i === 1 ? 0.34 : 0.3, 48, 48]} />
                {i === 1 ? (
                  <meshPhysicalMaterial color={CHARCOAL} roughness={0.3} clearcoat={1} clearcoatRoughness={0.15} />
                ) : (
                  <meshPhysicalMaterial color="#fafafa" roughness={0.22} clearcoat={1} clearcoatRoughness={0.1} />
                )}
              </mesh>
            </group>
          );
        })}
      </group>
    </group>
  );
}

/** Keeps the subject the same apparent size whatever the canvas shape. */
function Fit({ children, size }: { children: React.ReactNode; size: number }) {
  const { width, height } = useThree((s) => s.viewport);
  const s = Math.min(width, height * 1.04) / size;
  return <group scale={s}>{children}</group>;
}

export default function Scene3D({ kind }: { kind: SceneKind }) {
  const host = useRef<HTMLDivElement>(null);
  const input = useInput(host);
  const [visible, setVisible] = useState(true);
  const [still, setStill] = useState(false);
  const [coarse, setCoarse] = useState(false);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(Boolean(e?.isIntersecting)), { rootMargin: '120px' });
    io.observe(el);
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)');
    const cp = window.matchMedia('(pointer: coarse)');
    const sync = () => {
      setStill(rm.matches);
      setCoarse(cp.matches);
    };
    sync();
    rm.addEventListener('change', sync);
    return () => {
      io.disconnect();
      rm.removeEventListener('change', sync);
    };
  }, []);

  return (
    <div ref={host} className="scene-canvas">
      <Canvas
        shadows="percentage"
        dpr={[1, coarse ? 1.5 : 2]}
        frameloop={visible ? 'always' : 'never'}
        camera={{ position: [0, 2.1, 9], fov: 30 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        style={{ touchAction: 'pan-y', pointerEvents: 'none' }}
        onCreated={({ gl, camera }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 0.92;
          camera.lookAt(0, 0, 0);
        }}
      >
        <Studio />
        <Fit size={kind === 'module' ? 4.7 : 4.6}>
          {kind === 'module' ? <Module input={input} still={still} /> : <Agents input={input} still={still} />}
        </Fit>
        <ContactShadows position={[0, -1.55, 0]} opacity={0.32} scale={12} blur={2.6} far={4} resolution={512} color="#16181b" />
      </Canvas>
    </div>
  );
}
