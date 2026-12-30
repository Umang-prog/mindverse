import { useEffect } from 'react';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export function StudioLighting({
  enableEnvMap = true,
  accentColor = '#38bdf8',
}: {
  enableEnvMap?: boolean;
  accentColor?: string;
}) {
  const { gl, scene } = useThree();

  useEffect(() => {
    if (!enableEnvMap) {
      scene.environment = null;
      return;
    }
    const pmrem = new THREE.PMREMGenerator(gl);
    const room = new RoomEnvironment();
    const envTarget = pmrem.fromScene(room, 0.04);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = 0.52;

    return () => {
      scene.environment = null;
      envTarget.dispose();
      room.dispose();
      pmrem.dispose();
    };
  }, [enableEnvMap, gl, scene]);

  return (
    <>
      <ambientLight intensity={0.28} color="#8fb3e8" />
      {/* Cool scientific key light */}
      <directionalLight position={[4.5, 5.2, 4.2]} intensity={1.85} color="#dbeafe" />
      {/* Subtle rim light separating silhouette from abyssal background */}
      <directionalLight position={[-4.2, 2.4, -4.6]} intensity={1.1} color={accentColor} />
      {/* Soft warm sub-fill for anatomical depth */}
      <directionalLight position={[0, -4.0, 2.5]} intensity={0.45} color="#1e3a5f" />
    </>
  );
}
