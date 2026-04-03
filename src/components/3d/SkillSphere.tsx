"use client";

import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { skills } from "@/data/skills";

interface Point3D {
  x: number;
  y: number;
  z: number;
  name: string;
}

const COLORS = ["#06b6d4", "#8b5cf6", "#22d3ee", "#a78bfa", "#67e8f9"];

export default function SkillSphere() {
  const containerRef = useRef<HTMLDivElement>(null);
  const animRef = useRef<number>(0);
  const angleRef = useRef({ x: 0, y: 0 });
  const autoRotateRef = useRef(0);
  const [projected, setProjected] = useState<
    { x: number; y: number; z: number; scale: number; opacity: number; name: string; color: string }[]
  >([]);

  const points = useRef<Point3D[]>([]);

  useEffect(() => {
    const items = skills.slice(0, 28);
    const pts: Point3D[] = [];
    const phi = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < items.length; i++) {
      const y = 1 - (i / (items.length - 1)) * 2;
      const radius = Math.sqrt(1 - y * y);
      const theta = phi * i;
      pts.push({
        x: Math.cos(theta) * radius,
        y,
        z: Math.sin(theta) * radius,
        name: items[i].name,
      });
    }
    points.current = pts;
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      angleRef.current.x = (e.clientY - cy) * 0.0001;
      angleRef.current.y = (e.clientX - cx) * 0.0001;
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    let running = true;

    const animate = () => {
      if (!running) return;
      autoRotateRef.current += 0.003;

      const cosX = Math.cos(angleRef.current.x);
      const sinX = Math.sin(angleRef.current.x);
      const cosY = Math.cos(angleRef.current.y + autoRotateRef.current);
      const sinY = Math.sin(angleRef.current.y + autoRotateRef.current);

      const radius = 160;
      const newProjected = points.current.map((p, i) => {
        // Rotate around Y
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.x * sinY + p.z * cosY;
        // Rotate around X
        const y1 = p.y * cosX - z1 * sinX;
        const z2 = p.y * sinX + z1 * cosX;

        const scale = (z2 + 2) / 3;
        const opacity = Math.max(0.15, (z2 + 1.5) / 2.5);

        return {
          x: x1 * radius,
          y: y1 * radius,
          z: z2,
          scale: Math.max(0.5, scale),
          opacity,
          name: p.name,
          color: COLORS[i % COLORS.length],
        };
      });

      setProjected(newProjected);
      animRef.current = requestAnimationFrame(animate);
    };

    animate();
    return () => {
      running = false;
      cancelAnimationFrame(animRef.current);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[500px] md:h-[600px] flex items-center justify-center select-none"
    >
      {/* Center glow */}
      <div className="absolute w-48 h-48 rounded-full bg-primary/5 blur-[60px]" />

      {/* Orbit rings */}
      <div className="absolute w-72 h-72 rounded-full border border-primary/5" />
      <div className="absolute w-96 h-96 rounded-full border border-secondary/5" />

      {/* Skill nodes */}
      {projected
        .sort((a, b) => a.z - b.z)
        .map((p) => (
          <motion.div
            key={p.name}
            className="absolute flex items-center gap-2 cursor-default whitespace-nowrap"
            style={{
              left: `calc(50% + ${p.x}px)`,
              top: `calc(50% + ${p.y}px)`,
              transform: `translate(-50%, -50%) scale(${p.scale})`,
              opacity: p.opacity,
              zIndex: Math.round((p.z + 1) * 10),
            }}
            whileHover={{ scale: 1.3 }}
          >
            <div
              className="w-2 h-2 rounded-full shrink-0"
              style={{ backgroundColor: p.color }}
            />
            <span
              className="text-xs md:text-sm font-medium"
              style={{ color: p.color }}
            >
              {p.name}
            </span>
          </motion.div>
        ))}
    </div>
  );
}
