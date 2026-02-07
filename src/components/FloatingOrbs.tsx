"use client";

import { motion } from "framer-motion";

// Small orbiting dot that follows a circular path
function OrbitDot({
  radius,
  duration,
  size = 6,
  color = "#D4A843",
  opacity = 0.25,
  delay = 0,
  reverse = false,
}: {
  radius: number;
  duration: number;
  size?: number;
  color?: string;
  opacity?: number;
  delay?: number;
  reverse?: boolean;
}) {
  const dir = reverse ? -1 : 1;
  return (
    <motion.div
      className="absolute rounded-full"
      style={{
        width: size,
        height: size,
        background: color,
        opacity,
        top: "50%",
        left: "50%",
        marginTop: -size / 2,
        marginLeft: -size / 2,
      }}
      animate={{
        x: [
          radius * Math.cos(0),
          radius * Math.cos(dir * Math.PI / 2),
          radius * Math.cos(dir * Math.PI),
          radius * Math.cos(dir * (3 * Math.PI) / 2),
          radius * Math.cos(dir * 2 * Math.PI),
        ],
        y: [
          radius * Math.sin(0),
          radius * Math.sin(dir * Math.PI / 2),
          radius * Math.sin(dir * Math.PI),
          radius * Math.sin(dir * (3 * Math.PI) / 2),
          radius * Math.sin(dir * 2 * Math.PI),
        ],
      }}
      transition={{
        duration,
        repeat: Infinity,
        ease: "linear",
        delay,
      }}
    />
  );
}

// Floating particle that drifts up/down
function FloatParticle({
  x,
  y,
  size = 4,
  color = "#45CAFF",
  opacity = 0.2,
  duration = 8,
}: {
  x: string;
  y: string;
  size?: number;
  color?: string;
  opacity?: number;
  duration?: number;
}) {
  return (
    <motion.div
      className="absolute rounded-full"
      style={{
        width: size,
        height: size,
        background: color,
        left: x,
        top: y,
      }}
      animate={{
        y: [0, -20, 5, -15, 0],
        opacity: [opacity, opacity * 1.8, opacity * 0.6, opacity * 1.4, opacity],
        scale: [1, 1.2, 0.9, 1.1, 1],
      }}
      transition={{
        duration,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
}

// Decorative floating orbs / gradient blobs — background layer
export function FloatingOrbs({ variant = "hero" }: { variant?: "hero" | "section" | "cta" | "services" | "stats" | "projects" }) {
  if (variant === "hero") {
    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        {/* Large warm blob top-right */}
        <motion.div
          className="absolute -top-20 -right-40 w-[600px] h-[600px] rounded-full opacity-[0.12]"
          style={{
            background: "radial-gradient(circle, #45CAFF 0%, transparent 70%)",
          }}
          animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* Warm gold blob left */}
        <motion.div
          className="absolute top-1/3 -left-32 w-[500px] h-[500px] rounded-full opacity-[0.09]"
          style={{
            background: "radial-gradient(circle, #FFB800 0%, transparent 70%)",
          }}
          animate={{ x: [0, -20, 0], y: [0, 30, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* Small pink accent */}
        <motion.div
          className="absolute bottom-20 right-1/4 w-[300px] h-[300px] rounded-full opacity-[0.07]"
          style={{
            background: "radial-gradient(circle, #FF1B6B 0%, transparent 70%)",
          }}
          animate={{ x: [0, 15, 0], y: [0, 15, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Orbit rings */}
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full"
          style={{ border: "1px solid rgba(212, 168, 67, 0.12)" }}
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full"
          style={{ border: "1px solid rgba(69, 202, 255, 0.1)" }}
          animate={{ rotate: -360 }}
          transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
        />

        {/* Orbiting dots on the rings */}
        <div className="absolute top-1/2 left-1/2" style={{ width: 0, height: 0 }}>
          <OrbitDot radius={400} duration={60} size={8} color="#D4A843" opacity={0.2} />
          <OrbitDot radius={400} duration={60} size={5} color="#45CAFF" opacity={0.15} delay={15} />
          <OrbitDot radius={300} duration={45} size={6} color="#FF1B6B" opacity={0.12} reverse />
          <OrbitDot radius={300} duration={45} size={4} color="#FFB800" opacity={0.18} delay={20} reverse />
        </div>

        {/* Floating particles */}
        <FloatParticle x="15%" y="25%" size={5} color="#D4A843" opacity={0.12} duration={7} />
        <FloatParticle x="80%" y="40%" size={4} color="#45CAFF" opacity={0.1} duration={9} />
        <FloatParticle x="60%" y="70%" size={3} color="#FF1B6B" opacity={0.08} duration={6} />
        <FloatParticle x="30%" y="60%" size={4} color="#FFB800" opacity={0.1} duration={8} />
      </div>
    );
  }

  if (variant === "services") {
    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        {/* Soft cyan glow top-left */}
        <motion.div
          className="absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full opacity-[0.09]"
          style={{ background: "radial-gradient(circle, #45CAFF 0%, transparent 70%)" }}
          animate={{ scale: [1, 1.08, 1], x: [0, 15, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Dashed orbit ring */}
        <motion.div
          className="absolute top-1/2 right-0 -translate-y-1/2 w-[500px] h-[500px] rounded-full"
          style={{ border: "1px dashed rgba(212, 168, 67, 0.14)", marginRight: -250 }}
          animate={{ rotate: 360 }}
          transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
        />

        {/* Orbiting dots */}
        <div className="absolute top-1/2 right-0" style={{ width: 0, height: 0 }}>
          <OrbitDot radius={250} duration={50} size={6} color="#D4A843" opacity={0.15} />
          <OrbitDot radius={250} duration={50} size={4} color="#45CAFF" opacity={0.12} delay={25} />
        </div>

        {/* Floating particles */}
        <FloatParticle x="70%" y="20%" size={4} color="#FFB800" opacity={0.1} duration={10} />
        <FloatParticle x="20%" y="75%" size={3} color="#FF1B6B" opacity={0.08} duration={7} />
        <FloatParticle x="85%" y="60%" size={5} color="#D4A843" opacity={0.1} duration={9} />
      </div>
    );
  }

  if (variant === "stats") {
    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        {/* Double orbit rings — centered */}
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full"
          style={{ border: "1px solid rgba(69, 202, 255, 0.12)" }}
          animate={{ rotate: 360 }}
          transition={{ duration: 55, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] rounded-full"
          style={{ border: "1px dashed rgba(255, 184, 0, 0.1)" }}
          animate={{ rotate: -360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        />

        {/* Orbiting dots on rings */}
        <div className="absolute top-1/2 left-1/2" style={{ width: 0, height: 0 }}>
          <OrbitDot radius={350} duration={55} size={7} color="#45CAFF" opacity={0.18} />
          <OrbitDot radius={350} duration={55} size={4} color="#D4A843" opacity={0.12} delay={18} />
          <OrbitDot radius={225} duration={40} size={5} color="#FFB800" opacity={0.15} reverse />
          <OrbitDot radius={225} duration={40} size={3} color="#FF1B6B" opacity={0.1} delay={10} reverse />
        </div>

        {/* Glowing blobs */}
        <motion.div
          className="absolute top-10 right-20 w-[300px] h-[300px] rounded-full opacity-[0.07]"
          style={{ background: "radial-gradient(circle, #FFB800 0%, transparent 70%)" }}
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Floating particles */}
        <FloatParticle x="10%" y="30%" size={4} color="#45CAFF" opacity={0.1} duration={8} />
        <FloatParticle x="90%" y="50%" size={5} color="#D4A843" opacity={0.12} duration={11} />
        <FloatParticle x="50%" y="80%" size={3} color="#FF1B6B" opacity={0.08} duration={7} />
        <FloatParticle x="25%" y="60%" size={4} color="#FFB800" opacity={0.1} duration={9} />
      </div>
    );
  }

  if (variant === "projects") {
    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        {/* Left orbit cluster */}
        <motion.div
          className="absolute top-1/3 -left-40 w-[400px] h-[400px] rounded-full"
          style={{ border: "1px solid rgba(212, 168, 67, 0.1)" }}
          animate={{ rotate: -360 }}
          transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
        />

        {/* Right glow */}
        <motion.div
          className="absolute bottom-20 -right-20 w-[400px] h-[400px] rounded-full opacity-[0.07]"
          style={{ background: "radial-gradient(circle, #45CAFF 0%, transparent 70%)" }}
          animate={{ x: [0, -20, 0], scale: [1, 1.05, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Orbiting dots */}
        <div className="absolute top-1/3 -left-40" style={{ width: 200, height: 200 }}>
          <OrbitDot radius={200} duration={50} size={5} color="#D4A843" opacity={0.15} />
          <OrbitDot radius={200} duration={50} size={3} color="#45CAFF" opacity={0.1} delay={25} />
        </div>

        {/* Particles */}
        <FloatParticle x="75%" y="15%" size={4} color="#FFB800" opacity={0.1} duration={8} />
        <FloatParticle x="15%" y="70%" size={3} color="#FF1B6B" opacity={0.08} duration={10} />
      </div>
    );
  }

  if (variant === "cta") {
    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full opacity-[0.1]"
          style={{
            background: "radial-gradient(circle, #D4A843 0%, transparent 70%)",
          }}
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* Double orbit rings */}
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full"
          style={{ border: "1px dashed rgba(69, 202, 255, 0.14)" }}
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] h-[280px] rounded-full"
          style={{ border: "1px solid rgba(212, 168, 67, 0.12)" }}
          animate={{ rotate: -360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        />

        {/* Orbiting dots */}
        <div className="absolute top-1/2 left-1/2" style={{ width: 0, height: 0 }}>
          <OrbitDot radius={200} duration={30} size={6} color="#45CAFF" opacity={0.2} />
          <OrbitDot radius={200} duration={30} size={4} color="#D4A843" opacity={0.15} delay={15} />
          <OrbitDot radius={140} duration={25} size={5} color="#FFB800" opacity={0.18} reverse />
        </div>
      </div>
    );
  }

  // section variant — subtle single orb + floating particles
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <motion.div
        className="absolute -top-20 right-0 w-[400px] h-[400px] rounded-full opacity-[0.07]"
        style={{
          background: "radial-gradient(circle, #45CAFF 0%, transparent 70%)",
        }}
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* Small orbit ring */}
      <motion.div
        className="absolute bottom-20 left-10 w-[250px] h-[250px] rounded-full"
        style={{ border: "1px solid rgba(212, 168, 67, 0.1)" }}
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      />
      <div className="absolute bottom-20 left-10" style={{ width: 125, height: 125 }}>
        <OrbitDot radius={125} duration={40} size={4} color="#D4A843" opacity={0.12} />
      </div>
      <FloatParticle x="80%" y="30%" size={3} color="#45CAFF" opacity={0.08} duration={9} />
      <FloatParticle x="20%" y="65%" size={3} color="#FFB800" opacity={0.08} duration={7} />
    </div>
  );
}
