'use client';

import Hero from "@/components/Sections/Hero";
import PinnedIntro from "@/components/Sections/PinnedIntro";
import Capabilities from "@/components/Sections/Capabilities";
import HorizontalShowcase from "@/components/Sections/HorizontalShowcase";
import Philosophy from "@/components/Sections/Philosophy";
import NetworkSection from "@/components/Sections/NetworkSection";
import AIAssistant from "@/components/AIAssistant";
import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

export default function Home() {
  useEffect(() => {
    // Force ScrollTrigger refresh on mount
    window.scrollTo(0, 0);
    ScrollTrigger.refresh();
  }, []);

  return (
    <div className="relative w-full overflow-x-hidden">
      <Hero />
      <div className="relative z-10">
        <PinnedIntro />
        <Capabilities />
        <NetworkSection />
        <HorizontalShowcase />
        <Philosophy />
      </div>
      <AIAssistant />
      
      {/* Footer / Contact teaser */}
      <section className="h-screen flex items-center justify-center bg-black relative">
        <div className="text-center">
          <h2 className="text-4xl md:text-6xl font-bold mb-8 uppercase tracking-[0.2em] opacity-80">
            Beyond the Horizon
          </h2>
          <div className="w-24 h-1 bg-accent mx-auto mb-12" />
          <p className="text-white/40 max-w-lg mx-auto mb-16 px-4">
            The journey doesn&apos;t end here. It&apos;s a continuous evolution of form and function.
          </p>
          <button className="px-12 py-4 border border-white/20 rounded-full hover:bg-white hover:text-black transition-all duration-500 uppercase tracking-widest text-sm">
            Connect
          </button>
        </div>
        
        <div className="absolute bottom-10 right-10 flex gap-6 text-white/30 text-xs font-mono">
          <span>INSTAGRAM</span>
          <span>TWITTER</span>
          <span>AWARDS 2026</span>
        </div>
      </section>
    </div>
  );
}
