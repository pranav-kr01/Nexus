'use client';

import React, { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import TiltCard from '../TiltCard';
import { PROJECTS } from '@/data/projects';
import Link from 'next/link';

gsap.registerPlugin(ScrollTrigger);

export default function HorizontalShowcase() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const section = sectionRef.current;
    const container = containerRef.current;

    if (!section || !container) return;

    let scrollWidth = container.offsetWidth - window.innerWidth;

    gsap.to(container, {
      x: -scrollWidth,
      ease: "none",
      scrollTrigger: {
        trigger: section,
        pin: true,
        scrub: 1,
        end: () => "+=" + container.offsetWidth,
        invalidateOnRefresh: true,
      }
    });
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="h-screen overflow-hidden bg-zinc-950">
      <div 
        ref={containerRef} 
        className="h-full flex flex-nowrap items-center px-[10vw] gap-[10vw] w-fit"
      >
        <div className="flex-shrink-0 w-[40vw]">
          <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter">
            Selected <br /> <span className="text-accent">Artifacts</span>
          </h2>
          <p className="mt-6 text-white/40 max-w-sm text-lg">
            A curated collection of digital experiences that push the boundaries of interaction.
          </p>
        </div>

        {PROJECTS.map((project) => (
          <Link 
            key={project.id}
            href={`/projects/${project.slug}`}
            className="flex-shrink-0 w-[70vw] h-[60vh] relative group cursor-pointer"
          >
            <TiltCard>
              <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-20 blur-3xl group-hover:opacity-40 transition-opacity duration-500`} />
              <div className="w-full h-full glass-dark rounded-3xl overflow-hidden border border-white/10 p-12 flex flex-col justify-between group-hover:border-accent/50 transition-colors duration-500">
                <div className="flex justify-between items-start">
                  <span className="text-sm font-mono opacity-40">0{project.id} // {project.category}</span>
                  <span className="text-xs font-mono opacity-20">{project.year}</span>
                </div>
                <div>
                  <h3 className="text-5xl md:text-7xl font-bold tracking-tight group-hover:text-accent transition-colors duration-500">
                    {project.title}
                  </h3>
                  <p className="text-white/40 mt-2 font-mono uppercase tracking-widest text-xs">{project.subtitle}</p>
                </div>
                <div className="flex justify-between items-end">
                  <div className="flex gap-2">
                    {project.tech.map(t => (
                      <span key={t} className="text-[10px] border border-white/10 px-2 py-1 rounded-full opacity-40">{t}</span>
                    ))}
                  </div>
                  <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-300">
                    →
                  </div>
                </div>
              </div>
            </TiltCard>
          </Link>
        ))}

        <div className="flex-shrink-0 w-[40vw] text-center">
          <p className="text-2xl font-light opacity-60">Wait, there&apos;s more...</p>
        </div>
      </div>
    </section>
  );
}
