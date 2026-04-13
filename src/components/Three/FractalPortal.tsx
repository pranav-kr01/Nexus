'use client';

import { useFrame, useThree } from '@react-three/fiber';
import { useRef, useMemo } from 'react';
import * as THREE from 'three';

const fractalShader = {
  uniforms: {
    uTime: { value: 0 },
    uResolution: { value: new THREE.Vector2() },
    uCameraPos: { value: new THREE.Vector3() },
    uScroll: { value: 0 },
  },
  vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform float uTime;
    uniform vec2 uResolution;
    uniform vec3 uCameraPos;
    uniform float uScroll;
    varying vec2 vUv;

    // Mandelbulb SDF
    float DE(vec3 p) {
      vec3 z = p;
      float dr = 1.0;
      float r = 0.0;
      float power = 8.0 + sin(uTime * 0.5) * 2.0;
      
      for (int i = 0; i < 8; i++) {
        r = length(z);
        if (r > 2.0) break;
        
        // Convert to polar coordinates
        float theta = acos(z.z / r);
        float phi = atan(z.y, z.x);
        dr = pow(r, power - 1.0) * power * dr + 1.0;
        
        // Scale and rotate the point
        float zr = pow(r, power);
        theta = theta * power;
        phi = phi * power;
        
        // Convert back to cartesian coordinates
        z = zr * vec3(sin(theta) * cos(phi), sin(phi) * sin(theta), cos(theta));
        z += p;
      }
      return 0.5 * log(r) * r / dr;
    }

    void main() {
      vec2 uv = (vUv * 2.0 - 1.0);
      uv.x *= uResolution.x / uResolution.y;
      
      vec3 ro = uCameraPos + vec3(0.0, 0.0, -uScroll * 20.0);
      vec3 rd = normalize(vec3(uv, 1.5));
      
      float t = 0.0;
      float d = 0.0;
      vec3 p;
      
      for (int i = 0; i < 32; i++) {
        p = ro + rd * t;
        d = DE(p);
        if (d < 0.002 || t > 8.0) break;
        t += d * 0.8; // Safer stepping
      }
      
      vec3 color = vec3(0.0);
      if (d < 0.002) {
        float edge = 1.0 - float(t) / 8.0;
        color = vec3(0.5, 0.3, 0.8) * edge;
        color += pow(edge, 4.0) * vec3(0.0, 1.0, 1.0); // Glow
      }
      
      gl_FragColor = vec4(color, color.r > 0.0 ? 0.3 : 0.0);
    }
  `
};

export default function FractalPortal({ scrollOffset }: { scrollOffset: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const { size, camera } = useThree();
  
  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uResolution: { value: new THREE.Vector2(size.width, size.height) },
    uCameraPos: { value: camera.position.clone() },
    uScroll: { value: 0 }
  }), []);

  useFrame((state) => {
    if (meshRef.current) {
      uniforms.uTime.value = state.clock.getElapsedTime();
      uniforms.uResolution.value.set(state.size.width, state.size.height);
      uniforms.uCameraPos.value.copy(state.camera.position);
      uniforms.uScroll.value = scrollOffset;
    }
  });

  return (
    <mesh ref={meshRef} position={[0, 0, -25]} scale={[25, 15, 1]}>
      <planeGeometry args={[1, 1]} />
      <shaderMaterial
        uniforms={uniforms}
        vertexShader={fractalShader.vertexShader}
        fragmentShader={fractalShader.fragmentShader}
        transparent
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}
