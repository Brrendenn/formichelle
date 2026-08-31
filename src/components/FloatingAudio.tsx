"use client";

import { useState, useRef, useEffect } from "react";
import { Volume2, VolumeX } from "lucide-react";

interface FloatingAudioProps {
  autoPlayTrigger?: boolean;
}

export function FloatingAudio({ autoPlayTrigger }: FloatingAudioProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const hasAutoPlayedRef = useRef(false);

  // Trigger autoplay only once when the envelope opens
  useEffect(() => {
    if (autoPlayTrigger && !hasAutoPlayedRef.current && audioRef.current) {
      hasAutoPlayedRef.current = true;
      audioRef.current.volume = 0.6;
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {
          setIsPlaying(false);
        });
    }
  }, [autoPlayTrigger]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <audio ref={audioRef} src="/music.mp3" loop preload="auto" />
      <button
        type="button"
        onClick={togglePlay}
        className="flex items-center gap-2 rounded-full border border-white/10 bg-zinc-900/80 px-4 py-2 text-xs uppercase tracking-widest text-zinc-300 backdrop-blur-md transition-all hover:border-amber-400/40 hover:text-amber-200 shadow-xl active:scale-95"
      >
        {isPlaying ? (
          <>
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-400"></span>
            </span>
            <Volume2 className="h-3.5 w-3.5 text-amber-300" />
            <span>Pause Music</span>
          </>
        ) : (
          <>
            <VolumeX className="h-3.5 w-3.5 opacity-60" />
            <span>Play Music</span>
          </>
        )}
      </button>
    </div>
  );
}
