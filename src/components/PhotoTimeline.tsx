"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X, Calendar, MapPin } from "lucide-react";

interface Memory {
  id: string;
  src: string;
  title: string;
  caption: string;
  date: string;
  location: string;
  category: "Trips" | "Date Nights" | "Candid";
}

const MEMORIES: Memory[] = [
  {
    id: "1",
    src: "/photos/photo1.jpg",
    title: "Quiet Coffee Mornings",
    caption: "Finding our favorite corner table and staying there for hours.",
    date: "October 14, 2025",
    location: "Artisan Roastery",
    category: "Date Nights",
  },
  {
    id: "2",
    src: "/photos/photo2.jpg",
    title: "The Spontaneous Road Trip",
    caption: "Singing terribly to old playlists with the windows rolled down.",
    date: "January 22, 2026",
    location: "Coastal Highway",
    category: "Trips",
  },
  {
    id: "3",
    src: "/photos/photo3.jpg",
    title: "Golden Hour Glow",
    caption: "The exact moment you laughed so hard you couldn't breathe.",
    date: "May 03, 2026",
    location: "Sunset Point",
    category: "Candid",
  },
  {
    id: "4",
    src: "/photos/photo4.jpg",
    title: "Midsummer Getaway",
    caption: "Walking through hidden alleyways until late at night.",
    date: "July 18, 2026",
    location: "Old Town",
    category: "Trips",
  },
];

const CATEGORIES = ["All", "Trips", "Date Nights", "Candid"] as const;

export function PhotoTimeline() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedMemory, setSelectedMemory] = useState<Memory | null>(null);

  const filteredMemories =
    activeCategory === "All"
      ? MEMORIES
      : MEMORIES.filter((m) => m.category === activeCategory);

  return (
    <section className="mt-28">
      <div className="text-center">
        <span className="text-[11px] uppercase tracking-[0.3em] text-amber-300/80">
          Chapter 02 ✦ Visual Archive
        </span>
        <h2 className="mt-2 font-serif text-3xl italic text-zinc-100 sm:text-4xl">
          Moments in Time
        </h2>
        <p className="mt-2 text-xs text-zinc-400">
          Filter through our chapters or tap any image to expand.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
        {CATEGORIES.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`relative rounded-full px-4 py-1.5 text-xs transition-colors duration-300 ${
              activeCategory === category
                ? "text-zinc-950 font-medium"
                : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            {activeCategory === category && (
              <motion.div
                layoutId="activeFilterPill"
                className="absolute inset-0 rounded-full bg-amber-300"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative z-10">{category}</span>
          </button>
        ))}
      </div>

      {/* Photo Grid */}
      <motion.div
        layout
        className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-2"
      >
        <AnimatePresence>
          {filteredMemories.map((memory) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.35 }}
              key={memory.id}
              onClick={() => setSelectedMemory(memory)}
              className="group relative cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/60 p-4 backdrop-blur-sm transition-all hover:border-amber-400/40"
            >
              <div className="relative aspect-4/3 w-full overflow-hidden rounded-xl bg-zinc-800">
                <Image
                  src={memory.src}
                  alt={memory.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="mt-4 flex items-center justify-between">
                <h3 className="font-serif italic text-lg text-zinc-100">
                  {memory.title}
                </h3>
                <span className="text-[10px] uppercase tracking-widest text-amber-300/80 bg-amber-400/10 border border-amber-400/20 px-2 py-0.5 rounded-full">
                  {memory.category}
                </span>
              </div>

              <p className="mt-1 text-xs text-zinc-400 line-clamp-2">
                {memory.caption}
              </p>

              <div className="mt-3 flex items-center gap-4 text-[11px] text-zinc-500">
                <span className="flex items-center gap-1">
                  <Calendar className="h-3 w-3" /> {memory.date}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="h-3 w-3" /> {memory.location}
                </span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Full-Screen Lightbox Modal */}
      <AnimatePresence>
        {selectedMemory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedMemory(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/90 p-4 backdrop-blur-xl"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full overflow-hidden rounded-3xl border border-white/10 bg-zinc-900 p-6 shadow-2xl"
            >
              <button
                onClick={() => setSelectedMemory(null)}
                className="absolute right-4 top-4 rounded-full bg-zinc-800/80 p-2 text-zinc-300 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative aspect-16/10 w-full overflow-hidden rounded-2xl bg-zinc-800">
                <Image
                  src={selectedMemory.src}
                  alt={selectedMemory.title}
                  fill
                  sizes="672px"
                  className="object-cover"
                />
              </div>

              <div className="mt-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif italic text-2xl text-zinc-100">
                    {selectedMemory.title}
                  </h3>
                  <span className="text-xs text-amber-300">
                    {selectedMemory.date}
                  </span>
                </div>
                <p className="mt-2 text-sm text-zinc-300 leading-relaxed font-light">
                  {selectedMemory.caption}
                </p>
                <p className="mt-3 text-xs text-zinc-500 flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" /> Captured in{" "}
                  {selectedMemory.location}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
