'use client';

import { useFrame } from '@react-three/fiber';
import { useRef, useMemo } from 'react';
import * as THREE from 'three';

const holographicShader = {
  uniforms: {
    uTime: { value: 0 },
    uColor: { value: new THREE.Color('#8b5cf6') },
  },
  vertexShader: `
    varying vec2 vUv;
    varying vec3 vNormal;
    varying vec3 vPosition;
    uniform float uTime;

    void main() {
      vUv = uv;
      vNormal = normalize(normalMatrix * normal);
      vPosition = position;
      
      // Subtle glitch displacement
      vec3 pos = position;
      if (sin(uTime * 10.0 + position.y * 5.0) > 0.95) {
        pos.x += sin(uTime * 20.0) * 0.05;
      }
      
      gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
    }
  `,
  fragmentShader: `
    varying vec2 vUv;
    varying vec3 vNormal;
    varying vec3 vPosition;
    uniform float uTime;
    uniform vec3 uColor;

    void main() {
      // Fresnel effect
      float fresnel = pow(1.0 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 3.0);
      
      // Scanlines
      float scanline = sin(vPosition.y * 100.0 - uTime * 10.0) * 0.1 + 0.9;
      
      // Glitch flicker
      float flicker = sin(uTime * 50.0) * 0.02 + 0.98;
      
      vec3 finalColor = uColor * (fresnel + 0.2) * scanline * flicker;
      float alpha = (fresnel + 0.1) * scanline * flicker;
      
      gl_FragColor = vec4(finalColor, alpha);
    }
  `
};

export default function Hologlobe() {
  const meshRef = useRef<THREE.Mesh>(null);
  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uColor: { value: new THREE.Color('#6366f1') }
  }), []);

  useFrame((state) => {
    if (meshRef.current) {
      uniforms.uTime.value = state.clock.getElapsedTime();
      meshRef.current.rotation.y += 0.005;
    }
  });

  return (
    <group>
      {/* Outer Glow */}
      <mesh ref={meshRef}>
        <sphereGeometry args={[2, 64, 64]} />
        <shaderMaterial
          uniforms={uniforms}
          vertexShader={holographicShader.vertexShader}
          fragmentShader={holographicShader.fragmentShader}
          transparent
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Wireframe Core */}
      <mesh rotation={[0, 0.5, 0]}>
        <sphereGeometry args={[1.9, 32, 32]} />
        <meshBasicMaterial color="#8b5cf6" wireframe opacity={0.1} transparent />
      </mesh>

      {/* Internal Axis Elements */}
      {Array.from({ length: 3 }).map((_, i) => (
        <mesh key={i} rotation={[Math.random() * Math.PI, Math.random() * Math.PI, 0]}>
          <torusGeometry args={[2.2 + i * 0.1, 0.005, 16, 100]} />
          <meshBasicMaterial color="#8b5cf6" opacity={0.2} transparent />
        </mesh>
      ))}
    </group>
  );
}
