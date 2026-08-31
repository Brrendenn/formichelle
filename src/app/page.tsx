"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { HeroEnvelope } from "@/components/HeroEnvelope";
import { PolaroidCard } from "@/components/PolaroidCard";
import { EditorialLexicon } from "@/components/EditorialLexicon";
import { MicrophoneCandle } from "@/components/MicrophoneCandle";
import { ScratchCard } from "@/components/ScratchCard";
import { FloatingAudio } from "@/components/FloatingAudio";

export default function Home() {
  const [unlocked, setUnlocked] = useState(false);

  return (
    <main className="relative min-h-screen px-4 pb-32">
      <FloatingAudio autoPlayTrigger={unlocked} />
      <HeroEnvelope onOpen={() => setUnlocked(true)} />

      {unlocked && (
        <div className="mx-auto max-w-4xl pt-24 sm:pt-36">
          {/* Act 1: Hero */}
          <section className="text-center">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xs uppercase tracking-[0.3em] text-amber-300/80"
            >
              Edition No. 21 ✦ A Private Archive
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-4 font-serif text-5xl italic tracking-tight text-zinc-100 sm:text-7xl"
            >
              Happy Birthday, My Love
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mx-auto mt-4 max-w-lg text-sm text-zinc-400 leading-relaxed font-light"
            >
              Photos of our moments together, a special birthday wish, and a
              secret surprise waiting for you at the end.
            </motion.p>
          </section>

          {/* Act 2: Draggable Polaroids */}
          <section className="relative mt-20 flex flex-wrap items-center justify-center gap-6 py-12">
            <PolaroidCard
              src="/photos/photo1.jpeg"
              caption="Our Weekend Dates"
              initialRotate={-4}
            />
            <PolaroidCard
              src="/photos/photo2.jpeg"
              caption="How Beautiful You Are"
              initialRotate={3}
            />
            <PolaroidCard
              src="/photos/photo3.jpeg"
              caption="Your Favorite Photo"
              initialRotate={-2}
            />
          </section>

          {/* Act 3: Filterable Memory Gallery */}
          <EditorialLexicon />

          {/* Act 4: Microphone-Enabled Candle Blow Ritual */}
          <MicrophoneCandle />

          {/* Act 5: The Letter & Scratch Off */}
          <section className="mt-16 rounded-3xl border border-white/10 bg-zinc-900/40 p-8 sm:p-14 backdrop-blur-md text-center">
            <span className="text-xs uppercase tracking-[0.3em] text-amber-300/80">
              Chapter 04 ✦ The Letter
            </span>
            <div className="mx-auto mt-6 max-w-xl space-y-4 font-serif text-lg italic text-zinc-300 leading-relaxed">
              <p>
                &ldquo;Every day with you is a gentle reminder of how beautiful
                life can be. Thank you for your warmth, your laughter, and for
                being my favorite part of every day.&rdquo;
              </p>
              <p className="text-sm not-italic font-sans text-zinc-500 pt-2">
                Forever & Always,
              </p>
              <p className="text-sm not-italic font-sans text-zinc-500">
                I Love You So Much Sayangku
              </p>
            </div>

            <div className="mt-12">
              <ScratchCard
                revealText="Shopping Budget of Rp 2.750.000 for your Birthday Gift"
                subText="Get Ready to Shop! 🎁"
              />
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
