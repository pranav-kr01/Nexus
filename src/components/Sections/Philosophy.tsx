'use client';

import React, { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Philosophy() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const textLeftRef = useRef<HTMLDivElement>(null);
  const textRightRef = useRef<HTMLDivElement>(null);
  const centerContentRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Parallax text movement
    gsap.to(textLeftRef.current, {
      xPercent: -30,
      ease: "none",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true
      }
    });

    gsap.to(textRightRef.current, {
      xPercent: 30,
      ease: "none",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true
      }
    });

    // Center content reveal
    gsap.fromTo(centerContentRef.current, 
      { scale: 0.8, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 1.5,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 60%",
        }
      }
    );
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="py-64 relative overflow-hidden bg-black">
      {/* Background Parallax Text */}
      <div 
        ref={textLeftRef}
        className="absolute top-1/4 left-0 text-[20vw] font-black opacity-[0.03] whitespace-nowrap leading-none select-none pointer-events-none"
      >
        EVOLUTION ADAPTATION SYNERGY
      </div>
      <div 
        ref={textRightRef}
        className="absolute bottom-1/4 right-0 text-[20vw] font-black opacity-[0.03] whitespace-nowrap leading-none select-none pointer-events-none"
      >
        CONSCIOUSNESS CORE SYNAPSE
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div ref={centerContentRef} className="text-center max-w-4xl mx-auto">
          <h2 className="text-sm font-mono text-accent tracking-[0.6em] mb-12 uppercase">Our Pulse</h2>
          <div className="space-y-8">
            <h3 className="text-5xl md:text-8xl font-bold tracking-tighter leading-tight italic uppercase">
              Designing for the <span className="text-accent underline decoration-1 underline-offset-8">Singularity</span>
            </h3>
            <p className="text-xl md:text-2xl text-white/50 font-light leading-relaxed">
              We don&apos;t just build interfaces; we engineer digital consciousness. Our philosophy is rooted in the seamless union of biological intent and synthetic execution.
            </p>
          </div>

          <div className="mt-20 flex flex-wrap justify-center gap-12 border-t border-white/10 pt-16">
            <div className="text-center">
              <span className="block text-4xl font-bold mb-2">99.9%</span>
              <span className="text-xs font-mono opacity-40 uppercase tracking-widest">Efficiency</span>
            </div>
            <div className="text-center">
              <span className="block text-4xl font-bold mb-2">240ms</span>
              <span className="text-xs font-mono opacity-40 uppercase tracking-widest">Response</span>
            </div>
            <div className="text-center">
              <span className="block text-4xl font-bold mb-2">INF</span>
              <span className="text-xs font-mono opacity-40 uppercase tracking-widest">Scalability</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
