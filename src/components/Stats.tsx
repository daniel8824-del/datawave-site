"use client";

import { motion, useMotionValue, animate } from "framer-motion";
import { useEffect, useState, useRef } from "react";
import { FloatingOrbs } from "./FloatingOrbs";

function AnimatedCounter({
  target,
  suffix = "",
  prefix = "",
}: {
  target: number;
  suffix?: string;
  prefix?: string;
}) {
  const [display, setDisplay] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const count = useMotionValue(0);

  useEffect(() => {
    if (!hasAnimated) return;
    const controls = animate(count, target, {
      duration: 2,
      ease: [0.25, 0.46, 0.45, 0.94],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [hasAnimated, target, count]);

  return (
    <motion.div
      ref={ref}
      onViewportEnter={() => setHasAnimated(true)}
      viewport={{ once: true }}
    >
      <span className="text-4xl md:text-5xl font-bold tracking-tight">
        <span className="gradient-text-cyan-gold">
          {prefix}
          {display}
          {suffix}
        </span>
      </span>
    </motion.div>
  );
}

const stats = [
  {
    target: 80,
    suffix: "%",
    label: "업무 시간 절감",
    desc: "AI 자동화로 반복 업무 제거",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
        <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    target: 180,
    suffix: "+",
    label: "트렌드 분석 건수",
    desc: "뉴스/SNS 데이터 자동 분석",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
        <path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
  {
    target: 1200,
    suffix: "+",
    label: "AI 교육 시간",
    desc: "생성형 AI 800h + 에이전트 400h",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
        <path d="M12 14l9-5-9-5-9 5 9 5z" /><path d="M12 14l6.16-3.422A12.083 12.083 0 0121 17.5c0 1.38-4.03 2.5-9 2.5S3 18.88 3 17.5a12.083 12.083 0 012.84-6.922L12 14z" />
      </svg>
    ),
  },
  {
    target: 10,
    suffix: "+",
    label: "라이브 프로젝트",
    desc: "실제 운영 중인 서비스",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
        <path d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];


export default function Stats() {
  return (
    <section className="relative z-10 py-[60px] md:py-[80px] overflow-hidden">
      <FloatingOrbs variant="stats" />
      <div className="max-w-[1072px] mx-auto px-6 relative">
        {/* Stats Header */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring" as const, stiffness: 200, damping: 25 }}
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-accent-pink mb-5">
            Proven Results
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-text-primary mb-4">
            검증된 성과
          </h2>
          <div className="gold-divider" />
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="relative rounded-3xl p-8 text-center"
              style={{
                background: "#F0EAE5",
                border: "1px solid rgba(0, 0, 0, 0.04)",
              }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ type: "spring" as const, stiffness: 200, damping: 25, delay: i * 0.1 }}
              whileHover={{ boxShadow: "0 8px 24px rgba(0, 0, 0, 0.08)", y: -4 }}
            >
              <div className="flex justify-center mb-5">
                <div className="w-14 h-14 rounded-full flex items-center justify-center" style={{ background: "#1A1A2E" }}>
                  {stat.icon}
                </div>
              </div>
              <AnimatedCounter target={stat.target} suffix={stat.suffix} />
              <div className="text-base font-semibold text-text-primary mt-3">{stat.label}</div>
              <div className="text-xs text-text-muted mt-1">{stat.desc}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
