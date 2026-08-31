"use client";

import { useRef, useEffect, useState } from "react";

interface ScratchCardProps {
  revealText: string;
  subText: string;
}

export function ScratchCard({ revealText, subText }: ScratchCardProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [scratched, setScratched] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Fill cover with charcoal metallic coating
    ctx.fillStyle = "#27272a";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#71717a";
    ctx.font = "12px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(
      "✦ SCRATCH TO REVEAL ✦",
      canvas.width / 2,
      canvas.height / 2 + 4,
    );

    let isDrawing = false;

    const scratch = (x: number, y: number) => {
      ctx.globalCompositeOperation = "destination-out";
      ctx.beginPath();
      ctx.arc(x, y, 18, 0, Math.PI * 2, false);
      ctx.fill();
      setScratched(true);
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDrawing) return;
      const rect = canvas.getBoundingClientRect();
      scratch(e.clientX - rect.left, e.clientY - rect.top);
    };

    const handleTouchMove = (e: TouchEvent) => {
      const rect = canvas.getBoundingClientRect();
      const touch = e.touches[0];
      scratch(touch.clientX - rect.left, touch.clientY - rect.top);
    };

    canvas.addEventListener("mousedown", () => (isDrawing = true));
    window.addEventListener("mouseup", () => (isDrawing = false));
    canvas.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("touchmove", handleTouchMove);

    return () => {
      canvas.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("touchmove", handleTouchMove);
    };
  }, []);

  return (
    <div className="relative mx-auto h-44 w-80 overflow-hidden rounded-2xl border border-amber-400/20 bg-zinc-900/80 p-6 text-center shadow-2xl">
      {/* Underlying Secret Message */}
      <div className="flex h-full flex-col items-center justify-center">
        <span className="text-[10px] uppercase tracking-widest text-amber-300/70">
          Exclusive Birthday Gift
        </span>
        <h3 className="mt-1 font-serif text-xl italic text-zinc-100">
          {revealText}
        </h3>
        <p className="mt-1 text-xs text-zinc-400">{subText}</p>
      </div>

      {/* Canvas Scratch Overlay */}
      <canvas
        ref={canvasRef}
        width={320}
        height={176}
        className="absolute inset-0 cursor-pointer touch-none transition-opacity duration-700"
      />
    </div>
  );
}
