import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { Safe3DContainer, type ResolvedQuality } from './QualityContext';
import { StudioLighting } from './StudioLighting';

export interface SpikeTelemetry {
  active: boolean;
  timeMs: number;
  membraneMv: number;
  phase: 'resting' | 'depolarizing' | 'repolarizing' | 'hyperpolarized' | 'synaptic';
}

interface NeuronSceneProps {
  selectedPart: string;
  onSelectPart: (partId: string) => void;
  spikeTriggerId: number;
  onTelemetry?: (t: SpikeTelemetry) => void;
  fallback: React.ReactNode;
}

function hodgkinHuxleyWaveform(localTimeMs: number): { mv: number; phase: SpikeTelemetry['phase'] } {
  // Parametric realistic mammalian AP: resting -70, threshold -55, peak +38, AHP -82
  if (localTimeMs < 0 || localTimeMs > 6) return { mv: -70, phase: 'resting' };
  if (localTimeMs < 1.2) {
    const u = localTimeMs / 1.2;
    return { mv: -70 + 108 * Math.pow(u, 2.2), phase: 'depolarizing' };
  }
  if (localTimeMs < 2.6) {
    const u = (localTimeMs - 1.2) / 1.4;
    return { mv: 38 - 120 * u, phase: 'repolarizing' };
  }
  const u = (localTimeMs - 2.6) / 3.4;
  return { mv: -82 + 12 * u, phase: 'hyperpolarized' };
}

function NeuronRig({
  selectedPart,
  onSelectPart,
  spikeTriggerId,
  onTelemetry,
  quality,
}: {
  selectedPart: string;
  onSelectPart: (partId: string) => void;
  spikeTriggerId: number;
  onTelemetry?: (t: SpikeTelemetry) => void;
  quality: ResolvedQuality;
}) {
  const pulseTimer = useRef<number | null>(null);
  const lastTrigger = useRef(0);
  const lastEmitTime = useRef(0);
  const lightRef = useRef<THREE.PointLight>(null);
  const pulseRingRef = useRef<THREE.Mesh>(null);
  const ntParticlesRef = useRef<THREE.Points>(null);

  // Main axon curve from soma (-1.75) to presynaptic bouton (+1.65)
  const { axonCurve, axonGeo, dendriteGeos, ntPositions, ntVelocities } = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.45, 0.0, 0.0),
      new THREE.Vector3(-0.7, 0.08, 0.05),
      new THREE.Vector3(0.15, -0.05, -0.04),
      new THREE.Vector3(0.95, 0.06, 0.03),
      new THREE.Vector3(1.62, 0.0, 0.0),
    ]);
    const aGeo = new THREE.TubeGeometry(curve, 48, 0.042, 12, false);

    // 6 tapering branching dendrites radiating from Soma at (-1.78, 0, 0)
    const branches: THREE.Vector3[][] = [
      [new THREE.Vector3(-1.82, 0.05, 0), new THREE.Vector3(-2.35, 0.65, 0.25), new THREE.Vector3(-2.85, 1.05, 0.42)],
      [new THREE.Vector3(-1.82, 0.05, 0), new THREE.Vector3(-2.45, 0.48, -0.35), new THREE.Vector3(-2.92, 0.82, -0.58)],
      [new THREE.Vector3(-1.85, 0.0, 0.08), new THREE.Vector3(-2.55, -0.05, 0.55), new THREE.Vector3(-3.05, 0.08, 0.85)],
      [new THREE.Vector3(-1.85, -0.06, -0.05), new THREE.Vector3(-2.42, -0.58, -0.32), new THREE.Vector3(-2.88, -0.95, -0.52)],
      [new THREE.Vector3(-1.78, -0.1, 0.12), new THREE.Vector3(-2.22, -0.75, 0.35), new THREE.Vector3(-2.55, -1.1, 0.55)],
      [new THREE.Vector3(-1.78, 0.16, 0), new THREE.Vector3(-2.05, 0.92, 0.05), new THREE.Vector3(-2.25, 1.32, -0.12)],
    ];
    const dGeos = branches.map(
      (pts) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 20, 0.036, 8, false)
    );

    const count = quality.particles;
    const pos = new Float32Array(count * 3);
    const vel = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = 1.66 + (i % 5) * 0.008;
      pos[i * 3 + 1] = ((i % 7) - 3) * 0.03;
      pos[i * 3 + 2] = (((i * 3) % 7) - 3) * 0.03;
      vel[i * 3] = 0.25 + (i % 4) * 0.08;
      vel[i * 3 + 1] = (((i * 7) % 11) - 5) * 0.04;
      vel[i * 3 + 2] = (((i * 13) % 11) - 5) * 0.04;
    }

    return { axonCurve: curve, axonGeo: aGeo, dendriteGeos: dGeos, ntPositions: pos, ntVelocities: vel };
  }, [quality.particles]);

  useEffect(() => {
    return () => {
      axonGeo.dispose();
      dendriteGeos.forEach((g) => g.dispose());
    };
  }, [axonGeo, dendriteGeos]);

  useEffect(() => {
    if (spikeTriggerId > 0 && spikeTriggerId !== lastTrigger.current) {
      lastTrigger.current = spikeTriggerId;
      pulseTimer.current = 0;
    }
  }, [spikeTriggerId]);

  // Myelin segments positioned at curve parameters t
  const myelinParams = [0.22, 0.44, 0.66, 0.86];

  useFrame((state, delta) => {
    if (pulseTimer.current === null) return;

    // 2.2 seconds visual playback representing ~14 ms biological propagation + synaptic release
    pulseTimer.current += delta;
    const duration = 2.2;
    const progress = pulseTimer.current / duration;

    if (progress >= 1) {
      pulseTimer.current = null;
      if (lightRef.current) lightRef.current.intensity = 0;
      if (pulseRingRef.current) pulseRingRef.current.visible = false;
      if (ntParticlesRef.current) ntParticlesRef.current.visible = false;
      onTelemetry?.({ active: false, timeMs: 0, membraneMv: -70, phase: 'resting' });
      return;
    }

    const axonT = Math.min(1, progress / 0.72);
    if (progress <= 0.72) {
      const pt = axonCurve.getPointAt(axonT);
      if (lightRef.current) {
        lightRef.current.position.copy(pt);
        lightRef.current.intensity = 4.2;
      }
      if (pulseRingRef.current) {
        pulseRingRef.current.visible = true;
        pulseRingRef.current.position.copy(pt);
      }
    } else {
      if (lightRef.current) lightRef.current.intensity = 1.6;
      if (pulseRingRef.current) pulseRingRef.current.visible = false;
    }

    // Neurotransmitter release across synaptic cleft during final 28%
    if (ntParticlesRef.current) {
      if (progress > 0.68) {
        ntParticlesRef.current.visible = true;
        const releaseT = (progress - 0.68) / 0.32;
        const attr = ntParticlesRef.current.geometry.attributes.position as THREE.BufferAttribute;
        for (let i = 0; i < quality.particles; i++) {
          const x = 1.66 + ntVelocities[i * 3] * releaseT * 0.95;
          const y = ntPositions[i * 3 + 1] + ntVelocities[i * 3 + 1] * releaseT;
          const z = ntPositions[i * 3 + 2] + ntVelocities[i * 3 + 2] * releaseT;
          attr.setXYZ(i, Math.min(2.04, x), y, z);
        }
        attr.needsUpdate = true;
      } else {
        ntParticlesRef.current.visible = false;
      }
    }

    // Throttle React telemetry updates to ~15 Hz to keep Android UI smooth
    if (state.clock.elapsedTime - lastEmitTime.current > 0.065) {
      lastEmitTime.current = state.clock.elapsedTime;
      const bioMs = progress * 14.0;
      if (progress > 0.72) {
        onTelemetry?.({
          active: true,
          timeMs: Number(bioMs.toFixed(1)),
          membraneMv: -70,
          phase: 'synaptic',
        });
      } else {
        const wave = hodgkinHuxleyWaveform(bioMs % 6);
        onTelemetry?.({
          active: true,
          timeMs: Number(bioMs.toFixed(1)),
          membraneMv: Math.round(wave.mv),
          phase: wave.phase,
        });
      }
    }
  });

  return (
    <group position={[0.2, 0, 0]}>
      {/* Soma (Cell Body) + Nucleus */}
      <group
        position={[-1.78, 0, 0]}
        onClick={(e) => {
          e.stopPropagation();
          onSelectPart('soma');
        }}
      >
        <mesh scale={[1.18, 0.92, 0.95]}>
          <sphereGeometry args={[0.36, 28, 24]} />
          <meshPhysicalMaterial
            color={selectedPart === 'soma' ? '#38bdf8' : '#4a6b96'}
            roughness={0.28}
            clearcoat={0.5}
            transparent
            opacity={0.78}
          />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.16, 20, 18]} />
          <meshStandardMaterial
            color="#93c5fd"
            emissive="#3b82f6"
            emissiveIntensity={0.65}
            roughness={0.35}
          />
        </mesh>
      </group>

      {/* Dendrites */}
      <group
        onClick={(e) => {
          e.stopPropagation();
          onSelectPart('dendrites');
        }}
      >
        {dendriteGeos.map((geo, idx) => (
          <mesh key={`den-${idx}`} geometry={geo}>
            <meshPhysicalMaterial
              color={selectedPart === 'dendrites' ? '#38bdf8' : '#52739e'}
              roughness={0.42}
              clearcoat={0.25}
            />
          </mesh>
        ))}
      </group>

      {/* Axon Hillock (AIS) */}
      <mesh
        position={[-1.4, 0.01, 0]}
        rotation={[0, 0, -Math.PI / 2]}
        onClick={(e) => {
          e.stopPropagation();
          onSelectPart('hillock');
        }}
      >
        <coneGeometry args={[0.17, 0.34, 18]} />
        <meshStandardMaterial
          color={selectedPart === 'hillock' ? '#22d3ee' : '#6485b5'}
          emissive={selectedPart === 'hillock' ? '#22d3ee' : '#10243d'}
          emissiveIntensity={selectedPart === 'hillock' ? 0.5 : 0.2}
          roughness={0.38}
        />
      </mesh>

      {/* Continuous Axon Shaft */}
      <mesh geometry={axonGeo}>
        <meshStandardMaterial color="#3b5278" roughness={0.45} />
      </mesh>

      {/* Myelin Sheath Internodes */}
      <group
        onClick={(e) => {
          e.stopPropagation();
          onSelectPart('myelin');
        }}
      >
        {myelinParams.map((tVal, idx) => {
          const pt = axonCurve.getPointAt(tVal);
          const tan = axonCurve.getTangentAt(tVal);
          const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), tan);
          return (
            <mesh key={`myelin-${idx}`} position={pt} quaternion={quat}>
              <capsuleGeometry args={[0.115, 0.36, 10, 18]} />
              <meshPhysicalMaterial
                color={selectedPart === 'myelin' ? '#7dd3fc' : '#8aa5cc'}
                roughness={0.24}
                clearcoat={0.62}
                clearcoatRoughness={0.22}
              />
            </mesh>
          );
        })}
      </group>

      {/* Presynaptic Bouton & Postsynaptic Spine across 20nm Synaptic Cleft */}
      <group
        onClick={(e) => {
          e.stopPropagation();
          onSelectPart('synapse');
        }}
      >
        <mesh position={[1.64, 0, 0]} scale={[1.15, 1.35, 1.2]}>
          <sphereGeometry args={[0.14, 18, 16]} />
          <meshPhysicalMaterial
            color={selectedPart === 'synapse' ? '#a78bfa' : '#6b72b8'}
            emissive={selectedPart === 'synapse' ? '#8b5cf6' : '#1e1b4b'}
            emissiveIntensity={0.45}
            roughness={0.32}
          />
        </mesh>
        {/* Postsynaptic spine */}
        <mesh position={[2.12, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <capsuleGeometry args={[0.12, 0.24, 10, 16]} />
          <meshStandardMaterial color="#475e85" roughness={0.44} />
        </mesh>
      </group>

      {/* Traveling Action Potential Ring + Practical Point Light */}
      <mesh ref={pulseRingRef} visible={false}>
        <sphereGeometry args={[0.14, 16, 16]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.85} />
      </mesh>
      <pointLight ref={lightRef} color="#38bdf8" intensity={0} distance={2.4} />

      {/* Neurotransmitter Vesicle Diffusion Cloud */}
      <points ref={ntParticlesRef} visible={false}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[ntPositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial color="#a78bfa" size={0.036} sizeAttenuation transparent opacity={0.92} />
      </points>
    </group>
  );
}

export function NeuronScene({
  selectedPart,
  onSelectPart,
  spikeTriggerId,
  onTelemetry,
  fallback,
}: NeuronSceneProps) {
  return (
    <Safe3DContainer fallback={fallback}>
      {(active, quality) => (
        <Canvas
          dpr={quality.dpr}
          frameloop={active ? 'always' : 'demand'}
          camera={{ position: [0.1, 0.75, 5.9], fov: 41, near: 0.1, far: 40 }}
          gl={{ antialias: quality.tier !== 'low', alpha: true }}
        >
          <StudioLighting enableEnvMap={quality.enableEnvMap} accentColor="#8b5cf6" />
          <NeuronRig
            selectedPart={selectedPart}
            onSelectPart={onSelectPart}
            spikeTriggerId={spikeTriggerId}
            onTelemetry={onTelemetry}
            quality={quality}
          />
          <OrbitControls enablePan={false} minDistance={2.2} maxDistance={7.5} />
        </Canvas>
      )}
    </Safe3DContainer>
  );
}
