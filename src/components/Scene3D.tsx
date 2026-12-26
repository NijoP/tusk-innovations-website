'use client';

import { Center, ContactShadows, Environment, useGLTF } from '@react-three/drei';
import { Canvas, useFrame } from '@react-three/fiber';
import { Suspense, useEffect, useMemo, useRef, useState, type RefObject } from 'react';
import * as THREE from 'three';

/**
 * Viewer for a real exported model (.glb / .gltf from KiCad, EasyEDA or
 * Blender). It draws no geometry of its own: the model's own PBR materials
 * are lit by a studio HDRI served from this site, with a soft contact shadow
 * on the white page. Rotation follows the pointer and the scroll position.
 *
 * Files may be meshopt-compressed. Draco is not enabled, because its decoder
 * would have to be fetched from a third-party CDN.
 */

const HDRI = '/hdri/studio_small_03_1k.hdr';
const damp = THREE.MathUtils.damp;

type Input = { x: number; y: number; scroll: number };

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

function Model({ src, input }: { src: string; input: RefObject<Input> }) {
  const { scene } = useGLTF(src, false, true);
  const rig = useRef<THREE.Group>(null);

  // Whatever units the file was exported in, show it at one size.
  const fit = useMemo(() => {
    const size = new THREE.Box3().setFromObject(scene).getSize(new THREE.Vector3());
    const scale = 2.1 / Math.max(size.x, size.y, size.z, 1e-6);
    return { scale, floor: -(size.length() * scale) / 2 - 0.02 };
  }, [scene]);

  useEffect(() => {
    scene.traverse((o) => {
      if ((o as THREE.Mesh).isMesh) {
        o.castShadow = true;
        o.receiveShadow = true;
      }
    });
  }, [scene]);

  useFrame((_, dt) => {
    const g = rig.current;
    const i = input.current;
    if (!g || !i) return;
    const d = Math.min(dt, 0.05);
    g.rotation.y = damp(g.rotation.y, -0.5 + i.x * 0.35 + i.scroll * 0.9, 4, d);
    g.rotation.x = damp(g.rotation.x, 0.35 + i.y * 0.15, 4, d);
  });

  return (
    <>
      <group ref={rig} rotation={[0.35, -0.5, 0]} scale={fit.scale}>
        <Center>
          <primitive object={scene} />
        </Center>
      </group>
      <ContactShadows position={[0, fit.floor * 0.72, 0]} opacity={0.3} scale={8} blur={2.6} far={3} resolution={512} color="#15171a" />
    </>
  );
}

export default function Scene3D({ src }: { src: string }) {
  const host = useRef<HTMLDivElement>(null);
  const input = useInput(host);
  const [visible, setVisible] = useState(true);
  const [coarse, setCoarse] = useState(false);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(Boolean(e?.isIntersecting)), { rootMargin: '120px' });
    io.observe(el);
    setCoarse(window.matchMedia('(pointer: coarse)').matches);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={host} className="scene-canvas">
      <Canvas
        shadows="percentage"
        dpr={[1, coarse ? 1.5 : 2]}
        frameloop={visible ? 'always' : 'never'}
        camera={{ position: [0, 0.4, 6.4], fov: 28 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        style={{ touchAction: 'pan-y', pointerEvents: 'none' }}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1;
        }}
      >
        <Suspense fallback={null}>
          <Environment files={HDRI} />
          <directionalLight castShadow position={[3, 6, 4]} intensity={1.2} shadow-mapSize={[1024, 1024]} shadow-bias={-0.0004} />
          <Model src={src} input={input} />
        </Suspense>
      </Canvas>
    </div>
  );
}
