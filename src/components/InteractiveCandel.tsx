"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";

export function InteractiveCandle() {
  const [blownOut, setBlownOut] = useState(false);

  const handleBlowCandle = () => {
    if (blownOut) return;
    setBlownOut(true);

    // Full-screen refined champagne & gold confetti burst
    confetti({
      particleCount: 80,
      spread: 100,
      origin: { y: 0.6 },
      colors: ["#fbbf24", "#fef08a", "#f43f5e", "#ffffff"],
      disableForReducedMotion: true,
    });
  };

  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <span className="text-xs uppercase tracking-[0.3em] text-amber-300/80">
        Chapter 03
      </span>
      <h2 className="mt-2 font-serif text-3xl italic text-zinc-100 sm:text-4xl">
        Make a Birthday Wish
      </h2>
      <p className="mt-2 text-xs text-zinc-400">
        {blownOut
          ? "Your wish has been cast into the universe ✨"
          : "Tap the flame to blow out your candle"}
      </p>

      {/* Candle Visual */}
      <div
        onClick={handleBlowCandle}
        className="group relative mt-12 flex cursor-pointer flex-col items-center select-none"
      >
        {/* Flame */}
        {!blownOut ? (
          <motion.div
            animate={{
              scale: [1, 1.15, 0.95, 1.1, 1],
              rotate: [-2, 2, -1, 3, -2],
            }}
            transition={{ repeat: Infinity, duration: 1.4, ease: "easeInOut" }}
            className="relative h-10 w-4 rounded-full bg-linear-to-t from-amber-500 via-amber-300 to-white shadow-[0_0_25px_rgba(251,191,36,0.8)]"
          />
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 0 }}
            animate={{ opacity: [0, 0.7, 0], y: -25, x: [0, 4, -4, 0] }}
            transition={{ duration: 1.5 }}
            className="h-6 w-2 rounded-full bg-zinc-500 blur-sm"
          />
        )}

        {/* Candle Wick */}
        <div className="h-3 w-0.5 bg-zinc-400" />

        {/* Candle Pillar */}
        <div className="h-32 w-10 rounded-t-lg bg-linear-to-b from-zinc-700 via-zinc-800 to-zinc-900 border border-white/10 shadow-lg" />
      </div>
    </div>
  );
}
