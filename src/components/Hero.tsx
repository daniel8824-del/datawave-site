"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { FloatingOrbs } from "./FloatingOrbs";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.2 },
  },
} as const;

const itemVariants = {
  hidden: { opacity: 0, y: 30, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { type: "spring" as const, stiffness: 200, damping: 20 },
  },
};

const stats = [
  { value: "80%", label: "Time Saved" },
  { value: "10+", label: "Tech Stack" },
  { value: "180+", label: "Data Analysis" },
];

// Dreelio Hero: min-h 80vh, gap 80px, text maxW 792px, parallax video
export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const videoY = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={heroRef} className="relative min-h-[80vh] flex flex-col items-center justify-center overflow-hidden pt-28 pb-0">
      {/* Background decorations */}
      <FloatingOrbs variant="hero" />

      {/* Text Content — Dreelio: maxW 792px + parallax */}
      <motion.div
        className="relative z-10 text-center px-6 max-w-[792px] mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        style={{ y: textY, opacity }}
      >
        {/* Badge */}
        <motion.div variants={itemVariants} className="flex justify-center mb-8">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase"
            style={{
              background: "rgba(69, 202, 255, 0.08)",
              border: "1px solid rgba(69, 202, 255, 0.2)",
              color: "#45CAFF",
            }}
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#45CAFF] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#45CAFF]" />
            </span>
            AI Automation Studio
          </div>
        </motion.div>

        {/* Logo */}
        <motion.div variants={itemVariants} className="flex justify-center mb-6">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#45CAFF] to-[#FFB800] flex items-center justify-center text-[#0a0a0a] font-black text-2xl">
            DW
          </div>
        </motion.div>

        {/* Heading */}
        <motion.h1
          variants={itemVariants}
          className="text-5xl md:text-7xl lg:text-[76px] font-black tracking-tighter mb-6"
        >
          <span className="gradient-text">Datawave</span>
        </motion.h1>

        {/* Subtitle — mixed EN/KR */}
        <motion.p
          variants={itemVariants}
          className="text-lg md:text-xl text-[#374151] font-medium mb-4 leading-relaxed"
        >
          AI 자동화로 완성하는 비즈니스 솔루션
        </motion.p>
        <motion.p
          variants={itemVariants}
          className="text-base text-[#9CA3AF] mb-8"
        >
          ERP 자동화부터 지식 그래프까지 — 실전 워크플로우
        </motion.p>

        {/* Stats Row */}
        <motion.div
          variants={itemVariants}
          className="flex items-center justify-center gap-8 md:gap-14 mb-10"
        >
          {stats.map((stat, i) => (
            <div key={stat.label} className="flex flex-col items-center">
              <span className="text-2xl md:text-3xl font-bold gradient-text-cyan-gold">
                {stat.value}
              </span>
              <span className="text-xs text-[#9CA3AF] mt-1 font-medium">{stat.label}</span>
            </div>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.a
            href="#services"
            className="cta-primary"
            whileHover={{ scale: 1.05, boxShadow: "0 4px 20px rgba(69, 202, 255, 0.25)" }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            서비스 살펴보기
          </motion.a>
          <motion.a
            href="#projects"
            className="flex items-center gap-2 text-[#6B7280] hover:text-[#1A1A2E] font-semibold transition-colors text-sm"
            whileHover={{ x: 4 }}
          >
            포트폴리오 보기
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Gap — Dreelio: 80px */}
      <div className="h-20" />

      {/* Video — Parallax effect */}
      <motion.div
        className="relative z-10 w-full max-w-[1072px] mx-auto px-6 pb-0"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, type: "spring" as const, stiffness: 150, damping: 25 }}
        style={{ y: videoY }}
      >
        <div
          className="rounded-[20px] overflow-hidden"
          style={{
            border: "1px solid rgba(0, 0, 0, 0.06)",
            boxShadow: "0 8px 40px rgba(0, 0, 0, 0.08)",
          }}
        >
          <video
            className="w-full aspect-video object-cover"
            autoPlay
            muted
            loop
            playsInline
          >
            <source
              src="https://publish-01.obsidian.md/access/384f5b99b4a72111068888340c2a7430/90_Settings/92_Attachments/KakaoTalk_20251113_140627188.mp4"
              type="video/mp4"
            />
          </video>
        </div>
      </motion.div>
    </section>
  );
}
