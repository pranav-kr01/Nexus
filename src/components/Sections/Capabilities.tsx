'use client';

import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Palette, Cpu, Globe, Zap, Shield } from 'lucide-react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

const CAPABILITIES = [
  { icon: Palette, title: "EXECUTIVE DESIGN", desc: "Crafting pixel-perfect visual languages that transcend traditional aesthetics." },
  { icon: Code2, title: "SYNTHETIC DEV", desc: "Building robust, scalable architectures using the latest in neural-link technology." },
  { icon: Cpu, title: "CORE LOGIC", desc: "Implementing complex algorithms and state systems with high-precision accuracy." },
  { icon: Globe, title: "GLOBAL NETWORK", desc: "Deploying decentralized experiences across a unified worldwide mesh." },
  { icon: Zap, title: "MOTION FLUX", desc: "Engineering fluid transitions and micro-interactions that feel as natural as thought." },
  { icon: Shield, title: "SECURE DATA", desc: "Protecting digital consciousness with advanced cryptographic layers." },
];

function ScrambleText({ text }: { text: string }) {
  const [displayText, setDisplayText] = useState(text);
  const chars = "!<>-_\\/[]{}—=+*^?#________";

  const scramble = () => {
    let iteration = 0;
    const interval = setInterval(() => {
      setDisplayText(prev => 
        text.split("").map((letter, index) => {
          if (index < iteration) return text[index];
          return chars[Math.floor(Math.random() * chars.length)];
        }).join("")
      );

      if (iteration >= text.length) clearInterval(interval);
      iteration += 1 / 3;
    }, 30);
  };

  return (
    <span onMouseEnter={scramble} className="cursor-default">
      {displayText}
    </span>
  );
}

export default function Capabilities() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.fromTo(gsap.utils.toArray('.cap-card'), 
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.1,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
        }
      }
    );
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="py-32 relative overflow-hidden bg-zinc-950">
      <div className="container mx-auto px-4 relative z-10">
        <div className="mb-20 text-center">
          <h2 className="text-sm font-mono text-accent tracking-[0.4em] mb-4 uppercase">System Capabilities</h2>
          <h3 className="text-5xl md:text-7xl font-bold tracking-tight uppercase">
            <ScrambleText text="Our Core Architectures" />
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CAPABILITIES.map((cap, i) => (
            <div 
              key={i}
              className="cap-card group relative p-8 glass-dark rounded-3xl overflow-hidden border border-white/5 hover:border-accent/40 transition-all duration-500"
            >
              {/* Animated Border Gradient */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-accent/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />
              
              <div className="relative z-10">
                <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-accent group-hover:text-black transition-all duration-300">
                  <cap.icon size={24} />
                </div>
                <h4 className="text-xl font-bold mb-4 tracking-tighter">{cap.title}</h4>
                <p className="text-white/40 font-light leading-relaxed">
                  {cap.desc}
                </p>
              </div>

              {/* Decorative Corner */}
              <div className="absolute bottom-0 right-0 w-12 h-12 flex items-end justify-end p-2 opacity-10 group-hover:opacity-100 transition-opacity">
                <div className="w-px h-4 bg-accent" />
                <div className="w-4 h-px bg-accent" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-accent/5 blur-[150px] rounded-full -z-10" />
    </section>
  );
}
