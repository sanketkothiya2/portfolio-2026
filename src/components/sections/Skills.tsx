"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";
import { skills, skillCategories, aiIconMap } from "@/data/skills";

const categoryColors: Record<string, { from: string; to: string; glow: string }> = {
  Languages:        { from: "#f59e0b", to: "#ef4444", glow: "rgba(245,158,11,0.15)" },
  Frontend:         { from: "#06b6d4", to: "#3b82f6", glow: "rgba(6,182,212,0.15)" },
  Backend:          { from: "#10b981", to: "#059669", glow: "rgba(16,185,129,0.15)" },
  Database:         { from: "#8b5cf6", to: "#7c3aed", glow: "rgba(139,92,246,0.15)" },
  "Cloud & DevOps": { from: "#f43f5e", to: "#e11d48", glow: "rgba(244,63,94,0.15)" },
  "AI & Automation":{ from: "#a855f7", to: "#06b6d4", glow: "rgba(168,85,247,0.2)" },
  "Data Analytics": { from: "#f59e0b", to: "#f97316", glow: "rgba(249,115,22,0.15)" },
};

function SkillCard({ skill, index }: { skill: (typeof skills)[0]; index: number }) {
  const [imgError, setImgError] = useState(false);
  const aiIcon = aiIconMap[skill.name];
  const catColors = categoryColors[skill.category] ?? { from: "#06b6d4", to: "#8b5cf6", glow: "rgba(6,182,212,0.1)" };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.85, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.85, y: -10 }}
      transition={{ duration: 0.3, delay: index * 0.025 }}
      whileHover={{ y: -6, scale: 1.04 }}
      className="group relative glass rounded-2xl p-4 cursor-default flex flex-col items-center gap-3 text-center overflow-hidden"
      style={{ minHeight: 110 }}
    >
      {/* Glow on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl pointer-events-none"
        style={{ background: `radial-gradient(circle at 50% 50%, ${catColors.glow}, transparent 70%)` }}
      />

      {/* Gradient top-border line */}
      <div
        className="absolute top-0 left-4 right-4 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: `linear-gradient(90deg, transparent, ${catColors.from}, ${catColors.to}, transparent)` }}
      />

      {/* Icon */}
      <div className="w-10 h-10 flex items-center justify-center rounded-xl relative z-10">
        {skill.icon && !imgError ? (
          <Image
            src={skill.icon}
            alt={skill.name}
            width={36}
            height={36}
            className="object-contain"
            style={{ filter: skill.name === "Next.js" || skill.name === "Express.js" ? "invert(1)" : "none" }}
            onError={() => setImgError(true)}
            unoptimized
          />
        ) : aiIcon ? (
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center text-lg font-bold"
            style={{ background: aiIcon.bg, color: aiIcon.text }}
          >
            {aiIcon.label}
          </div>
        ) : (
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold"
            style={{
              background: `linear-gradient(135deg, ${catColors.from}22, ${catColors.to}22)`,
              color: catColors.from,
            }}
          >
            {skill.name.slice(0, 2).toUpperCase()}
          </div>
        )}
      </div>

      {/* Name */}
      <span
        className="text-xs font-medium leading-tight relative z-10 transition-colors duration-200"
        style={{ color: "var(--muted)" }}
      >
        <span className="group-hover:text-foreground transition-colors">{skill.name}</span>
      </span>
    </motion.div>
  );
}

// AI & Automation featured card
function AIFeatureCard({ skill, index }: { skill: (typeof skills)[0]; index: number }) {
  const [imgError, setImgError] = useState(false);
  const aiIcon = aiIconMap[skill.name];

  const icons: Record<string, string> = {
    "LangChain": "🔗",
    "n8n": "🔄",
    "AI Agents": "🤖",
    "MCP": "⚡",
    "Claude API": "◆",
    "OpenAI API": "◎",
    "Cursor AI": "⬡",
    "RAG / Vector DB": "🗄️",
    "Prompt Engineering": "✦",
  };

  const descriptions: Record<string, string> = {
    "LangChain": "LLM orchestration & chains",
    "n8n": "Workflow automation platform",
    "AI Agents": "Autonomous agent systems",
    "MCP": "Model Context Protocol",
    "Claude API": "Anthropic Claude integration",
    "OpenAI API": "GPT-4 / embeddings",
    "Cursor AI": "AI-powered code editor",
    "RAG / Vector DB": "Retrieval-augmented generation",
    "Prompt Engineering": "LLM prompt optimization",
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -5, scale: 1.02 }}
      className="group glass rounded-2xl p-5 cursor-default relative overflow-hidden"
    >
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500 rounded-2xl pointer-events-none"
        style={{ background: "radial-gradient(circle at 50% 0%, rgba(168,85,247,0.12), transparent 70%)" }}
      />
      <div className="absolute top-0 left-6 right-6 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: "linear-gradient(90deg, transparent, #a855f7, #06b6d4, transparent)" }}
      />

      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0"
          style={{ background: "linear-gradient(135deg, rgba(168,85,247,0.15), rgba(6,182,212,0.15))" }}>
          {skill.icon && !imgError ? (
            <Image src={skill.icon} alt={skill.name} width={32} height={32}
              className="object-contain rounded-lg" onError={() => setImgError(true)} unoptimized />
          ) : (
            <span>{icons[skill.name] ?? skill.name.slice(0, 2)}</span>
          )}
        </div>
        <div>
          <h4 className="font-semibold text-foreground text-sm mb-1 group-hover:text-primary transition-colors">
            {skill.name}
          </h4>
          <p className="text-xs text-muted">{descriptions[skill.name] ?? ""}</p>
        </div>
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredSkills = activeCategory === "All"
    ? skills.filter(s => s.category !== "AI & Automation")
    : skills.filter(s => s.category === activeCategory);

  const aiSkills = skills.filter(s => s.category === "AI & Automation");
  const dataSkills = skills.filter(s => s.category === "Data Analytics");
  const showAI = activeCategory === "All" || activeCategory === "AI & Automation";
  const showData = activeCategory === "All" || activeCategory === "Data Analytics";
  const showRegular = activeCategory !== "AI & Automation" && activeCategory !== "Data Analytics";

  return (
    <section id="skills" className="py-32 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.015] to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <SectionHeading
          title="Skills & Expertise"
          subtitle="Full Stack Development · Data Analytics · AI Automation"
        />

        {/* Category filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-14">
          {skillCategories.map((cat) => {
            const isAI = cat === "AI & Automation";
            const isActive = activeCategory === cat;
            return (
              <motion.button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  isActive
                    ? isAI
                      ? "bg-gradient-to-r from-purple-500 to-cyan-500 text-white shadow-lg shadow-purple-500/20"
                      : "bg-gradient-to-r from-primary to-secondary text-white shadow-lg shadow-primary/20"
                    : "glass text-muted hover:text-foreground"
                }`}
              >
                {isAI ? "🤖 " : ""}{cat}
              </motion.button>
            );
          })}
        </div>

        {/* ---- AI & AUTOMATION SPOTLIGHT ---- */}
        <AnimatePresence mode="wait">
          {showAI && (
            <motion.div
              key="ai-section"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="mb-14"
            >
              {/* Section label */}
              <div className="flex items-center gap-4 mb-6">
                <div className="h-px flex-1 bg-gradient-to-r from-transparent to-purple-500/30" />
                <span className="flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold"
                  style={{ background: "linear-gradient(135deg, rgba(168,85,247,0.15), rgba(6,182,212,0.15))", color: "#a855f7", border: "1px solid rgba(168,85,247,0.2)" }}>
                  🤖 AI &amp; Automation Stack
                </span>
                <div className="h-px flex-1 bg-gradient-to-l from-transparent to-cyan-500/30" />
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {aiSkills.map((skill, i) => (
                  <AIFeatureCard key={skill.name} skill={skill} index={i} />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ---- DATA ANALYTICS SECTION ---- */}
        <AnimatePresence mode="wait">
          {showData && activeCategory === "All" && (
            <motion.div
              key="data-section"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mb-14"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="h-px flex-1 bg-gradient-to-r from-transparent to-amber-500/30" />
                <span className="flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold"
                  style={{ background: "rgba(245,158,11,0.1)", color: "#f59e0b", border: "1px solid rgba(245,158,11,0.2)" }}>
                  📊 Data Analytics
                </span>
                <div className="h-px flex-1 bg-gradient-to-l from-transparent to-amber-500/30" />
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-7 gap-3">
                {dataSkills.map((skill, i) => (
                  <SkillCard key={skill.name} skill={skill} index={i} />
                ))}
              </div>
            </motion.div>
          )}
          {showData && activeCategory === "Data Analytics" && (
            <motion.div
              key="data-full"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="mb-14 grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-7 gap-3"
            >
              {dataSkills.map((skill, i) => (
                <SkillCard key={skill.name} skill={skill} index={i} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* ---- REGULAR SKILLS GRID ---- */}
        <AnimatePresence mode="wait">
          {showRegular && (
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {activeCategory === "All" && (
                <div className="flex items-center gap-4 mb-6">
                  <div className="h-px flex-1 bg-gradient-to-r from-transparent to-primary/30" />
                  <span className="px-4 py-1.5 rounded-full text-xs font-semibold glass text-muted">
                    ⚡ Core Technologies
                  </span>
                  <div className="h-px flex-1 bg-gradient-to-l from-transparent to-primary/30" />
                </div>
              )}
              <motion.div
                layout
                className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 gap-3"
              >
                {filteredSkills.map((skill, i) => (
                  <SkillCard key={skill.name} skill={skill} index={i} />
                ))}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
