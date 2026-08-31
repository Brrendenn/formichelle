"use client";

import { motion } from "framer-motion";
import Image from "next/image";

interface PolaroidProps {
  src: string;
  caption: string;
  date?: string;
  initialRotate?: number;
}

export function PolaroidCard({
  src,
  caption,
  date,
  initialRotate = 0,
}: PolaroidProps) {
  return (
    <motion.div
      drag
      dragConstraints={{ left: -120, right: 120, top: -120, bottom: 120 }}
      dragElastic={0.15}
      whileHover={{ scale: 1.04, zIndex: 30, cursor: "grab" }}
      whileTap={{ scale: 0.98, cursor: "grabbing" }}
      initial={{ rotate: initialRotate }}
      className="inline-block w-64 select-none touch-none rounded-2xl border border-white/10 bg-zinc-900/90 p-4 pb-6 shadow-2xl backdrop-blur-md"
    >
      <div className="relative aspect-4/5 w-full overflow-hidden rounded-xl bg-zinc-800 pointer-events-none">
        <Image
          src={src}
          alt={caption}
          fill
          sizes="260px"
          className="object-cover"
        />
      </div>
      <div className="mt-4 flex flex-col items-center text-center">
        <p className="font-serif italic text-sm text-zinc-200">{caption}</p>
        {date && (
          <span className="mt-1 text-[10px] uppercase tracking-widest text-zinc-500">
            {date}
          </span>
        )}
      </div>
    </motion.div>
  );
}
