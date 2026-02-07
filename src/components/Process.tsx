"use client";

import { motion } from "framer-motion";
import { FloatingOrbs } from "./FloatingOrbs";

const steps = [
  {
    number: "01",
    title: "상담",
    description: "비즈니스 현황과 자동화 니즈를 파악합니다. 현재 워크플로우를 분석하고 개선 포인트를 도출합니다.",
    accent: "#45CAFF",
  },
  {
    number: "02",
    title: "분석",
    description: "데이터 흐름과 시스템 구조를 면밀히 분석합니다. 기술 스택 선정과 아키텍처를 설계합니다.",
    accent: "#FFB800",
  },
  {
    number: "03",
    title: "설계",
    description: "자동화 워크플로우와 AI 파이프라인을 설계합니다. 프로토타입으로 빠르게 검증합니다.",
    accent: "#FF1B6B",
  },
  {
    number: "04",
    title: "구축",
    description: "n8n, LangChain, Supabase 등 검증된 기술로 구현합니다. 단계별 테스트와 품질 검증을 진행합니다.",
    accent: "#D4A843",
  },
  {
    number: "05",
    title: "유지보수",
    description: "지속적인 모니터링과 성능 최적화를 제공합니다. 비즈니스 성장에 맞춰 시스템을 확장합니다.",
    accent: "#45CAFF",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
} as const;

const stepVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { type: "spring" as const, stiffness: 200, damping: 25 },
  },
};

export default function Process() {
  return (
    <section className="relative z-10 py-[60px] md:py-[80px] overflow-hidden">
      <FloatingOrbs variant="section" />
      <div className="max-w-[1072px] mx-auto px-6 relative">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring" as const, stiffness: 200, damping: 25 }}
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-accent-pink mb-5">
            Our Process
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-text-primary mb-4">
            작업 프로세스
          </h2>
          <div className="gold-divider" />
          <p className="text-text-body text-base mt-4 max-w-lg mx-auto">
            A systematic 5-step process for optimal solutions
          </p>
        </motion.div>

        <motion.div
          className="relative"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {/* Connection line */}
          <div
            className="hidden md:block absolute left-[43px] top-8 bottom-8 w-px"
            style={{
              background: "linear-gradient(to bottom, rgba(69, 202, 255, 0.3), rgba(212, 168, 67, 0.3), rgba(69, 202, 255, 0.3))",
            }}
          />

          <div className="space-y-4">
            {steps.map((step) => (
              <motion.div
                key={step.number}
                variants={stepVariants}
                whileHover={{
                  x: 8,
                  boxShadow: "0 8px 24px rgba(0, 0, 0, 0.08)",
                }}
                className="flex items-start gap-6 rounded-3xl p-8 md:pl-8"
                style={{
                  background: "#FFFFFF",
                  border: "1px solid rgba(0, 0, 0, 0.04)",
                }}
              >
                {/* Step number circle — Dreelio: 56px dark circle */}
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center shrink-0 relative z-10"
                  style={{ background: "#1A1A2E" }}
                >
                  <span className="text-lg font-bold text-white">
                    {step.number}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-text-primary mb-2">{step.title}</h3>
                  <p className="text-sm text-text-body leading-relaxed" style={{ textAlign: "justify" }}>{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
