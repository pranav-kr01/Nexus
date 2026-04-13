'use client';

import { useEffect, useRef, useState } from 'react';
import * as Tone from 'tone';
import { useScroll } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';

export function AudioEngine() {
  const [isReady, setIsReady] = useState(false);
  const synthRef = useRef<Tone.PolySynth | null>(null);
  const filterRef = useRef<Tone.Filter | null>(null);
  const lfoRef = useRef<Tone.LFO | null>(null);

  useEffect(() => {
    // Only initialize if Tone context is started
    if (Tone.getContext().state === 'running' && !isReady) {
      const filter = new Tone.Filter({
        frequency: 400,
        type: 'lowpass',
        rolloff: -24
      }).toDestination();

      const reverb = new Tone.Reverb({
        decay: 10,
        wet: 0.5
      }).connect(filter);

      const synth = new Tone.PolySynth(Tone.Synth, {
        oscillator: { type: 'sine' },
        envelope: {
          attack: 2,
          decay: 1,
          sustain: 0.5,
          release: 4
        }
      }).connect(reverb);

      const lfo = new Tone.LFO(0.1, 200, 1000).connect(filter.frequency);
      lfo.start();

      synthRef.current = synth;
      filterRef.current = filter;
      lfoRef.current = lfo;
      setIsReady(true);

      // Start a base drone
      synth.triggerAttack(['C2', 'G2', 'C3'], Tone.now());
    }

    return () => {
      if (synthRef.current) {
        synthRef.current.dispose();
        filterRef.current?.dispose();
        lfoRef.current?.dispose();
      }
    };
  }, [isReady]);

  // We can't use useScroll here because AudioEngine is not inside <ScrollControls>
  // Instead, the Universe component will pass the scroll value to a global state or we use a workaround
  // For now, we interact with the audio context in the Universe component or via a shared store.
  
  return null;
}

export function StartPortal({ onStart }: { onStart: () => void }) {
  const [visible, setVisible] = useState(true);

  const start = async () => {
    await Tone.start();
    setVisible(false);
    onStart();
  };

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-xl">
      <div className="text-center group cursor-pointer" onClick={start}>
        <div className="w-24 h-24 mb-6 mx-auto border border-accent rounded-full flex items-center justify-center group-hover:bg-accent group-hover:scale-110 transition-all duration-500 animate-pulse">
          <div className="w-2 h-2 bg-accent group-hover:bg-black rounded-full" />
        </div>
        <h2 className="text-xl font-mono tracking-[0.5em] uppercase text-accent group-hover:text-white transition-colors">
          Connect to Nexus
        </h2>
        <p className="mt-4 text-xs text-white/20 uppercase tracking-widest">Initialising Neural Link // Audio Required</p>
      </div>
    </div>
  );
}
