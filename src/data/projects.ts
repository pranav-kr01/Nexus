import { Project } from "@/types";

export const PROJECTS: Project[] = [
  {
    id: 1,
    slug: "cyberpunk",
    title: "CYBERPUNK",
    subtitle: "Synthetic Neural Networks",
    description: "An exploration into the fusion of biological consciousness and abrasive digital architecture. Cyberpunk represents the chaotic beauty of the silicon era.",
    color: "from-purple-600 to-blue-600",
    accent: "#8b5cf6",
    category: "EXPERIMENTAL UI",
    year: "2026",
    role: "Lead Creative",
    tech: ["Three.js", "GLSL", "GSAP"]
  },
  {
    id: 2,
    slug: "neon-ghost",
    title: "NEON GHOST",
    subtitle: "Spectral Visualizations",
    description: "A visualization of the data trails we leave behind. Neon Ghost captures the ephemeral nature of the digital self in a world of constant surveillance.",
    color: "from-pink-600 to-rose-600",
    accent: "#f43f5e",
    category: "DATA ART",
    year: "2025",
    role: "Interactive Dev",
    tech: ["React Fiber", "Post Processing", "WebGPU"]
  },
  {
    id: 3,
    slug: "void-echo",
    title: "VOID ECHO",
    subtitle: "Acoustic Resonance",
    description: "What happens when the digital universe stops speaking? Void Echo is a contemplative journey through empty data centers and abandoned servers.",
    color: "from-emerald-600 to-teal-600",
    accent: "#10b981",
    category: "DIGITAL LORE",
    year: "2024",
    role: "Visual Designer",
    tech: ["Framer Motion", "Audio Spectrum", "p5.js"]
  },
  {
    id: 4,
    slug: "solar-flare",
    title: "SOLAR FLARE",
    subtitle: "Thermal Intelligence",
    description: "Harnessing the raw power of the sun to drive distributed intelligence. Solar Flare simulates the heat and energy of a star in a handheld experience.",
    color: "from-orange-600 to-yellow-600",
    accent: "#f59e0b",
    category: "CORE SYSTEM",
    year: "2026",
    role: "System Architect",
    tech: ["React", "Custom Shaders", "AI"]
  }
];
