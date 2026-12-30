import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { BRAIN_REGIONS } from '../data/metadata';
import type { Language } from '../types/knowledge';
import { Safe3DContainer, type ResolvedQuality } from './QualityContext';
import { StudioLighting } from './StudioLighting';

export type BrainViewMode = 'whole' | 'sagittal' | 'translucent';
export type BrainCameraPreset = 'perspective' | 'anterior' | 'lateral' | 'dorsal' | 'sagittal';

interface BrainSceneProps {
  mode?: BrainViewMode;
  selectedRegionId?: string | null;
  onSelectRegion?: (id: string) => void;
  showLabels?: boolean;
  neuralActivity?: boolean;
  cameraPreset?: BrainCameraPreset;
  interactive?: boolean;
  autoRotate?: boolean;
  lang?: Language;
  fallback?: React.ReactNode;
}

// Deterministic multi-harmonic pseudo-noise for realistic cortical gyri and sulci
function gyralFolding(x: number, y: number, z: number): number {
  const n1 = Math.sin(x * 7.2 + y * 5.8 + z * 6.4);
  const n2 = Math.cos(y * 9.4 - z * 7.8 + x * 4.1);
  const n3 = Math.sin(z * 12.6 + x * 8.9 - y * 6.2);
  const n4 = Math.cos((x + y + z) * 14.5 + n1 * 1.4);
  const combined = n1 * 0.38 + n2 * 0.32 + n3 * 0.2 + n4 * 0.1;
  // Ridge-like folding: broad rounded gyri, sharp narrow sulcal crevices
  return 1.0 - Math.pow(Math.abs(combined), 0.72) * 1.35;
}

function classifyCorticalRegion(x: number, y: number, z: number): string {
  if (z > 0.44) return 'prefrontal';
  if (z < -0.72) return 'occipital';
  if (y < 0.08 && Math.abs(x) > 0.34 && z > -0.45 && z < 0.45) return 'temporal';
  return 'motor_parietal';
}

function createHemisphereGeometry(
  side: 'left' | 'right',
  segments: number,
  selectedRegionId: string | null | undefined
): THREE.BufferGeometry {
  const sign = side === 'left' ? -1 : 1;
  const geo = new THREE.SphereGeometry(1, segments, segments);
  const pos = geo.attributes.position;
  const colors = new Float32Array(pos.count * 3);

  const baseCrown = new THREE.Color('#6b7f9e');
  const sulcusDark = new THREE.Color('#192438');
  const highlightCol = new THREE.Color('#38bdf8');

  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    // Flatten medial longitudinal fissure side, keep lateral convex
    const rawLateral = x * sign;
    const medialFlatten = rawLateral < 0 ? rawLateral * 0.12 : rawLateral * 0.74;
    x = (medialFlatten + 0.045) * sign;

    // Elongate anterior-posteriorly and taper frontal/occipital poles
    z *= 1.24;
    const apTaper = 1.0 - 0.14 * Math.pow(z / 1.24, 2);
    x *= apTaper;
    y *= 0.84 * (1.0 - 0.1 * Math.pow(z / 1.24, 2));

    // Raise ventral frontal orbital surface and carve temporal lobe bulge
    if (y < -0.1 && z > 0.42) {
      y += 0.16 * (z - 0.42);
    }
    // Temporal lobe ventrolateral protrusion
    const tempDist =
      Math.exp(-Math.pow((z - 0.05) / 0.46, 2)) *
      Math.exp(-Math.pow((y + 0.25) / 0.34, 2)) *
      Math.max(0, Math.abs(x) - 0.2);
    x += sign * tempDist * 0.38;
    y -= tempDist * 0.22;
    z += tempDist * 0.12;

    // Sylvian fissure indentation above temporal lobe
    const sylvian =
      Math.exp(-Math.pow((y + 0.02 - z * 0.22) / 0.09, 2)) *
      Math.exp(-Math.pow((z - 0.12) / 0.42, 2)) *
      Math.max(0, Math.abs(x) - 0.35);

    // Subtle central sulcus groove
    const centralSulcus =
      Math.exp(-Math.pow((z + 0.06 - y * 0.24) / 0.055, 2)) *
      Math.max(0, y + 0.05) *
      Math.max(0, Math.abs(x) - 0.15);

    // Gyral/sulcal folding (reduced on flat medial wall)
    const foldWeight = Math.min(1, Math.abs(x) * 2.2) * 0.055;
    const fold = gyralFolding(x + sign * 0.4, y, z);
    const displacement = fold * foldWeight - sylvian * 0.11 - centralSulcus * 0.045;

    const len = Math.hypot(x, y, z) || 1;
    x += (x / len) * displacement;
    y += (y / len) * displacement;
    z += (z / len) * displacement;

    // Shift slightly above origin
    y += 0.14;

    pos.setXYZ(i, x, y, z);

    // Vertex color shading from sulcal depth + active cortical region
    const tSulcus = THREE.MathUtils.clamp((fold + 0.4) / 1.4, 0, 1);
    const col = sulcusDark.clone().lerp(baseCrown, tSulcus);
    const region = classifyCorticalRegion(x, y - 0.14, z);
    if (selectedRegionId && region === selectedRegionId) {
      col.lerp(highlightCol, 0.52);
    }
    colors[i * 3] = col.r;
    colors[i * 3 + 1] = col.g;
    colors[i * 3 + 2] = col.b;
  }

  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  return geo;
}

function createCerebellumGeometry(segments: number): THREE.BufferGeometry {
  const seg = Math.max(20, Math.round(segments * 0.75));
  const geo = new THREE.SphereGeometry(0.46, seg, seg);
  const pos = geo.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  const foliaCrown = new THREE.Color('#5d7599');
  const foliaValley = new THREE.Color('#1a263b');

  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    // Twin cerebellar hemispheres + vermis notch
    const vermisPinch = 1.0 - 0.18 * Math.exp(-Math.pow(x / 0.12, 2));
    x *= 1.38;
    y *= 0.68 * vermisPinch;
    z *= 0.85 * vermisPinch;

    // Characteristic fine horizontal cerebellar folia striations
    const folia = Math.sin(y * 54 + z * 10) * 0.5 + 0.5;
    const disp = (folia - 0.5) * 0.018;
    const len = Math.hypot(x, y, z) || 1;
    x += (x / len) * disp;
    y += (y / len) * disp;
    z += (z / len) * disp;

    pos.setXYZ(i, x, y, z);
    const c = foliaValley.clone().lerp(foliaCrown, folia);
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }

  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  return geo;
}

function CameraRig({ preset }: { preset: BrainCameraPreset }) {
  const { camera } = useThree();
  const targetPos = useRef(new THREE.Vector3(2.95, 0.85, 3.1));
  const animating = useRef(false);

  useEffect(() => {
    const map: Record<BrainCameraPreset, [number, number, number]> = {
      perspective: [2.95, 0.85, 3.1],
      anterior: [0.0, 0.3, 3.85],
      lateral: [3.85, 0.32, 0.05],
      dorsal: [0.0, 3.95, 0.38],
      sagittal: [3.6, 0.22, 0.0],
    };
    const [x, y, z] = map[preset];
    targetPos.current.set(x, y, z);
    animating.current = true;
  }, [preset]);

  useFrame((_, delta) => {
    if (!animating.current) return;
    camera.position.lerp(targetPos.current, Math.min(1, delta * 5.2));
    camera.lookAt(0, 0.05, 0);
    if (camera.position.distanceTo(targetPos.current) < 0.02) {
      animating.current = false;
    }
  });

  return null;
}

function BrainRig({
  mode,
  selectedRegionId,
  onSelectRegion,
  showLabels,
  neuralActivity,
  autoRotate,
  quality,
  pinRefs,
}: {
  mode: BrainViewMode;
  selectedRegionId: string | null;
  onSelectRegion?: (id: string) => void;
  showLabels: boolean;
  neuralActivity: boolean;
  autoRotate: boolean;
  quality: ResolvedQuality;
  pinRefs: React.MutableRefObject<Record<string, HTMLButtonElement | null>>;
}) {
  const rootRef = useRef<THREE.Group>(null);
  const pulseRef = useRef<THREE.Mesh>(null);
  const pulseLightRef = useRef<THREE.PointLight>(null);
  const projVec = useMemo(() => new THREE.Vector3(), []);

  const leftGeo = useMemo(
    () => createHemisphereGeometry('left', quality.segments, selectedRegionId),
    [quality.segments, selectedRegionId]
  );
  const rightGeo = useMemo(
    () => createHemisphereGeometry('right', quality.segments, selectedRegionId),
    [quality.segments, selectedRegionId]
  );
  const cerebellumGeo = useMemo(
    () => createCerebellumGeometry(quality.segments),
    [quality.segments]
  );

  // Clean up procedural GPU geometries on disposal
  useEffect(() => () => leftGeo.dispose(), [leftGeo]);
  useEffect(() => () => rightGeo.dispose(), [rightGeo]);
  useEffect(() => () => cerebellumGeo.dispose(), [cerebellumGeo]);

  // Curved anatomical subcortical tubes
  const { callosumGeo, hippoLeftGeo, hippoRightGeo, tractCurve } = useMemo(() => {
    const ccCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.08, 0.44),
      new THREE.Vector3(0, 0.27, 0.26),
      new THREE.Vector3(0, 0.31, -0.02),
      new THREE.Vector3(0, 0.24, -0.34),
      new THREE.Vector3(0, 0.13, -0.44),
    ]);
    const hLeft = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.28, -0.22, 0.22),
      new THREE.Vector3(-0.34, -0.2, 0.02),
      new THREE.Vector3(-0.3, -0.1, -0.2),
      new THREE.Vector3(-0.2, 0.06, -0.24),
    ]);
    const hRight = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.28, -0.22, 0.22),
      new THREE.Vector3(0.34, -0.2, 0.02),
      new THREE.Vector3(0.3, -0.1, -0.2),
      new THREE.Vector3(0.2, 0.06, -0.24),
    ]);
    const tract = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.08, -0.05, -0.04),
      new THREE.Vector3(0.22, 0.34, 0.18),
      new THREE.Vector3(0.18, 0.38, 0.72),
      new THREE.Vector3(-0.18, 0.36, 0.65),
      new THREE.Vector3(-0.26, -0.18, 0.02),
    ]);
    return {
      callosumGeo: new THREE.TubeGeometry(ccCurve, 28, 0.065, 12, false),
      hippoLeftGeo: new THREE.TubeGeometry(hLeft, 24, 0.048, 10, false),
      hippoRightGeo: new THREE.TubeGeometry(hRight, 24, 0.048, 10, false),
      tractCurve: tract,
    };
  }, []);

  useEffect(() => {
    return () => {
      callosumGeo.dispose();
      hippoLeftGeo.dispose();
      hippoRightGeo.dispose();
    };
  }, [callosumGeo, hippoLeftGeo, hippoRightGeo]);

  useFrame((state, delta) => {
    if (autoRotate && !quality.reducedMotion && rootRef.current) {
      rootRef.current.rotation.y += delta * 0.14;
    }
    if (neuralActivity && pulseRef.current && pulseLightRef.current) {
      const t = (state.clock.elapsedTime * 0.28) % 1;
      const pt = tractCurve.getPointAt(t);
      pulseRef.current.position.copy(pt);
      pulseLightRef.current.position.copy(pt);
    }
    if (showLabels && rootRef.current) {
      for (const reg of BRAIN_REGIONS) {
        const btn = pinRefs.current[reg.id];
        if (!btn) continue;
        projVec.set(reg.position[0], reg.position[1], reg.position[2]);
        rootRef.current.localToWorld(projVec);
        projVec.project(state.camera);
        const xPct = (projVec.x * 0.5 + 0.5) * 100;
        const yPct = (-projVec.y * 0.5 + 0.5) * 100;
        if (projVec.z > 1 || xPct < 4 || xPct > 96 || yPct < 10 || yPct > 90) {
          btn.style.opacity = '0';
          btn.style.pointerEvents = 'none';
        } else {
          btn.style.opacity = '1';
          btn.style.pointerEvents = 'auto';
          btn.style.left = `${xPct.toFixed(2)}%`;
          btn.style.top = `${yPct.toFixed(2)}%`;
        }
      }
    }
  });

  const isTranslucent = mode === 'translucent';
  const isSagittal = mode === 'sagittal';

  const handleCorticalClick = (e: { stopPropagation: () => void; point: THREE.Vector3 }) => {
    if (!onSelectRegion || !rootRef.current) return;
    e.stopPropagation();
    const localPt = rootRef.current.worldToLocal(e.point.clone());
    const region = classifyCorticalRegion(localPt.x, localPt.y - 0.14, localPt.z);
    onSelectRegion(region);
  };

  return (
    <group ref={rootRef} position={[0, -0.02, 0]}>
      {/* Left Cerebral Hemisphere */}
      <mesh geometry={leftGeo} onClick={handleCorticalClick}>
        <meshPhysicalMaterial
          vertexColors
          roughness={isTranslucent ? 0.18 : 0.46}
          metalness={0.04}
          clearcoat={0.34}
          clearcoatRoughness={0.32}
          transparent={isTranslucent}
          opacity={isTranslucent ? 0.2 : 1}
          depthWrite={!isTranslucent}
        />
      </mesh>

      {/* Right Cerebral Hemisphere (hidden in sagittal cross-section) */}
      {!isSagittal && (
        <mesh geometry={rightGeo} onClick={handleCorticalClick}>
          <meshPhysicalMaterial
            vertexColors
            roughness={isTranslucent ? 0.18 : 0.46}
            metalness={0.04}
            clearcoat={0.34}
            clearcoatRoughness={0.32}
            transparent={isTranslucent}
            opacity={isTranslucent ? 0.2 : 1}
            depthWrite={!isTranslucent}
          />
        </mesh>
      )}

      {/* Cerebellum */}
      <mesh
        geometry={cerebellumGeo}
        position={[0, -0.52, -0.68]}
        onClick={(e) => {
          e.stopPropagation();
          onSelectRegion?.('cerebellum');
        }}
      >
        <meshPhysicalMaterial
          vertexColors
          roughness={0.44}
          clearcoat={0.25}
          emissive={selectedRegionId === 'cerebellum' ? '#22d3ee' : '#000000'}
          emissiveIntensity={selectedRegionId === 'cerebellum' ? 0.35 : 0}
        />
      </mesh>

      {/* Brainstem: Midbrain, Pons bulge, Medulla */}
      <group
        onClick={(e) => {
          e.stopPropagation();
          onSelectRegion?.('brainstem');
        }}
      >
        <mesh position={[0, -0.32, -0.14]} rotation={[0.25, 0, 0]}>
          <cylinderGeometry args={[0.14, 0.12, 0.34, 18]} />
          <meshStandardMaterial
            color={selectedRegionId === 'brainstem' ? '#38bdf8' : '#7a8fb0'}
            roughness={0.5}
          />
        </mesh>
        <mesh position={[0, -0.52, -0.14]} scale={[1.15, 0.92, 1.18]}>
          <sphereGeometry args={[0.17, 20, 16]} />
          <meshStandardMaterial
            color={selectedRegionId === 'brainstem' ? '#38bdf8' : '#859abc'}
            roughness={0.46}
          />
        </mesh>
        <mesh position={[0, -0.78, -0.22]} rotation={[0.18, 0, 0]}>
          <cylinderGeometry args={[0.115, 0.085, 0.42, 16]} />
          <meshStandardMaterial
            color={selectedRegionId === 'brainstem' ? '#38bdf8' : '#6c80a2'}
            roughness={0.52}
          />
        </mesh>
      </group>

      {/* Deep Subcortical Structures */}
      {/* Corpus Callosum */}
      <mesh
        geometry={callosumGeo}
        onClick={(e) => {
          e.stopPropagation();
          onSelectRegion?.('corpus_callosum');
        }}
      >
        <meshStandardMaterial
          color={selectedRegionId === 'corpus_callosum' ? '#bae6fd' : '#a8bdd9'}
          emissive={selectedRegionId === 'corpus_callosum' ? '#38bdf8' : '#10223d'}
          emissiveIntensity={selectedRegionId === 'corpus_callosum' ? 0.55 : 0.2}
          roughness={0.35}
        />
      </mesh>

      {/* Paired Thalamus */}
      {[-0.14, 0.14].map((xPos, idx) => (
        <mesh
          key={`thal-${idx}`}
          position={[xPos, 0.01, -0.05]}
          scale={[0.8, 0.72, 1.25]}
          onClick={(e) => {
            e.stopPropagation();
            onSelectRegion?.('thalamus');
          }}
        >
          <sphereGeometry args={[0.13, 18, 16]} />
          <meshStandardMaterial
            color={selectedRegionId === 'thalamus' ? '#818cf8' : '#6376a3'}
            emissive={selectedRegionId === 'thalamus' ? '#6366f1' : '#161f38'}
            emissiveIntensity={selectedRegionId === 'thalamus' ? 0.65 : 0.25}
            roughness={0.38}
          />
        </mesh>
      ))}

      {/* Hippocampus (Left + Right) */}
      <mesh
        geometry={hippoLeftGeo}
        onClick={(e) => {
          e.stopPropagation();
          onSelectRegion?.('hippocampus');
        }}
      >
        <meshStandardMaterial
          color={selectedRegionId === 'hippocampus' ? '#c4b5fd' : '#7b6eb8'}
          emissive={selectedRegionId === 'hippocampus' ? '#8b5cf6' : '#251a4a'}
          emissiveIntensity={selectedRegionId === 'hippocampus' ? 0.75 : 0.3}
          roughness={0.34}
        />
      </mesh>
      {!isSagittal && (
        <mesh
          geometry={hippoRightGeo}
          onClick={(e) => {
            e.stopPropagation();
            onSelectRegion?.('hippocampus');
          }}
        >
          <meshStandardMaterial
            color={selectedRegionId === 'hippocampus' ? '#c4b5fd' : '#7b6eb8'}
            emissive={selectedRegionId === 'hippocampus' ? '#8b5cf6' : '#251a4a'}
            emissiveIntensity={selectedRegionId === 'hippocampus' ? 0.75 : 0.3}
            roughness={0.34}
          />
        </mesh>
      )}

      {/* Amygdala */}
      {[-0.27, 0.27].map((xPos, idx) =>
        isSagittal && xPos > 0 ? null : (
          <mesh
            key={`amyg-${idx}`}
            position={[xPos, -0.23, 0.26]}
            scale={[0.9, 0.85, 1.1]}
            onClick={(e) => {
              e.stopPropagation();
              onSelectRegion?.('amygdala');
            }}
          >
            <sphereGeometry args={[0.072, 14, 12]} />
            <meshStandardMaterial
              color={selectedRegionId === 'amygdala' ? '#ddd6fe' : '#8b79c9'}
              emissive={selectedRegionId === 'amygdala' ? '#8b5cf6' : '#291a4d'}
              emissiveIntensity={selectedRegionId === 'amygdala' ? 0.8 : 0.28}
              roughness={0.36}
            />
          </mesh>
        )
      )}

      {/* Practical Neural Activity Impulse */}
      {neuralActivity && (
        <>
          <mesh ref={pulseRef}>
            <sphereGeometry args={[0.036, 12, 12]} />
            <meshBasicMaterial color="#38bdf8" />
          </mesh>
          <pointLight ref={pulseLightRef} color="#38bdf8" intensity={1.8} distance={1.6} />
        </>
      )}

    </group>
  );
}

export function BrainScene({
  mode = 'whole',
  selectedRegionId = null,
  onSelectRegion,
  showLabels = false,
  neuralActivity = true,
  cameraPreset = 'perspective',
  interactive = true,
  autoRotate = false,
  lang = 'en',
  fallback,
}: BrainSceneProps) {
  const pinRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  return (
    <Safe3DContainer fallback={fallback} style={{ position: 'relative' }}>
      {(active, quality) => (
        <>
          <Canvas
            dpr={quality.dpr}
            frameloop={active ? 'always' : 'demand'}
            camera={{ position: [2.95, 0.85, 3.1], fov: 37, near: 0.1, far: 40 }}
            gl={{
              antialias: quality.tier !== 'low',
              powerPreference: 'high-performance',
              alpha: true,
            }}
          >
            <StudioLighting enableEnvMap={quality.enableEnvMap} />
            <CameraRig preset={cameraPreset} />
            <BrainRig
              mode={mode}
              selectedRegionId={selectedRegionId}
              onSelectRegion={onSelectRegion}
              showLabels={showLabels}
              neuralActivity={neuralActivity}
              autoRotate={autoRotate}
              quality={quality}
              pinRefs={pinRefs}
            />
            {interactive && (
              <OrbitControls
                enablePan={false}
                enableDamping
                dampingFactor={0.07}
                minDistance={1.9}
                maxDistance={5.2}
              />
            )}
          </Canvas>

          {showLabels && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                pointerEvents: 'none',
                overflow: 'hidden',
                zIndex: 4,
              }}
            >
              {BRAIN_REGIONS.map((region) => {
                const isSelected = selectedRegionId === region.id;
                return (
                  <button
                    key={region.id}
                    ref={(el) => {
                      pinRefs.current[region.id] = el;
                    }}
                    type="button"
                    aria-label={region.name[lang]}
                    onClick={(ev) => {
                      ev.stopPropagation();
                      onSelectRegion?.(region.id);
                    }}
                    style={
                      isSelected
                        ? {
                            position: 'absolute',
                            left: '50%',
                            top: '50%',
                            transform: 'translate(-50%, -50%)',
                            background: 'rgba(12, 26, 46, 0.92)',
                            border: '1px solid #38bdf8',
                            color: '#38bdf8',
                            padding: '3px 7px',
                            borderRadius: '3px',
                            fontFamily: 'var(--font-mono)',
                            fontSize: '10px',
                            lineHeight: 1.2,
                            whiteSpace: 'nowrap',
                            backdropFilter: 'blur(6px)',
                            pointerEvents: 'auto',
                          }
                        : {
                            position: 'absolute',
                            left: '50%',
                            top: '50%',
                            transform: 'translate(-50%, -50%)',
                            width: '10px',
                            height: '10px',
                            borderRadius: '50%',
                            background: 'rgba(148, 179, 214, 0.55)',
                            border: '1px solid rgba(56, 189, 248, 0.8)',
                            pointerEvents: 'auto',
                          }
                    }
                  >
                    {isSelected ? region.name[lang].split(' (')[0] : null}
                  </button>
                );
              })}
            </div>
          )}
        </>
      )}
    </Safe3DContainer>
  );
}
