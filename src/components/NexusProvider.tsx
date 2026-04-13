'use client';

import { useState } from "react";
import { AudioEngine, StartPortal } from "@/components/AudioEngine";
import Universe from "@/components/Three/Universe";
import CustomCursor from "@/components/CustomCursor";

export default function NexusProvider({ children }: { children: React.ReactNode }) {
  const [audioStarted, setAudioStarted] = useState(false);

  return (
    <>
      <StartPortal onStart={() => setAudioStarted(true)} />
      {audioStarted && <AudioEngine />}
      <Universe />
      <CustomCursor />
      <main className="relative z-10 pointer-events-none child-pointer-events-auto">
        {children}
      </main>
    </>
  );
}
