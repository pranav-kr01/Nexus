'use client';

import React, { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function PinnedIntro() {
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const text1Ref = useRef<HTMLDivElement>(null);
  const text2Ref = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const trigger = triggerRef.current;
    
    if (!trigger) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: trigger,
        start: 'top top',
        end: '+=300%',
        pin: trigger,
        scrub: 1,
      }
    });

    tl.to(text1Ref.current, {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 1,
    })
    .to(text1Ref.current, {
      opacity: 0,
      y: -50,
      scale: 0.8,
      duration: 1,
      delay: 0.5
    })
    .to(text2Ref.current, {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 1,
    })
    .fromTo(cardRef.current, {
      rotateY: -30,
      rotateX: 20,
      opacity: 0,
    }, {
      rotateY: 0,
      rotateX: 0,
      opacity: 1,
      duration: 1.5,
      ease: 'power2.out'
    }, "-=0.5")
    .to(trigger, {
      backgroundColor: '#1a103d',
      duration: 1,
    }, "-=1");
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="relative">
      <div 
        ref={triggerRef} 
        className="h-screen w-full flex items-center justify-center overflow-hidden bg-black transition-colors duration-1000"
      >
        <div className="container mx-auto px-4 relative flex items-center justify-center">
          
          {/* Text 1 */}
          <div 
            ref={text1Ref}
            className="absolute opacity-0 translate-y-20 scale-110 text-center max-w-4xl"
          >
            <h2 className="text-5xl md:text-7xl font-bold mb-6 italic">The architecture of thought</h2>
            <p className="text-xl text-white/50">Every line of code is a synapse, firing in the void of possibility.</p>
          </div>

          {/* Text 2 & Card */}
          <div 
            ref={text2Ref}
            className="absolute opacity-0 translate-y-20 scale-110 flex flex-col items-center"
          >
            <div 
              ref={cardRef}
              className="w-64 h-96 glass-dark rounded-2xl mb-12 flex items-center justify-center text-accent glow-accent"
              style={{ perspective: '1000px' }}
            >
              <div className="w-20 h-20 border-4 border-accent rounded-full animate-pulse" />
            </div>
            <h2 className="text-5xl md:text-7xl font-bold mb-6 text-center">Sculpting Reality</h2>
            <p className="text-xl text-white/50 text-center max-w-2xl">We transform abstract concepts into tangible digital experiences that breathe and evolve.</p>
          </div>

        </div>
      </div>
    </div>
  );
}
