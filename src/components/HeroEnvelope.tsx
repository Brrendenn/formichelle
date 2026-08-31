"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";

export function HeroEnvelope({ onOpen }: { onOpen: () => void }) {
  const [opened, setOpened] = useState(false);

  const handleOpen = () => {
    setOpened(true);
    setTimeout(onOpen, 1000);
  };

  return (
    <AnimatePresence>
      {!opened && (
        <motion.div
          exit={{ opacity: 0, y: -40 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-zinc-950 px-4 text-center"
        >
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,rgba(251,191,36,0.08)_0%,transparent_65%)]" />

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="w-full max-w-sm rounded-2xl border border-white/10 bg-zinc-900/60 p-8 backdrop-blur-xl shadow-2xl"
          >
            <span className="text-[11px] uppercase tracking-[0.3em] text-amber-300/80">
              Personal Invitation
            </span>
            <h1 className="mt-3 font-serif text-3xl italic text-zinc-100">
              For My Future Wife
            </h1>
            <p className="mt-2 text-xs text-zinc-400 leading-relaxed font-light">
              A private digital archive celebrating another year of you.
            </p>

            <button
              onClick={handleOpen}
              className="group relative mt-8 flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl border border-amber-400/30 bg-amber-400/10 px-6 py-3.5 text-xs font-medium tracking-wider uppercase text-amber-200 transition-all hover:border-amber-400/60 hover:bg-amber-400/20"
            >
              <Sparkles className="h-3.5 w-3.5 transition-transform group-hover:rotate-12" />
              <span>Open Letter</span>
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
