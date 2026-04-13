'use client';

import { useFrame } from '@react-three/fiber';
import { Icosahedron, MeshDistortMaterial, MeshWobbleMaterial, Wireframe } from '@react-three/drei';
import { useRef } from 'react';
import * as THREE from 'three';

export default function NexusCore() {
  const outerRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const linesRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    
    if (outerRef.current) {
      outerRef.current.rotation.y = time * 0.2;
      outerRef.current.rotation.z = time * 0.1;
    }
    
    if (innerRef.current) {
      innerRef.current.rotation.y = -time * 0.4;
      innerRef.current.rotation.x = time * 0.3;
    }

    if (linesRef.current) {
      linesRef.current.rotation.z = time * 0.05;
      linesRef.current.scale.setScalar(1 + Math.sin(time) * 0.05);
    }
  });

  return (
    <group>
      {/* Outer Shell - Distorted Glass */}
      <mesh ref={outerRef}>
        <icosahedronGeometry args={[2, 2]} />
        <MeshDistortMaterial
          color="#8b5cf6"
          speed={2}
          distort={0.4}
          radius={1}
          transmission={0.8}
          thickness={1}
          roughness={0.2}
        />
      </mesh>

      {/* Inner Core - Pulsing Wireframe */}
      <mesh ref={innerRef}>
        <dodecahedronGeometry args={[1, 0]} />
        <meshStandardMaterial color="#ffffff" emissive="#8b5cf6" emissiveIntensity={2} wireframe />
      </mesh>

      {/* Orbital Lines */}
      <group ref={linesRef}>
        {Array.from({ length: 3 }).map((_, i) => (
          <mesh key={i} rotation={[Math.PI / 2, 0, (i * Math.PI) / 3]}>
            <torusGeometry args={[3 + i * 0.5, 0.01, 16, 100]} />
            <meshBasicMaterial color="#accent" opacity={0.3} transparent />
          </mesh>
        ))}
      </group>

      {/* Center point light */}
      <pointLight intensity={10} distance={10} color="#8b5cf6" />
    </group>
  );
}
