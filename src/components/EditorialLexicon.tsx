"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, Sparkles } from "lucide-react";

interface LexiconEntry {
  letter: string;
  term: string;
  pronunciation?: string;
  category: "Quirk" | "Memory" | "Inside Joke" | "Promise";
  definition: string;
  footnote?: string;
}

const ENTRIES: LexiconEntry[] = [
  {
    letter: "A",
    term: "Always Angry but Cute",
    pronunciation: "/ˈɔːl.weɪz ˈæŋ.ɡri bət kjuːt/",
    category: "Quirk",
    definition: "Habit kamu yang gampang marah tapi lucu imut kacau.",
  },
  {
    letter: "B",
    term: "Breathtaking",
    pronunciation: "/breɪθˈteɪ.kɪŋ/",
    category: "Promise",
    definition:
      "How you always leave me in awe, whether through your words, actions, or simply by being yourself.",
  },
  {
    letter: "C",
    term: "Car Concerts",
    pronunciation: "/kɑːr ˈkɒn.sərts/",
    category: "Memory",
    definition:
      "Singing when we found a good music that i put on my playlist. wuidii twinkle twinkle",
  },
  {
    letter: "D",
    term: "Default Setting",
    pronunciation: "/dɪˈfɔːlt ˈsɛt.ɪŋ/",
    category: "Promise",
    definition:
      "No matter what life throws at us, I promise to always be your safe space, your home, and your default setting.",
  },
  {
    letter: "E",
    term: "Effortless Laughter",
    pronunciation: "/ˈɛf.ərt.ləs ˈlæf.tər/",
    category: "Quirk",
    definition:
      "How you make me laugh without even trying memang kamu menggemaskan bby.",
  },
];

export function EditorialLexicon() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="mt-28">
      <div className="text-center">
        <span className="text-[11px] uppercase tracking-[0.3em] text-amber-300/80">
          Chapter 02 ✦
        </span>
        <p className="mt-2 text-xs text-zinc-400 font-light">
          Kumpulan sifat, kenangan, and yang lucu" buat kamu.
        </p>
      </div>

      <div className="mt-12 divide-y divide-white/10 rounded-2xl border border-white/10 bg-zinc-900/40 backdrop-blur-md">
        {ENTRIES.map((entry, index) => {
          const isOpen = openIndex === index;

          return (
            <div
              key={entry.letter}
              className="group transition-colors duration-200 hover:bg-white/2"
            >
              <button
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="flex w-full items-center justify-between p-6 text-left"
              >
                <div className="flex items-center gap-6">
                  <span className="font-serif text-2xl italic text-amber-300/70 sm:text-3xl">
                    {entry.letter}
                  </span>
                  <div>
                    <h3 className="font-serif text-lg text-zinc-100 sm:text-xl">
                      {entry.term}
                    </h3>
                    {entry.pronunciation && (
                      <span className="text-[11px] text-zinc-500 font-mono">
                        {entry.pronunciation}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="hidden text-[10px] uppercase tracking-widest text-zinc-400 sm:inline-block border border-white/10 rounded-full px-2.5 py-0.5">
                    {entry.category}
                  </span>
                  <div className="rounded-full border border-white/10 p-1.5 text-zinc-400 transition-colors group-hover:border-amber-400/40 group-hover:text-amber-200">
                    {isOpen ? (
                      <Minus className="h-3.5 w-3.5" />
                    ) : (
                      <Plus className="h-3.5 w-3.5" />
                    )}
                  </div>
                </div>
              </button>

              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 pt-0 sm:pl-20">
                      <p className="text-sm font-light leading-relaxed text-zinc-300">
                        {entry.definition}
                      </p>
                      {entry.footnote && (
                        <p className="mt-3 text-xs italic text-amber-300/80 flex items-center gap-1.5">
                          <Sparkles className="h-3 w-3" />
                          {entry.footnote}
                        </p>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
