"use client";

import { motion } from "framer-motion";

/* ---- Wireframe Cube (CSS 3D) ---- */
function WireframeCube({ size = 80, color = "#06b6d4", opacity = 0.15 }) {
  const half = size / 2;
  const style = {
    border: `1px solid`,
    borderColor: color,
    opacity,
    position: "absolute" as const,
    width: size,
    height: size,
  };
  return (
    <div style={{ width: size, height: size, transformStyle: "preserve-3d", position: "relative" }}>
      {/* front */}
      <div style={{ ...style, transform: `translateZ(${half}px)` }} />
      {/* back */}
      <div style={{ ...style, transform: `translateZ(-${half}px) rotateY(180deg)` }} />
      {/* left */}
      <div style={{ ...style, transform: `translateX(-${half}px) rotateY(-90deg)` }} />
      {/* right */}
      <div style={{ ...style, transform: `translateX(${half}px) rotateY(90deg)` }} />
      {/* top */}
      <div style={{ ...style, transform: `translateY(-${half}px) rotateX(90deg)` }} />
      {/* bottom */}
      <div style={{ ...style, transform: `translateY(${half}px) rotateX(-90deg)` }} />
    </div>
  );
}

/* ---- Orbiting Ring ---- */
function OrbitRing({ radius = 60, color = "#8b5cf6", opacity = 0.12 }) {
  return (
    <div
      style={{
        width: radius * 2,
        height: radius * 2,
        border: `1px solid ${color}`,
        borderRadius: "50%",
        opacity,
        position: "relative",
      }}
    >
      {/* Orbiting dot */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
        style={{
          position: "absolute",
          inset: 0,
        }}
      >
        <div
          style={{
            width: 6,
            height: 6,
            borderRadius: "50%",
            backgroundColor: color,
            position: "absolute",
            top: -3,
            left: "50%",
            marginLeft: -3,
            boxShadow: `0 0 10px ${color}`,
          }}
        />
      </motion.div>
    </div>
  );
}

/* ---- Code Block Floating ---- */
function FloatingCodeBlock({ lines, x, y }: { lines: string[]; x: string; y: string }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 2, duration: 1 }}
      className="absolute hidden lg:block pointer-events-none"
      style={{ left: x, top: y }}
    >
      <motion.div
        animate={{ y: [0, -8, 0], rotateZ: [0, 1, -1, 0] }}
        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
        className="glass rounded-lg p-3 font-mono text-[10px] leading-relaxed"
        style={{ opacity: 0.4 }}
      >
        {lines.map((line, i) => (
          <div key={i} className="whitespace-nowrap">
            <span className="text-muted/30 mr-2">{i + 1}</span>
            <span
              dangerouslySetInnerHTML={{ __html: line }}
            />
          </div>
        ))}
      </motion.div>
    </motion.div>
  );
}

/* ---- DNA Helix ---- */
function DNAHelix({ height = 200, color1 = "#06b6d4", color2 = "#8b5cf6" }) {
  const dots = 12;
  return (
    <div style={{ position: "relative", width: 40, height }}>
      {Array.from({ length: dots }).map((_, i) => {
        const progress = i / dots;
        const yPos = progress * height;
        const xOffset1 = Math.sin(progress * Math.PI * 3) * 15;
        const xOffset2 = Math.sin(progress * Math.PI * 3 + Math.PI) * 15;
        const z1 = Math.cos(progress * Math.PI * 3);
        const z2 = Math.cos(progress * Math.PI * 3 + Math.PI);
        return (
          <div key={i}>
            <motion.div
              animate={{ x: [xOffset1, -xOffset1, xOffset1] }}
              transition={{ repeat: Infinity, duration: 3, delay: i * 0.15, ease: "easeInOut" }}
              style={{
                position: "absolute",
                top: yPos,
                left: 20 + xOffset1,
                width: 4 + z1 * 2,
                height: 4 + z1 * 2,
                borderRadius: "50%",
                backgroundColor: color1,
                opacity: 0.3 + z1 * 0.2,
              }}
            />
            <motion.div
              animate={{ x: [xOffset2, -xOffset2, xOffset2] }}
              transition={{ repeat: Infinity, duration: 3, delay: i * 0.15, ease: "easeInOut" }}
              style={{
                position: "absolute",
                top: yPos,
                left: 20 + xOffset2,
                width: 4 + z2 * 2,
                height: 4 + z2 * 2,
                borderRadius: "50%",
                backgroundColor: color2,
                opacity: 0.3 + z2 * 0.2,
              }}
            />
          </div>
        );
      })}
    </div>
  );
}

export default function HeroShapes() {
  return (
    <>
      {/* ===== LEFT SIDE ===== */}

      {/* Rotating cube - left upper */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute hidden md:block pointer-events-none"
        style={{ left: "5%", top: "20%", perspective: 400 }}
      >
        <motion.div
          animate={{ rotateX: 360, rotateY: 360 }}
          transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
          style={{ transformStyle: "preserve-3d" }}
        >
          <WireframeCube size={70} color="#06b6d4" opacity={0.12} />
        </motion.div>
      </motion.div>

      {/* Orbit ring - left middle */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, -15, 0] }}
        transition={{ opacity: { delay: 1.5 }, y: { repeat: Infinity, duration: 5, ease: "easeInOut" } }}
        className="absolute hidden md:block pointer-events-none"
        style={{ left: "8%", top: "50%", perspective: 400 }}
      >
        <motion.div
          animate={{ rotateX: 60, rotateY: [0, 360] }}
          transition={{ rotateY: { repeat: Infinity, duration: 12, ease: "linear" } }}
          style={{ transformStyle: "preserve-3d" }}
        >
          <OrbitRing radius={50} color="#8b5cf6" opacity={0.15} />
        </motion.div>
      </motion.div>

      {/* DNA Helix - left lower */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute hidden lg:block pointer-events-none"
        style={{ left: "12%", top: "60%" }}
      >
        <DNAHelix height={150} />
      </motion.div>

      {/* Small rotating diamond - left */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute hidden md:block pointer-events-none"
        style={{ left: "15%", top: "30%", perspective: 300 }}
      >
        <motion.div
          animate={{ rotateZ: 360, y: [0, -10, 0] }}
          transition={{
            rotateZ: { repeat: Infinity, duration: 8, ease: "linear" },
            y: { repeat: Infinity, duration: 4, ease: "easeInOut" },
          }}
        >
          <div
            style={{
              width: 30,
              height: 30,
              border: "1px solid #22d3ee",
              opacity: 0.15,
              transform: "rotate(45deg)",
            }}
          />
        </motion.div>
      </motion.div>

      {/* ===== RIGHT SIDE ===== */}

      {/* Rotating cube - right upper */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.3, duration: 1 }}
        className="absolute hidden md:block pointer-events-none"
        style={{ right: "6%", top: "15%", perspective: 400 }}
      >
        <motion.div
          animate={{ rotateX: -360, rotateY: 360, rotateZ: 180 }}
          transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
          style={{ transformStyle: "preserve-3d" }}
        >
          <WireframeCube size={55} color="#8b5cf6" opacity={0.1} />
        </motion.div>
      </motion.div>

      {/* Orbit ring - right middle */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 12, 0] }}
        transition={{ opacity: { delay: 1.8 }, y: { repeat: Infinity, duration: 6, ease: "easeInOut" } }}
        className="absolute hidden md:block pointer-events-none"
        style={{ right: "10%", top: "45%", perspective: 400 }}
      >
        <motion.div
          animate={{ rotateX: -45, rotateY: [0, -360] }}
          transition={{ rotateY: { repeat: Infinity, duration: 10, ease: "linear" } }}
          style={{ transformStyle: "preserve-3d" }}
        >
          <OrbitRing radius={40} color="#06b6d4" opacity={0.12} />
        </motion.div>
      </motion.div>

      {/* Nested rings - right */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute hidden lg:block pointer-events-none"
        style={{ right: "5%", top: "65%", perspective: 500 }}
      >
        <motion.div
          animate={{ rotateX: [0, 360], rotateZ: [0, 180] }}
          transition={{ repeat: Infinity, duration: 18, ease: "linear" }}
          style={{ transformStyle: "preserve-3d", position: "relative", width: 80, height: 80 }}
        >
          <div style={{
            position: "absolute", inset: 0,
            border: "1px solid #06b6d4", borderRadius: "50%", opacity: 0.1,
          }} />
          <div style={{
            position: "absolute", inset: 10,
            border: "1px solid #8b5cf6", borderRadius: "50%", opacity: 0.1,
            transform: "rotateY(60deg)",
          }} />
          <div style={{
            position: "absolute", inset: 20,
            border: "1px solid #22d3ee", borderRadius: "50%", opacity: 0.1,
            transform: "rotateX(60deg)",
          }} />
        </motion.div>
      </motion.div>

      {/* Small rotating triangle - right */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute hidden md:block pointer-events-none"
        style={{ right: "15%", top: "30%", perspective: 300 }}
      >
        <motion.div
          animate={{ rotateZ: -360, y: [0, 8, 0] }}
          transition={{
            rotateZ: { repeat: Infinity, duration: 10, ease: "linear" },
            y: { repeat: Infinity, duration: 5, ease: "easeInOut" },
          }}
        >
          <div
            style={{
              width: 0,
              height: 0,
              borderLeft: "15px solid transparent",
              borderRight: "15px solid transparent",
              borderBottom: "26px solid rgba(139,92,246,0.12)",
            }}
          />
        </motion.div>
      </motion.div>

      {/* Floating code blocks */}
      <FloatingCodeBlock
        x="2%"
        y="75%"
        lines={[
          '<span style="color:#06b6d4">const</span> <span style="color:#a78bfa">dev</span> = {',
          '  <span style="color:#22d3ee">name</span>: <span style="color:#fbbf24">"Sanket"</span>,',
          '  <span style="color:#22d3ee">role</span>: <span style="color:#fbbf24">"Full Stack"</span>,',
          '};',
        ]}
      />
      <FloatingCodeBlock
        x="78%"
        y="78%"
        lines={[
          '<span style="color:#8b5cf6">async</span> <span style="color:#06b6d4">function</span> <span style="color:#a78bfa">build</span>() {',
          '  <span style="color:#06b6d4">await</span> deploy(<span style="color:#fbbf24">"prod"</span>);',
          '  <span style="color:#06b6d4">return</span> <span style="color:#22d3ee">success</span>;',
          '}',
        ]}
      />

      {/* Pulsing dots scattered around */}
      {[
        { x: "3%", y: "35%", size: 4, color: "#06b6d4", delay: 0 },
        { x: "18%", y: "15%", size: 3, color: "#8b5cf6", delay: 0.5 },
        { x: "92%", y: "25%", size: 5, color: "#22d3ee", delay: 1 },
        { x: "88%", y: "55%", size: 3, color: "#a78bfa", delay: 1.5 },
        { x: "7%", y: "85%", size: 4, color: "#06b6d4", delay: 2 },
        { x: "95%", y: "80%", size: 3, color: "#8b5cf6", delay: 0.8 },
      ].map((dot, i) => (
        <motion.div
          key={`dot-${i}`}
          animate={{
            scale: [1, 1.8, 1],
            opacity: [0.3, 0.7, 0.3],
          }}
          transition={{
            repeat: Infinity,
            duration: 3,
            delay: dot.delay,
            ease: "easeInOut",
          }}
          className="absolute hidden md:block rounded-full pointer-events-none"
          style={{
            left: dot.x,
            top: dot.y,
            width: dot.size,
            height: dot.size,
            backgroundColor: dot.color,
            boxShadow: `0 0 ${dot.size * 3}px ${dot.color}`,
          }}
        />
      ))}
    </>
  );
}
