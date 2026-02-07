"use client";

import { motion } from "framer-motion";
import { FloatingOrbs } from "./FloatingOrbs";

// Dreelio BenefitsCard: bg #FFFFFF on alt section, radius 24px, padding 32px, icon 56px dark circle, gap 68px
const benefits = [
  {
    stat: "80%",
    title: "업무 시간 절감",
    description: "AI 자동화로 반복 업무를 제거하고, 핵심 업무에 집중할 수 있습니다. ERP부터 고객 관리까지 전 프로세스를 자동화합니다.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
  },
  {
    stat: "실시간",
    title: "데이터 동기화",
    description: "API 통합으로 여러 시스템 간 데이터를 즉시 연동하고 동기화합니다. n8n + Supabase로 실시간 파이프라인을 구축합니다.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
        <path d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      </svg>
    ),
  },
  {
    stat: "노코드",
    title: "워크플로우 구축",
    description: "코딩 없이 n8n, Cursor AI로 복잡한 워크플로우를 자동화합니다. 비개발자도 AI 에이전트를 직접 설계할 수 있습니다.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
        <path d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  },
} as const;

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 200, damping: 25 },
  },
};

export default function Benefits() {
  return (
    <section className="relative z-10 py-[60px] md:py-[80px] overflow-hidden section-alt">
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
            Why Datawave
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-text-primary mb-4">
            핵심 경쟁력
          </h2>
          <div className="gold-divider" />
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {benefits.map((benefit) => (
            <motion.div
              key={benefit.title}
              variants={cardVariants}
              whileHover={{
                y: -6,
                boxShadow: "0 12px 32px rgba(0, 0, 0, 0.1)",
              }}
              className="relative rounded-3xl p-8"
              style={{
                background: "#FFFFFF",
                border: "1px solid rgba(0, 0, 0, 0.04)",
                boxShadow: "0 2px 16px rgba(0, 0, 0, 0.04)",
              }}
            >
              {/* Icon + Stat — Dreelio: 56px dark circle + 68px gap below */}
              <div className="flex items-center gap-4 mb-5">
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center shrink-0"
                  style={{ background: "#1A1A2E" }}
                >
                  {benefit.icon}
                </div>
                <div className="text-3xl font-bold gradient-text-cyan-gold">
                  {benefit.stat}
                </div>
              </div>

              {/* Dreelio: 68px gap before content area */}
              <div className="pt-8 border-t border-black/5">
                <h3 className="text-xl font-semibold text-text-primary mb-2">
                  {benefit.title}
                </h3>
                <p className="text-sm text-text-body leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
