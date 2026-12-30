import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { Safe3DContainer, type ResolvedQuality } from './QualityContext';
import { StudioLighting } from './StudioLighting';

export type ConsciousnessModelId = 'gnwt' | 'iit' | 'predictive' | 'hot';

interface ConsciousnessSceneProps {
  model: ConsciousnessModelId;
  fallback: React.ReactNode;
}

const CORTICAL_NODES: { id: string; pos: [number, number, number]; zone: string }[] = [
  { id: 'dlpfc-l', pos: [-0.45, 0.35, 0.85], zone: 'frontal' },
  { id: 'dlpfc-r', pos: [0.45, 0.35, 0.85], zone: 'frontal' },
  { id: 'acc', pos: [0, 0.42, 0.45], zone: 'frontal' },
  { id: 'par-l', pos: [-0.52, 0.52, -0.35], zone: 'parietal' },
  { id: 'par-r', pos: [0.52, 0.52, -0.35], zone: 'parietal' },
  { id: 'post-l', pos: [-0.38, 0.08, -0.88], zone: 'posterior' },
  { id: 'post-r', pos: [0.38, 0.08, -0.88], zone: 'posterior' },
  { id: 'temp-l', pos: [-0.72, -0.15, -0.05], zone: 'posterior' },
  { id: 'temp-r', pos: [0.72, -0.15, -0.05], zone: 'posterior' },
  { id: 'thal', pos: [0, 0.0, -0.05], zone: 'thalamic' },
];

function ConsciousnessRig({
  model,
  quality,
}: {
  model: ConsciousnessModelId;
  quality: ResolvedQuality;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const packetRef = useRef<THREE.Mesh>(null);

  const activeEdges = useMemo(() => {
    const byId = Object.fromEntries(CORTICAL_NODES.map((n) => [n.id, new THREE.Vector3(...n.pos)]));
    const pairs: [string, string][] =
      model === 'gnwt'
        ? [
            ['thal', 'dlpfc-l'],
            ['thal', 'dlpfc-r'],
            ['dlpfc-l', 'par-l'],
            ['dlpfc-r', 'par-r'],
            ['dlpfc-l', 'dlpfc-r'],
            ['par-l', 'post-l'],
            ['par-r', 'post-r'],
            ['acc', 'dlpfc-l'],
            ['acc', 'dlpfc-r'],
          ]
        : model === 'iit'
        ? [
            ['post-l', 'post-r'],
            ['post-l', 'par-l'],
            ['post-r', 'par-r'],
            ['post-l', 'temp-l'],
            ['post-r', 'temp-r'],
            ['par-l', 'temp-l'],
            ['par-r', 'temp-r'],
            ['par-l', 'par-r'],
          ]
        : model === 'predictive'
        ? [
            ['dlpfc-l', 'par-l'],
            ['par-l', 'post-l'],
            ['dlpfc-r', 'par-r'],
            ['par-r', 'post-r'],
            ['thal', 'post-l'],
            ['thal', 'post-r'],
            ['acc', 'thal'],
          ]
        : [
            ['dlpfc-l', 'acc'],
            ['dlpfc-r', 'acc'],
            ['dlpfc-l', 'dlpfc-r'],
            ['dlpfc-l', 'temp-l'],
            ['dlpfc-r', 'temp-r'],
          ];

    return pairs.map(([a, b]) => {
      const curve = new THREE.CatmullRomCurve3([
        byId[a],
        byId[a].clone().lerp(byId[b], 0.5).add(new THREE.Vector3(0, 0.14, 0)),
        byId[b],
      ]);
      return {
        key: `${a}-${b}`,
        curve,
        geo: new THREE.TubeGeometry(curve, 20, 0.014, 8, false),
      };
    });
  }, [model]);

  useEffect(() => {
    return () => {
      activeEdges.forEach((e) => e.geo.dispose());
    };
  }, [activeEdges]);

  const accentHex =
    model === 'gnwt'
      ? '#38bdf8'
      : model === 'iit'
      ? '#8b5cf6'
      : model === 'predictive'
      ? '#34d399'
      : '#60a5fa';

  useFrame((state, delta) => {
    if (!quality.reducedMotion && groupRef.current) {
      groupRef.current.rotation.y += delta * 0.12;
    }
    if (packetRef.current && activeEdges.length > 0) {
      const t = (state.clock.elapsedTime * 0.55) % 1;
      const idx = Math.floor(state.clock.elapsedTime * 0.55) % activeEdges.length;
      packetRef.current.position.copy(activeEdges[idx].curve.getPointAt(t));
    }
  });

  const isNodeActive = (zone: string) => {
    if (model === 'gnwt') return zone === 'frontal' || zone === 'parietal' || zone === 'thalamic';
    if (model === 'iit') return zone === 'posterior' || zone === 'parietal';
    if (model === 'predictive') return true;
    return zone === 'frontal';
  };

  return (
    <group ref={groupRef}>
      {/* Translucent Glass Cranial Cortical Envelope */}
      <mesh scale={[0.92, 0.84, 1.18]} position={[0, 0.1, 0]}>
        <sphereGeometry args={[1.05, quality.segments, quality.segments]} />
        <meshPhysicalMaterial
          color="#46638f"
          roughness={0.14}
          clearcoat={0.5}
          transparent
          opacity={0.12}
          depthWrite={false}
        />
      </mesh>

      {/* Cortical & Thalamic Nodes */}
      {CORTICAL_NODES.map((node) => {
        const active = isNodeActive(node.zone);
        return (
          <mesh key={node.id} position={node.pos}>
            <sphereGeometry args={[active ? 0.068 : 0.042, 16, 16]} />
            <meshStandardMaterial
              color={active ? accentHex : '#3b4e6b'}
              emissive={active ? accentHex : '#000000'}
              emissiveIntensity={active ? 0.85 : 0}
              roughness={0.3}
            />
          </mesh>
        );
      })}

      {/* Theoretical Connectivity Tracts */}
      {activeEdges.map((edge) => (
        <mesh key={edge.key} geometry={edge.geo}>
          <meshBasicMaterial color={accentHex} transparent opacity={0.55} />
        </mesh>
      ))}

      <mesh ref={packetRef}>
        <sphereGeometry args={[0.032, 12, 12]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
    </group>
  );
}

export function ConsciousnessScene({ model, fallback }: ConsciousnessSceneProps) {
  const accentColor =
    model === 'iit' ? '#8b5cf6' : model === 'predictive' ? '#34d399' : '#38bdf8';

  return (
    <Safe3DContainer fallback={fallback}>
      {(active, quality) => (
        <Canvas
          dpr={quality.dpr}
          frameloop={active ? 'always' : 'demand'}
          camera={{ position: [2.2, 0.68, 2.35], fov: 38 }}
          gl={{ antialias: quality.tier !== 'low', alpha: true }}
        >
          <StudioLighting enableEnvMap={quality.enableEnvMap} accentColor={accentColor} />
          <ConsciousnessRig model={model} quality={quality} />
          <OrbitControls enablePan={false} minDistance={1.8} maxDistance={4.5} />
        </Canvas>
      )}
    </Safe3DContainer>
  );
}
