import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { Safe3DContainer, type ResolvedQuality } from './QualityContext';
import { StudioLighting } from './StudioLighting';

interface MemorySceneProps {
  ltpStrength: number; // 0 to 100
  isTetanusActive: boolean;
  fallback: React.ReactNode;
}

function SynapseLtpRig({
  ltpStrength,
  isTetanusActive,
  quality,
}: {
  ltpStrength: number;
  isTetanusActive: boolean;
  quality: ResolvedQuality;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const caRef = useRef<THREE.Points>(null);

  // Scale spine enlargement with LTP (structural F-actin remodeling)
  const spineScale = 1 + (ltpStrength / 100) * 0.48;
  const ampaCount = 2 + Math.round((ltpStrength / 100) * 6);

  const caPositions = useMemo(() => {
    const arr = new Float32Array(quality.particles * 3);
    for (let i = 0; i < quality.particles; i++) {
      arr[i * 3] = (((i * 7) % 13) - 6) * 0.04;
      arr[i * 3 + 1] = ((i % 10) / 10) * 0.65 - 0.1;
      arr[i * 3 + 2] = (((i * 11) % 13) - 6) * 0.04;
    }
    return arr;
  }, [quality.particles]);

  useFrame((state, delta) => {
    if (!quality.reducedMotion && groupRef.current) {
      groupRef.current.rotation.y += delta * 0.14;
    }
    if (caRef.current && isTetanusActive) {
      const attr = caRef.current.geometry.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < quality.particles; i++) {
        let y = attr.getY(i) - delta * 0.85;
        if (y < -0.55) y = 0.28 + ((i % 5) * 0.05);
        attr.setY(i, y);
      }
      attr.needsUpdate = true;
    }
    void state;
  });

  return (
    <group ref={groupRef}>
      {/* Presynaptic Bouton (Top) */}
      <mesh position={[0, 0.85, 0]} scale={[1.15, 0.88, 1.15]}>
        <sphereGeometry args={[0.52, 24, 20]} />
        <meshPhysicalMaterial
          color="#4c6b9c"
          roughness={0.34}
          clearcoat={0.4}
          transparent
          opacity={0.86}
        />
      </mesh>
      {/* Presynaptic Axon Stem */}
      <mesh position={[0, 1.45, 0]}>
        <cylinderGeometry args={[0.14, 0.2, 0.7, 16]} />
        <meshStandardMaterial color="#3c557d" roughness={0.45} />
      </mesh>

      {/* Postsynaptic Dendritic Spine Head (enlarges structurally with LTP) */}
      <mesh position={[0, -0.35, 0]} scale={[spineScale, spineScale * 0.85, spineScale]}>
        <sphereGeometry args={[0.48, 24, 20]} />
        <meshPhysicalMaterial
          color="#5473a8"
          emissive="#1e3a8a"
          emissiveIntensity={0.18 + (ltpStrength / 100) * 0.35}
          roughness={0.32}
          clearcoat={0.42}
        />
      </mesh>
      {/* Spine Neck connecting to Dendrite Shaft */}
      <mesh position={[0, -0.88, 0]}>
        <cylinderGeometry args={[0.13 * spineScale, 0.16, 0.62, 16]} />
        <meshStandardMaterial color="#3f5982" roughness={0.45} />
      </mesh>
      <mesh position={[0, -1.25, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.2, 0.2, 2.6, 16]} />
        <meshStandardMaterial color="#344a6e" roughness={0.5} />
      </mesh>

      {/* Inserted AMPA Receptor Clusters on Postsynaptic Density */}
      {Array.from({ length: ampaCount }).map((_, idx) => {
        const angle = (idx / ampaCount) * Math.PI * 2;
        const r = 0.22 * spineScale;
        return (
          <mesh
            key={`ampa-${idx}`}
            position={[Math.cos(angle) * r, 0.05 * spineScale, Math.sin(angle) * r]}
          >
            <cylinderGeometry args={[0.045, 0.038, 0.11, 10]} />
            <meshStandardMaterial
              color="#38bdf8"
              emissive="#38bdf8"
              emissiveIntensity={0.65}
              roughness={0.25}
            />
          </mesh>
        );
      })}

      {/* NMDA Receptor Complex (Central) */}
      <mesh position={[0, 0.08 * spineScale, 0]}>
        <cylinderGeometry args={[0.065, 0.055, 0.14, 12]} />
        <meshStandardMaterial
          color="#a78bfa"
          emissive="#8b5cf6"
          emissiveIntensity={isTetanusActive ? 1.1 : 0.4}
          roughness={0.25}
        />
      </mesh>

      {/* Ca2+ Influx & Glutamate Particle Stream during Tetanus */}
      {isTetanusActive && (
        <points ref={caRef}>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[caPositions, 3]} />
          </bufferGeometry>
          <pointsMaterial color="#34d399" size={0.042} sizeAttenuation transparent opacity={0.95} />
        </points>
      )}
    </group>
  );
}

export function MemoryScene({ ltpStrength, isTetanusActive, fallback }: MemorySceneProps) {
  return (
    <Safe3DContainer fallback={fallback}>
      {(active, quality) => (
        <Canvas
          dpr={quality.dpr}
          frameloop={active ? 'always' : 'demand'}
          camera={{ position: [2.1, 0.55, 2.3], fov: 38 }}
          gl={{ antialias: quality.tier !== 'low', alpha: true }}
        >
          <StudioLighting enableEnvMap={quality.enableEnvMap} accentColor="#34d399" />
          <SynapseLtpRig
            ltpStrength={ltpStrength}
            isTetanusActive={isTetanusActive}
            quality={quality}
          />
          <OrbitControls enablePan={false} minDistance={1.8} maxDistance={4.8} />
        </Canvas>
      )}
    </Safe3DContainer>
  );
}
