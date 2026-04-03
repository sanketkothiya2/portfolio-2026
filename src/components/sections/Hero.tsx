"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import MagneticButton from "@/components/ui/MagneticButton";
import { FiDownload, FiArrowRight } from "react-icons/fi";

const ParticleField = dynamic(() => import("@/components/3d/ParticleField"), {
  ssr: false,
});

const HeroShapes = dynamic(() => import("@/components/3d/HeroShapes"), {
  ssr: false,
});

const roles = [
  "Full Stack Developer",
  "React.js Expert",
  "Spring Boot Developer",
  "Cloud Architect",
  "Node.js Developer",
];

function Typewriter() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    const speed = deleting ? 40 : 80;

    if (!deleting && text === current) {
      const pause = setTimeout(() => setDeleting(true), 2000);
      return () => clearTimeout(pause);
    }

    if (deleting && text === "") {
      setDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
      return;
    }

    const timer = setTimeout(() => {
      setText(
        deleting ? current.slice(0, text.length - 1) : current.slice(0, text.length + 1)
      );
    }, speed);

    return () => clearTimeout(timer);
  }, [text, deleting, roleIndex]);

  return (
    <span className="inline-flex items-center">
      <span className="gradient-text">{text}</span>
      <motion.span
        animate={{ opacity: [1, 0] }}
        transition={{ repeat: Infinity, duration: 0.6 }}
        className="inline-block w-[3px] h-8 md:h-10 bg-primary ml-1"
      />
    </span>
  );
}

// Letter-by-letter animation
function AnimatedName({ text, className, delay = 0 }: { text: string; className?: string; delay?: number }) {
  return (
    <span className={className}>
      {text.split("").map((char, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 50, rotateX: -90 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{
            duration: 0.6,
            delay: delay + i * 0.05,
            type: "spring",
            stiffness: 100,
          }}
          className="inline-block"
          style={{ transformOrigin: "bottom" }}
        >
          {char}
        </motion.span>
      ))}
    </span>
  );
}

// Floating tech badges
const floatingTech = [
  { name: "React", x: "10%", y: "20%", duration: 6 },
  { name: "Node.js", x: "85%", y: "15%", duration: 7 },
  { name: "AWS", x: "5%", y: "70%", duration: 5.5 },
  { name: "Spring", x: "90%", y: "65%", duration: 8 },
  { name: "Docker", x: "15%", y: "45%", duration: 6.5 },
  { name: "TypeScript", x: "80%", y: "40%", duration: 7.5 },
];

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  const orbX1 = useTransform(springX, [-0.5, 0.5], [-30, 30]);
  const orbY1 = useTransform(springY, [-0.5, 0.5], [-30, 30]);
  const orbX2 = useTransform(springX, [-0.5, 0.5], [20, -20]);
  const orbY2 = useTransform(springY, [-0.5, 0.5], [20, -20]);

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      mouseX.set(e.clientX / window.innerWidth - 0.5);
      mouseY.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, [mouseX, mouseY]);

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <ParticleField />
      <HeroShapes />

      {/* Animated gradient orbs - react to mouse */}
      <motion.div
        style={{ x: orbX1, y: orbY1 }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.08, 0.15, 0.08],
        }}
        transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
        className="absolute top-1/4 -left-32 w-[500px] h-[500px] bg-primary rounded-full blur-[150px] pointer-events-none"
      />
      <motion.div
        style={{ x: orbX2, y: orbY2 }}
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.06, 0.12, 0.06],
        }}
        transition={{ repeat: Infinity, duration: 7, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-1/4 -right-32 w-[500px] h-[500px] bg-secondary rounded-full blur-[150px] pointer-events-none"
      />

      {/* Third orb - center bottom */}
      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.04, 0.1, 0.04],
          x: [0, 30, -20, 0],
        }}
        transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }}
        className="absolute bottom-0 left-1/3 w-[400px] h-[400px] bg-accent rounded-full blur-[130px] pointer-events-none"
      />

      {/* Floating tech badges */}
      {floatingTech.map((tech, i) => (
        <motion.div
          key={tech.name}
          initial={{ opacity: 0 }}
          animate={{
            opacity: [0, 0.4, 0.4, 0],
            y: [0, -20, -10, 0],
            x: [0, i % 2 === 0 ? 10 : -10, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: tech.duration,
            delay: i * 0.8,
            ease: "easeInOut",
          }}
          className="absolute hidden md:block px-3 py-1.5 rounded-full glass text-xs text-primary/50 font-mono pointer-events-none"
          style={{ left: tech.x, top: tech.y }}
        >
          &lt;{tech.name} /&gt;
        </motion.div>
      ))}

      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2, type: "spring" }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
          </span>
          <span className="text-sm text-muted">Available for opportunities</span>
        </motion.div>

        {/* Name - letter by letter animation */}
        <h1 className="text-5xl sm:text-7xl md:text-8xl font-bold tracking-tight mb-6">
          <AnimatedName text="Sanket" className="block text-foreground" delay={0.4} />
          <AnimatedName text="Kothiya" className="block gradient-text" delay={0.8} />
        </h1>

        {/* Animated underline */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 1.4, ease: "easeOut" }}
          className="w-32 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-6 rounded-full"
        />

        {/* Typewriter role */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="text-xl md:text-2xl mb-4 font-light h-10 flex items-center justify-center"
        >
          <Typewriter />
        </motion.div>

        {/* Expertise pills */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.7 }}
          className="flex flex-wrap justify-center gap-2 max-w-2xl mx-auto mb-10"
        >
          {[
            { label: "Full Stack Development", color: "#06b6d4", icon: "⚡" },
            { label: "Data Analytics", color: "#f59e0b", icon: "📊" },
            { label: "AI Automation", color: "#a855f7", icon: "🤖" },
          ].map((pill, i) => (
            <motion.span
              key={pill.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.8 + i * 0.15, type: "spring" }}
              whileHover={{ scale: 1.05, y: -2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium glass"
              style={{
                border: `1px solid ${pill.color}30`,
                color: pill.color,
                boxShadow: `0 0 20px ${pill.color}10`,
              }}
            >
              <span>{pill.icon}</span>
              {pill.label}
            </motion.span>
          ))}
        </motion.div>

        {/* CTAs with stagger */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.9 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <MagneticButton href="#projects" variant="primary">
            View Projects <FiArrowRight />
          </MagneticButton>
          <MagneticButton href="#contact" variant="outline">
            Contact Me
          </MagneticButton>
          <MagneticButton href="https://drive.google.com/file/d/1FoQ9T-9xoEf20kqpQE1v0Lddf_q9k1-P/view?usp=sharing" variant="outline">
            <FiDownload /> Resume
          </MagneticButton>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            className="flex flex-col items-center gap-2"
          >
            <span className="text-xs text-muted/50 tracking-widest uppercase">Scroll</span>
            <div className="w-6 h-10 rounded-full border-2 border-muted/20 flex items-start justify-center p-1.5">
              <motion.div
                animate={{ y: [0, 12, 0], opacity: [1, 0.3, 1] }}
                transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
                className="w-1.5 h-1.5 rounded-full bg-primary"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
