"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mic, MicOff, Sparkles } from "lucide-react";
import confetti from "canvas-confetti";

export function MicrophoneCandle() {
  const [blownOut, setBlownOut] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [audioLevel, setAudioLevel] = useState(0);
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);

  const audioContextRef = useRef<AudioContext | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const blowDurationRef = useRef<number>(0);

  const triggerConfetti = useCallback(() => {
    confetti({
      particleCount: 90,
      spread: 120,
      origin: { y: 0.6 },
      colors: ["#fbbf24", "#fef08a", "#f43f5e", "#e2e8f0"],
      disableForReducedMotion: true,
    });
  }, []);

  const extinguish = useCallback(() => {
    if (blownOut) return;
    setBlownOut(true);
    triggerConfetti();

    // Clean up microphone streams
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
    }
    if (audioContextRef.current && audioContextRef.current.state !== "closed") {
      audioContextRef.current.close();
    }
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }
    setIsListening(false);
  }, [blownOut, triggerConfetti]);

  const startListening = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      setHasPermission(true);
      setIsListening(true);

      const AudioContextClass =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      const ctx = new AudioContextClass();
      audioContextRef.current = ctx;

      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      analyser.smoothingTimeConstant = 0.3;

      const source = ctx.createMediaStreamSource(stream);
      source.connect(analyser);

      const dataArray = new Uint8Array(analyser.frequencyBinCount);

      const checkAudio = () => {
        analyser.getByteFrequencyData(dataArray);

        // Compute average frequency power focused on breath wind energy
        let sum = 0;
        for (let i = 0; i < dataArray.length; i++) {
          sum += dataArray[i];
        }
        const average = sum / dataArray.length;
        setAudioLevel(average);

        // A continuous blow usually spikes volume above 55
        if (average > 55) {
          blowDurationRef.current += 1;
          if (blowDurationRef.current > 8) {
            extinguish();
            return;
          }
        } else {
          blowDurationRef.current = Math.max(0, blowDurationRef.current - 1);
        }

        animationFrameRef.current = requestAnimationFrame(checkAudio);
      };

      checkAudio();
    } catch {
      setHasPermission(false);
      setIsListening(false);
    }
  };

  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
      if (
        audioContextRef.current &&
        audioContextRef.current.state !== "closed"
      ) {
        audioContextRef.current.close();
      }
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <span className="text-[11px] uppercase tracking-[0.3em] text-amber-300/80">
        Chapter 03 ✦
      </span>
      <h2 className="mt-2 font-serif text-3xl italic text-zinc-100 sm:text-4xl">
        Make a Wish & Blow the Candle
      </h2>
      <p className="mt-2 text-xs text-zinc-400 max-w-sm font-light">
        {blownOut
          ? "Your wish has been cast into the universe ✨"
          : isListening
            ? "Blow gently into your microphone..."
            : "Enable microphone to blow, or simply tap the flame."}
      </p>

      {/* Mic Activation Button */}
      {!blownOut && (
        <div className="mt-4">
          {!isListening ? (
            <button
              onClick={startListening}
              className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3.5 py-1.5 text-xs text-amber-200 transition-all hover:bg-amber-400/20"
            >
              <Mic className="h-3 w-3" />
              <span>Enable Blow Detection</span>
            </button>
          ) : (
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400"></span>
              </span>
              <span>Listening to breath...</span>
            </div>
          )}
          {hasPermission === false && (
            <p className="mt-2 text-[11px] text-zinc-500 flex items-center justify-center gap-1">
              <MicOff className="h-3 w-3" /> Mic unavailable — tap flame
              directly
            </p>
          )}
        </div>
      )}

      {/* Interactive Candle Setup */}
      <div
        onClick={extinguish}
        className="group relative mt-12 flex cursor-pointer flex-col items-center select-none"
      >
        <AnimatePresence>
          {!blownOut ? (
            <motion.div
              style={{
                scale: 1 + audioLevel * 0.005,
                rotate: audioLevel > 30 ? (Math.random() - 0.5) * 20 : 0,
              }}
              animate={{
                scale: [1, 1.12, 0.96, 1.08, 1],
                rotate: [-2, 2, -1, 3, -2],
              }}
              transition={{
                repeat: Infinity,
                duration: 1.3,
                ease: "easeInOut",
              }}
              className="relative h-10 w-4 rounded-full bg-linear-to-t from-amber-500 via-amber-300 to-white shadow-[0_0_30px_rgba(251,191,36,0.9)]"
            >
              {/* Internal Flame Core */}
              <div className="absolute inset-1 rounded-full bg-white/60 blur-[1px]" />
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 0 }}
              animate={{ opacity: [0, 0.7, 0], y: -35, x: [0, 6, -6, 0] }}
              transition={{ duration: 1.8 }}
              className="h-8 w-2 rounded-full bg-zinc-400 blur-sm"
            />
          )}
        </AnimatePresence>

        {/* Wick */}
        <div className="h-3 w-0.5 bg-zinc-400" />

        {/* Minimal Candle Body */}
        <div className="relative h-32 w-10 rounded-t-lg bg-linear-to-b from-zinc-700 via-zinc-800 to-zinc-900 border border-white/10 shadow-2xl">
          <div className="absolute inset-x-0 top-0 h-1 bg-white/20 rounded-t-lg" />
        </div>
      </div>
    </div>
  );
}
