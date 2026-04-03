"use client";

import { motion, useScroll, useTransform, useInView, useMotionValue, useSpring } from "framer-motion";
import { useRef, useEffect } from "react";
import dynamic from "next/dynamic";
import SectionHeading from "@/components/ui/SectionHeading";
import { FiBriefcase, FiMapPin, FiCode, FiAward } from "react-icons/fi";

const FloatingLaptop = dynamic(() => import("@/components/3d/FloatingLaptop"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[400px] md:h-[500px] flex items-center justify-center">
      <div className="w-16 h-16 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
    </div>
  ),
});

function CountUp({ target, suffix = "" }: { target: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { stiffness: 50, damping: 20 });
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      motionValue.set(target);
    }
  }, [isInView, motionValue, target]);

  useEffect(() => {
    const unsubscribe = spring.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent = Math.round(latest) + suffix;
      }
    });
    return unsubscribe;
  }, [spring, suffix]);

  return <span ref={ref}>0{suffix}</span>;
}

const stats = [
  { icon: FiBriefcase, label: "Years Experience", value: 4, suffix: "+" },
  { icon: FiCode, label: "Projects Delivered", value: 20, suffix: "+" },
  { icon: FiAward, label: "Companies", value: 2, suffix: "" },
  { icon: FiMapPin, label: "Location", value: 0, suffix: "", text: "Canada" },
];

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const y3 = useTransform(scrollYProgress, [0, 1], [80, -60]);
  const rotate1 = useTransform(scrollYProgress, [0, 1], [0, 45]);
  const rotate2 = useTransform(scrollYProgress, [0, 1], [0, -30]);
  const scale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.95, 1, 1, 0.95]);

  return (
    <section id="about" ref={containerRef} className="py-32 px-6 relative overflow-hidden">
      {/* Parallax background elements */}
      <motion.div
        style={{ y: y1, rotate: rotate1 }}
        className="absolute top-20 right-10 w-72 h-72 bg-primary/5 rounded-full blur-[100px] pointer-events-none"
      />
      <motion.div
        style={{ y: y2, rotate: rotate2 }}
        className="absolute bottom-20 left-10 w-64 h-64 bg-secondary/5 rounded-full blur-[100px] pointer-events-none"
      />

      {/* Floating decorative shapes */}
      <motion.div
        style={{ y: y3 }}
        className="absolute top-40 left-[5%] hidden lg:block pointer-events-none"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="w-16 h-16 border border-primary/10 rounded-lg"
        />
      </motion.div>
      <motion.div
        style={{ y: y1 }}
        className="absolute bottom-40 right-[8%] hidden lg:block pointer-events-none"
      >
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border border-secondary/10 rounded-full"
        />
      </motion.div>
      <motion.div
        style={{ y: y2 }}
        className="absolute top-[60%] left-[3%] hidden lg:block pointer-events-none"
      >
        <motion.div
          animate={{ rotate: 360, scale: [1, 1.2, 1] }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="w-8 h-8 border border-accent/10"
          style={{ clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)" }}
        />
      </motion.div>

      <motion.div style={{ scale }} className="max-w-7xl mx-auto">
        <SectionHeading
          title="About Me"
          subtitle="Passionate about building products that make a difference"
        />

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* 3D Laptop */}
          <motion.div
            initial={{ opacity: 0, x: -80, rotateY: -15 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
            transition={{ duration: 1, type: "spring", stiffness: 60 }}
            viewport={{ once: true }}
          >
            <FloatingLaptop />
          </motion.div>

          {/* Content */}
          <div className="space-y-6">
            {[
              "Full Stack Developer with 4+ years of experience designing and delivering scalable, high-performance web applications using modern frontend and backend technologies. Skilled in building responsive user interfaces and robust server-side systems.",
              "Strong expertise in RESTful APIs, microservices architecture, and cloud-native development on AWS. Experienced in Agile environments with a focus on clean code, testing, and continuous integration.",
              "Currently pursuing my Master\u2019s in Applied Computing at the University of Windsor, Canada, while working as a Software Developer at Accenture.",
            ].map((text, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: i * 0.15, type: "spring", stiffness: 80 }}
                viewport={{ once: true }}
                className="text-lg text-muted leading-relaxed"
              >
                {text}
              </motion.p>
            ))}

            {/* Stats with count-up */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 30, scale: 0.8 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.3 + i * 0.12,
                    type: "spring",
                    stiffness: 100,
                  }}
                  viewport={{ once: true }}
                  whileHover={{
                    scale: 1.08,
                    y: -8,
                    boxShadow: "0 10px 40px rgba(6,182,212,0.15)",
                  }}
                  className="glass rounded-2xl p-4 text-center group cursor-default transition-shadow"
                >
                  <motion.div
                    whileHover={{ rotate: [0, -10, 10, 0] }}
                    transition={{ duration: 0.4 }}
                  >
                    <stat.icon className="w-5 h-5 text-primary mx-auto mb-2 group-hover:text-accent transition-colors" />
                  </motion.div>
                  <div className="text-2xl font-bold gradient-text">
                    {stat.text ? stat.text : <CountUp target={stat.value} suffix={stat.suffix} />}
                  </div>
                  <div className="text-xs text-muted mt-1">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
