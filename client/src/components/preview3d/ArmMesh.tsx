import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import {
  PlacementConfig,
  SkinTonePreset,
  TattooTransform,
} from '../../constants/preview3d';
import { composeArmTexture, createArmCanvas } from '../../utils/tattooCanvas';

interface ArmMeshProps {
  placement: PlacementConfig;
  skinTone: SkinTonePreset;
  tattooImage: HTMLImageElement | null;
  transform: TattooTransform;
  autoRotate: boolean;
  isDark: boolean;
}

const ArmMesh: React.FC<ArmMeshProps> = ({
  placement,
  skinTone,
  tattooImage,
  transform,
  autoRotate,
  isDark,
}) => {
  const groupRef = useRef<THREE.Group>(null);

  // One persistent offscreen canvas + CanvasTexture for O(1) GPU updates
  const { canvas, texture } = useMemo(() => {
    const c = createArmCanvas();
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.anisotropy = 8;
    return { canvas: c, texture: tex };
  }, []);

  useEffect(() => {
    return () => {
      texture.dispose();
    };
  }, [texture]);

  // Re-composite skin + tattoo texture whenever inputs change
  useEffect(() => {
    composeArmTexture(canvas, skinTone, tattooImage, transform);
    texture.needsUpdate = true;
  }, [canvas, texture, skinTone, tattooImage, transform]);

  // Build smooth anatomical LatheGeometry with Catmull-Rom spline interpolation
  const { armGeometry, bottomRadius, topRadius, halfHeight } = useMemo(() => {
    const h = placement.height;
    const half = h / 2;
    const controlPts = placement.points.map(
      ([r, yRatio]) => new THREE.Vector2(r, yRatio * h - half)
    );
    const curve = new THREE.SplineCurve(controlPts);
    const sampled = curve.getPoints(48).map(
      (pt) => new THREE.Vector2(Math.max(0.05, pt.x), pt.y)
    );
    const geo = new THREE.LatheGeometry(sampled, 72);
    geo.computeVertexNormals();

    return {
      armGeometry: geo,
      bottomRadius: placement.points[0][0],
      topRadius: placement.points[placement.points.length - 1][0],
      halfHeight: half,
    };
  }, [placement]);

  useEffect(() => {
    return () => {
      armGeometry.dispose();
    };
  }, [armGeometry]);

  // Turntable rotation on arm only so the pedestal remains grounded
  useFrame((_state, delta) => {
    if (!groupRef.current || !autoRotate) return;
    groupRef.current.rotation.y += delta * 0.42;
  });

  const capColor = skinTone.shadowHex;
  const standColor = isDark ? '#1f2937' : '#d1d5db';
  const standRimColor = isDark ? '#374151' : '#9ca3af';

  return (
    <group>
      {/* Rotating arm assembly: rotate PI so UV center (u=0.5) faces the viewer (+Z) */}
      <group ref={groupRef}>
        <group rotation={[0, Math.PI, 0]}>
          <mesh geometry={armGeometry} castShadow receiveShadow>
            <meshStandardMaterial
              map={texture}
              roughness={0.58}
              metalness={0.04}
            />
          </mesh>

          {/* Smooth bottom wrist cap */}
          <mesh
            position={[0, -halfHeight, 0]}
            scale={[1, 0.34, 1]}
            castShadow
            receiveShadow
          >
            <sphereGeometry args={[bottomRadius, 48, 24]} />
            <meshStandardMaterial color={capColor} roughness={0.62} metalness={0.03} />
          </mesh>

          {/* Smooth top elbow/shoulder cap */}
          <mesh
            position={[0, halfHeight, 0]}
            scale={[1, 0.28, 1]}
            castShadow
            receiveShadow
          >
            <sphereGeometry args={[topRadius, 48, 24]} />
            <meshStandardMaterial color={capColor} roughness={0.62} metalness={0.03} />
          </mesh>
        </group>
      </group>

      {/* Stationary studio pedestal & crimson accent ring */}
      <group position={[0, -halfHeight - 0.28, 0]}>
        <mesh position={[0, 0.14, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[bottomRadius * 0.72, bottomRadius * 0.88, 0.24, 48]} />
          <meshStandardMaterial color={standColor} roughness={0.35} metalness={0.65} />
        </mesh>
        <mesh position={[0, 0, 0]} receiveShadow>
          <cylinderGeometry args={[0.98, 1.06, 0.14, 64]} />
          <meshStandardMaterial color={standRimColor} roughness={0.28} metalness={0.78} />
        </mesh>
        <mesh position={[0, 0.075, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.98, 0.018, 16, 72]} />
          <meshStandardMaterial
            color="#dc2626"
            emissive="#dc2626"
            emissiveIntensity={isDark ? 0.85 : 0.25}
            roughness={0.3}
            metalness={0.6}
          />
        </mesh>
      </group>
    </group>
  );
};

export default ArmMesh;
