'use client';

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ScrollControls, useScroll, Float, PerspectiveCamera } from '@react-three/drei';
import { useRef, useMemo, Suspense } from 'react';
import * as THREE from 'three';
import { EffectComposer, Bloom, Vignette, Noise, Glitch, DepthOfField } from '@react-three/postprocessing';
import { GlitchMode } from 'postprocessing';
import NexusCore from './NexusCore';
import Hologlobe from './Hologlobe';
import FractalPortal from './FractalPortal';

function SceneContent() {
  const scroll = useScroll();
  const { camera } = useThree();
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    const offset = scroll.offset; // 0 to 1
    
    // CINEMATIC CAMERA PATH
    // Complex spline-like movement
    const targetZ = THREE.MathUtils.lerp(5, -40, offset);
    const targetX = Math.sin(offset * Math.PI * 4) * (offset * 12);
    const targetY = Math.cos(offset * Math.PI * 2) * (offset * 6);
    
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetX, 0.05);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetY, 0.05);
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetZ, 0.05);
    
    // Look ahead logic
    const lookAtZ = targetZ - 10;
    state.camera.lookAt(0, 0, lookAtZ);

    // DYNAMIC CORE EVOLUTION (Morphing)
    if (coreRef.current) {
      // Rotate faster as we approach
      coreRef.current.rotation.y += delta * (0.5 + offset * 5);
      coreRef.current.rotation.z += delta * (0.2 + offset * 2);
      
      // "Shatter" expansion effect as we fly through
      const shatter = offset > 0.4 ? (offset - 0.4) * 20 : 0;
      coreRef.current.position.z = -5 - shatter;
      
      // Scaling into the portal
      coreRef.current.scale.setScalar(1 + offset * 8);
    }
  });

  return (
    <>
      <group ref={groupRef}>
        <group ref={coreRef} position={[0, 0, -5]}>
          <NexusCore />
        </group>

        {/* Hologlobe Archive - Appears at Scroll 0.5 */}
        <group position={[10, 2, -15]} rotation={[0, -0.5, 0]}>
          <Hologlobe />
        </group>

        {/* Fractal Gateway - Deep Dive at end of scroll */}
        <FractalPortal scrollOffset={scroll.offset} />

        {/* Floating Artifacts along the path */}
        {Array.from({ length: 15 }).map((_, i) => (
          <Float key={i} speed={2} rotationIntensity={2}>
            <mesh position={[Math.random() * 10 - 5, Math.random() * 10 - 5, -i * 5]}>
              <octahedronGeometry args={[0.5]} />
              <meshStandardMaterial color="#8b5cf6" wireframe />
            </mesh>
          </Float>
        ))}

        {/* The Grid - Warped */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -5, -20]}>
          <planeGeometry args={[100, 100, 10, 10]} />
          <meshStandardMaterial color="#111" wireframe opacity={0.3} transparent />
        </mesh>
      </group>

      <EffectComposer>
        <Bloom luminanceThreshold={1} intensity={1.5} />
        <Vignette eskil={false} offset={0.1} darkness={1.1} />
        <Noise opacity={0.05} />
        <DepthOfField 
          focusDistance={0.01} 
          focalLength={0.01} 
          bokehScale={1.5} 
          height={300} 
        />
        <Glitch
          delay={new THREE.Vector2(2, 4)}
          duration={new THREE.Vector2(0.5, 1.0)}
          strength={new THREE.Vector2(0.3, 0.8)}
          mode={GlitchMode.SPORADIC}
        />
      </EffectComposer>
    </>
  );
}

export default function Universe() {
  return (
    <div className="fixed inset-0 z-0">
      <Canvas shadows dpr={[1, 1.5]}>
        <PerspectiveCamera makeDefault fov={50} position={[0, 0, 5]} />
        <color attach="background" args={['#020202']} />
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={10} castShadow />
        
        <Suspense fallback={null}>
          <ScrollControls pages={5} damping={0.2}>
            <SceneContent />
          </ScrollControls>
        </Suspense>
      </Canvas>
    </div>
  );
}
