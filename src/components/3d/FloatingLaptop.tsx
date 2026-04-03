"use client";

import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function FloatingLaptop() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [rotate, setRotate] = useState({ x: -20, y: 15 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      setRotate({ x: -20 + y * 15, y: 15 + x * 20 });
    };

    const el = containerRef.current;
    el?.addEventListener("mousemove", handleMouseMove);
    return () => el?.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const codeLines = [
    { width: "60%", color: "#06b6d4", delay: 0 },
    { width: "80%", color: "#8b5cf6", delay: 0.1 },
    { width: "45%", color: "#06b6d4", delay: 0.2 },
    { width: "70%", color: "#22d3ee", delay: 0.3 },
    { width: "55%", color: "#8b5cf6", delay: 0.4 },
    { width: "75%", color: "#06b6d4", delay: 0.5 },
    { width: "40%", color: "#a78bfa", delay: 0.6 },
    { width: "65%", color: "#22d3ee", delay: 0.7 },
  ];

  return (
    <div
      ref={containerRef}
      className="w-full h-[400px] md:h-[500px] flex items-center justify-center"
      style={{ perspective: "1200px" }}
    >
      <motion.div
        animate={{
          rotateX: rotate.x,
          rotateY: rotate.y,
          y: [0, -8, 0],
        }}
        transition={{
          rotateX: { type: "spring", stiffness: 100, damping: 20 },
          rotateY: { type: "spring", stiffness: 100, damping: 20 },
          y: { repeat: Infinity, duration: 3, ease: "easeInOut" },
        }}
        style={{ transformStyle: "preserve-3d" }}
        className="relative"
      >
        {/* Glow behind laptop */}
        <div className="absolute -inset-10 bg-primary/5 rounded-full blur-[80px] -z-10" />

        {/* Screen */}
        <div
          className="relative w-64 md:w-80 h-44 md:h-52 rounded-t-xl border border-white/10 overflow-hidden"
          style={{
            background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
            transformOrigin: "bottom center",
            transform: "rotateX(-5deg)",
            boxShadow: "0 0 30px rgba(6, 182, 212, 0.1), inset 0 0 30px rgba(0,0,0,0.3)",
          }}
        >
          {/* Screen bezel */}
          <div className="absolute inset-2 rounded-lg overflow-hidden bg-[#0a0e1a]">
            {/* Top bar */}
            <div className="flex items-center gap-1.5 px-3 py-2 bg-[#0d1117] border-b border-white/5">
              <div className="w-2 h-2 rounded-full bg-red-400/70" />
              <div className="w-2 h-2 rounded-full bg-yellow-400/70" />
              <div className="w-2 h-2 rounded-full bg-green-400/70" />
              <div className="ml-3 flex-1 h-3 rounded bg-white/5 max-w-[120px]" />
            </div>

            {/* Code lines */}
            <div className="p-3 space-y-2">
              {codeLines.map((line, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 + line.delay, duration: 0.4 }}
                  className="flex items-center gap-2"
                >
                  <span className="text-[8px] md:text-[10px] text-white/20 font-mono w-4 text-right">
                    {i + 1}
                  </span>
                  <div
                    className="h-1.5 md:h-2 rounded-sm"
                    style={{
                      width: line.width,
                      backgroundColor: line.color,
                      opacity: 0.4,
                    }}
                  />
                </motion.div>
              ))}
            </div>

            {/* Cursor blink */}
            <motion.div
              animate={{ opacity: [1, 0, 1] }}
              transition={{ repeat: Infinity, duration: 1 }}
              className="absolute bottom-6 left-10 w-1.5 h-3 bg-primary/60 rounded-sm"
            />
          </div>

          {/* Screen reflection */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(115deg, transparent 40%, rgba(255,255,255,0.03) 42%, transparent 44%)",
            }}
          />
        </div>

        {/* Hinge */}
        <div
          className="w-64 md:w-80 h-1.5 mx-auto rounded-b-sm"
          style={{
            background: "linear-gradient(to bottom, #334155, #1e293b)",
          }}
        />

        {/* Base / keyboard */}
        <div
          className="w-64 md:w-80 h-3 rounded-b-xl mx-auto"
          style={{
            background: "linear-gradient(to bottom, #1e293b, #0f172a)",
            transform: "rotateX(70deg)",
            transformOrigin: "top center",
            boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
          }}
        >
          {/* Trackpad */}
          <div className="w-16 h-1 mx-auto mt-0.5 rounded-sm bg-white/5" />
        </div>

        {/* Shadow */}
        <div
          className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-48 h-4 rounded-full opacity-30 blur-md"
          style={{
            background: "radial-gradient(ellipse, rgba(6, 182, 212, 0.3), transparent)",
          }}
        />
      </motion.div>
    </div>
  );
}
