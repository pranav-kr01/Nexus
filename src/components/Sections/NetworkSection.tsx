'use client';

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
}

export default function NetworkSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const nodes = useRef<Node[]>([]);
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initNodes();
    };

    const initNodes = () => {
      nodes.current = [];
      const nodeCount = Math.floor((canvas.width * canvas.height) / 15000);
      for (let i = 0; i < nodeCount; i++) {
        nodes.current.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          radius: Math.random() * 2 + 1
        });
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      nodes.current.forEach((node, i) => {
        // Update position
        node.x += node.vx;
        node.y += node.vy;

        // Mouse interaction
        const dx = mouse.current.x - node.x;
        const dy = mouse.current.y - node.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist < 150) {
          const force = (150 - dist) / 150;
          node.x -= dx * force * 0.05;
          node.y -= dy * force * 0.05;
        }

        // Boundary check
        if (node.x < 0 || node.x > canvas.width) node.vx *= -1;
        if (node.y < 0 || node.y > canvas.height) node.vy *= -1;

        // Draw node
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fillStyle = i % 10 === 0 ? '#8b5cf6' : 'rgba(255, 255, 255, 0.3)';
        ctx.fill();

        // Draw lines
        for (let j = i + 1; j < nodes.current.length; j++) {
          const other = nodes.current[j];
          const ldx = node.x - other.x;
          const ldy = node.y - other.y;
          const ldist = Math.sqrt(ldx * ldx + ldy * ldy);

          if (ldist < 100) {
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(other.x, other.y);
            ctx.strokeStyle = `rgba(139, 92, 246, ${(100 - ldist) / 500})`;
            ctx.stroke();
          }
        }
      });

      requestAnimationFrame(animate);
    };

    const onMouseMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY };
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouseMove);
    resize();
    animate();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  return (
    <section ref={containerRef} className="relative h-screen bg-black overflow-hidden flex items-center justify-center">
      <canvas ref={canvasRef} className="absolute inset-0 opacity-50" />
      
      <div className="relative z-10 text-center pointer-events-none">
        <h2 className="text-sm font-mono text-accent tracking-[0.5em] mb-8 uppercase opacity-60">The Mesh Network</h2>
        <h3 className="text-6xl md:text-9xl font-bold tracking-tighter uppercase mb-6">
          LIVE DATA <br /> <span className="text-accent underline decoration-1 underline-offset-[12px]">STREAMS</span>
        </h3>
        <p className="text-lg md:text-xl text-white/40 max-w-xl mx-auto font-light">
          Real-time visualization of sentient neural connections firing across the global Nexus architecture. Every node represents a conscious interaction.
        </p>
      </div>

      {/* Glow Decor */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-black to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black to-transparent" />
    </section>
  );
}
