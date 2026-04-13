'use client';

import { useParams, useRouter } from 'next/navigation';
import { PROJECTS } from '@/data/projects';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, User, Tag } from 'lucide-react';
import Magnetic from '@/components/Magnetic';
import { useEffect } from 'react';
import { gsap } from 'gsap';

export default function ProjectPage() {
  const { slug } = useParams();
  const router = useRouter();
  const project = PROJECTS.find(p => p.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!project) return <div className="h-screen flex items-center justify-center">Project not found</div>;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-black text-white"
    >
      {/* Header / Hero */}
      <section className={`relative h-[70vh] flex items-center justify-center overflow-hidden bg-gradient-to-br ${project.color}`}>
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
        <div className="relative z-10 text-center px-4">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
          >
            <span className="text-sm font-mono tracking-[0.3em] uppercase opacity-60 mb-4 block">
              Case Study // {project.year}
            </span>
            <h1 className="text-7xl md:text-9xl font-bold tracking-tighter uppercase mb-6">
              {project.title}
            </h1>
            <p className="text-xl md:text-2xl font-light max-w-2xl mx-auto opacity-80">
              {project.subtitle}
            </p>
          </motion.div>
        </div>

        {/* Back Button */}
        <div className="absolute top-10 left-10 z-50">
          <Magnetic>
            <button 
              onClick={() => router.push('/')}
              className="w-12 h-12 glass rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-all duration-300"
            >
              <ArrowLeft size={20} />
            </button>
          </Magnetic>
        </div>
      </section>

      {/* Content */}
      <section className="container mx-auto px-4 py-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          {/* Metadata */}
          <div className="space-y-12">
            <div>
              <h4 className="flex items-center gap-2 text-accent text-sm font-mono mb-4 uppercase tracking-widest">
                <Tag size={14} /> Category
              </h4>
              <p className="text-2xl font-light">{project.category}</p>
            </div>
            <div>
              <h4 className="flex items-center gap-2 text-accent text-sm font-mono mb-4 uppercase tracking-widest">
                <User size={14} /> Role
              </h4>
              <p className="text-2xl font-light">{project.role}</p>
            </div>
            <div>
              <h4 className="flex items-center gap-2 text-accent text-sm font-mono mb-4 uppercase tracking-widest">
                <Calendar size={14} /> Technologies
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.tech.map(t => (
                  <span key={t} className="px-4 py-2 glass rounded-lg text-sm">{t}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Body */}
          <div className="md:col-span-2 space-y-12">
            <h2 className="text-4xl font-bold tracking-tight">The Challenge</h2>
            <p className="text-xl text-white/60 leading-relaxed font-light">
              {project.description}
              <br /><br />
              Developing {project.title} required a deep dive into the limitations of modern web browsers, pushing the boundaries of what is possible with decentralized intelligence and synthetic neural networks. Our goal was to create a medium that doesn&apos;t just display data, but breathes it.
            </p>
            
            <div className={`h-[400px] rounded-3xl bg-gradient-to-tr ${project.color} opacity-30 border border-white/10 flex items-center justify-center`}>
              <span className="text-xs font-mono opacity-40 uppercase tracking-[0.5em]">Interactive Visualization [WIP]</span>
            </div>

            <h2 className="text-4xl font-bold tracking-tight">The Result</h2>
            <p className="text-xl text-white/60 leading-relaxed font-light">
              The outcome was a seamless convergence of light and motion, where every pixel is computed in real-time to react to user consciousness. We achieved a 60fps cinematic flow that feels as natural as biological thought.
            </p>
          </div>
        </div>
      </section>

      {/* Footer Nav */}
      <footer className="py-24 border-t border-white/5 text-center">
        <p className="text-sm font-mono opacity-20 mb-8 uppercase tracking-widest">Next Project</p>
        <button 
          onClick={() => {
            const nextIndex = (project.id % PROJECTS.length);
            router.push(`/projects/${PROJECTS[nextIndex].slug}`);
          }}
          className="text-5xl md:text-8xl font-bold hover:text-accent transition-colors duration-500 uppercase italic"
        >
          {PROJECTS[project.id % PROJECTS.length].title}
        </button>
      </footer>
    </motion.div>
  );
}
