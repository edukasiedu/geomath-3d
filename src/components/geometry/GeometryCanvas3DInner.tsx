'use client';

import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Edges } from '@react-three/drei';
import * as THREE from 'three';

interface GeometryMeshProps {
  shapeId: string;
  color?: string;
  wireframe?: boolean;
  autoRotate?: boolean;
  dimensions?: Record<string, number>;
}

function GeometryMesh({ shapeId, color = '#315BD5', wireframe = false, autoRotate = true, dimensions }: GeometryMeshProps) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (autoRotate && meshRef.current) {
      meshRef.current.rotation.y += delta * 0.45;
    }
  });

  const renderGeometry = () => {
    switch (shapeId) {
      case 'kubus': {
        const s = dimensions?.s ? Math.max(0.8, Math.min(3.2, dimensions.s / 2.5)) : 2;
        return <boxGeometry args={[s, s, s]} />;
      }
      case 'balok': {
        const p = dimensions?.p || 8;
        const l = dimensions?.l || 5;
        const t = dimensions?.t || 4;
        const maxD = Math.max(p, l, t, 1);
        return <boxGeometry args={[(p / maxD) * 2.8, (t / maxD) * 2.8, (l / maxD) * 2.8]} />;
      }
      case 'tabung':
        return <cylinderGeometry args={[1, 1, 2.2, 32]} />;
      case 'kerucut':
        return <coneGeometry args={[1.15, 2.3, 32]} />;
      case 'bola':
        return <sphereGeometry args={[1.3, 32, 24]} />;
      case 'prisma':
        return <cylinderGeometry args={[1.15, 1.15, 2.1, 3]} />;
      case 'limas':
        return <coneGeometry args={[1.3, 2.2, 4]} />;
      default:
        return <boxGeometry args={[2, 2, 0.2]} />;
    }
  };

  return (
    <mesh ref={meshRef}>
      {renderGeometry()}
      <meshStandardMaterial color={color} wireframe={wireframe} roughness={0.35} metalness={0.08} transparent opacity={0.92} />
      {!wireframe && <Edges color="#202B45" />}
    </mesh>
  );
}

export default function GeometryCanvas3D(props: GeometryMeshProps) {
  return (
    <div className="w-full h-80 sm:h-96 rounded-2xl bg-[#F5F7FC] border border-slate-200 overflow-hidden">
      <Canvas camera={{ position: [3.6, 2.8, 3.6], fov: 45 }}>
        <ambientLight intensity={0.75} />
        <directionalLight position={[5, 8, 5]} intensity={0.85} />
        <GeometryMesh {...props} />
        <OrbitControls enablePan={false} minDistance={2.5} maxDistance={9} />
      </Canvas>
    </div>
  );
}
