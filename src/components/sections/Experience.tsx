"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import { experiences, education } from "@/data/experience";
import { FiBriefcase, FiBookOpen, FiMapPin } from "react-icons/fi";

function TimelineItem({
  item,
  index,
  type,
}: {
  item: (typeof experiences)[0] | (typeof education)[0];
  index: number;
  type: "work" | "edu";
}) {
  const isWork = type === "work";
  const work = isWork ? (item as (typeof experiences)[0]) : null;
  const edu = !isWork ? (item as (typeof education)[0]) : null;

  return (
    <motion.div
      initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      viewport={{ once: true, margin: "-50px" }}
      className={`relative flex items-start gap-6 ${
        index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
      }`}
    >
      {/* Timeline dot */}
      <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 z-10">
        <motion.div
          whileHover={{ scale: 1.3 }}
          className="w-4 h-4 rounded-full bg-gradient-to-r from-primary to-secondary ring-4 ring-background"
        />
      </div>

      {/* Card */}
      <div
        className={`w-full md:w-[calc(50%-2rem)] ${
          index % 2 === 0 ? "md:text-right md:pr-8" : "md:pl-8"
        }`}
      >
        <motion.div
          whileHover={{ scale: 1.02, y: -5 }}
          className="glass rounded-2xl p-6 group cursor-default"
        >
          <div
            className={`flex items-center gap-2 mb-3 ${
              index % 2 === 0 ? "md:justify-end" : ""
            }`}
          >
            {isWork ? (
              <FiBriefcase className="w-4 h-4 text-primary" />
            ) : (
              <FiBookOpen className="w-4 h-4 text-secondary" />
            )}
            <span className="text-xs text-primary font-mono">
              {isWork ? work!.period : edu!.period}
            </span>
          </div>

          <h3 className="text-xl font-bold text-foreground mb-1">
            {isWork ? work!.company : edu!.institution}
          </h3>
          <p className="text-sm text-secondary mb-1">
            {isWork ? work!.role : edu!.degree}
          </p>
          <div
            className={`flex items-center gap-1 text-xs text-muted mb-4 ${
              index % 2 === 0 ? "md:justify-end" : ""
            }`}
          >
            <FiMapPin className="w-3 h-3" />
            {isWork ? work!.location : edu!.location}
          </div>

          {isWork && work!.highlights && (
            <ul className={`space-y-2 ${index % 2 === 0 ? "md:text-right" : ""}`}>
              {work!.highlights.map((h, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.3 + i * 0.05 }}
                  viewport={{ once: true }}
                  className="text-sm text-muted leading-relaxed"
                >
                  <span className="text-primary mr-1">&#9656;</span> {h}
                </motion.li>
              ))}
            </ul>
          )}
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="experience" ref={containerRef} className="py-32 px-6 relative">
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          title="Experience"
          subtitle="My professional journey and education"
        />

        <div className="relative">
          {/* Animated timeline line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-card-border">
            <motion.div
              style={{ height: lineHeight }}
              className="w-full bg-gradient-to-b from-primary to-secondary"
            />
          </div>

          {/* Work Experience */}
          <div className="space-y-12 mb-16">
            {experiences.map((exp, i) => (
              <TimelineItem key={exp.company} item={exp} index={i} type="work" />
            ))}
          </div>

          {/* Education */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mb-8 text-center"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-muted">
              <FiBookOpen /> Education
            </span>
          </motion.div>

          <div className="space-y-12">
            {education.map((edu, i) => (
              <TimelineItem
                key={edu.institution}
                item={edu}
                index={i + experiences.length}
                type="edu"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
