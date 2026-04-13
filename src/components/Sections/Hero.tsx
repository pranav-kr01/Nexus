'use client';

import React, { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import Magnetic from '../Magnetic';
import { ChevronDown } from 'lucide-react';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const title = titleRef.current;
    const subtitle = subtitleRef.current;
    const cta = ctaRef.current;

    if (!title || !subtitle || !cta) return;

    const spans = title.querySelectorAll(".char");

    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

    tl.to(spans, {
      y: 0,
      opacity: 1,
      duration: 1.2,
      stagger: 0.03,
      delay: 0.5,
    })
    .fromTo(subtitle, {
      y: 20,
      opacity: 0
    }, {
      y: 0,
      opacity: 1,
      duration: 1,
    }, "-=0.8")
    .fromTo(cta, {
      scale: 0.8,
      opacity: 0
    }, {
      scale: 1,
      opacity: 1,
      duration: 1,
      ease: 'elastic.out(1, 0.5)'
    }, "-=0.5");
  }, { scope: containerRef });

  const titleText = "NEXUS";

  return (
    <section 
      ref={containerRef}
      className="relative h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      <div className="z-10 text-center px-4">
        <h1 
          ref={titleRef}
          className="text-7xl md:text-9xl font-bold tracking-tighter mb-6 overflow-hidden leading-none uppercase"
        >
          {titleText.split("").map((char, i) => (
            <span 
              key={i} 
              className="char inline-block translate-y-[110%] opacity-0"
            >
              {char === " " ? "\u00A0" : char}
            </span>
          ))}
        </h1>
        <p 
          ref={subtitleRef}
          className="text-lg md:text-2xl text-white/60 max-w-2xl mx-auto mb-12"
        >
          A cinematic journey through the convergence of light, motion, and future intelligence.
        </p>
        
        <div ref={ctaRef}>
          <Magnetic>
            <button className="px-8 py-4 bg-white text-black font-semibold rounded-full hover:scale-105 transition-transform duration-300 shadow-[0_0_30px_rgba(255,255,255,0.3)]">
              Begin Journey
            </button>
          </Magnetic>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-40">
        <ChevronDown size={32} />
      </div>
    </section>
  );
}
