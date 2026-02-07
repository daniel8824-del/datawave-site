"use client";

import { motion } from "framer-motion";
import { FloatingOrbs } from "./FloatingOrbs";

const services = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
        <path d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
      </svg>
    ),
    title: "ERP 자동화",
    description:
      "n8n, Python, Supabase 기반으로 주문·재고·배송 프로세스를 실시간 동기화하여 수작업 대비 80% 이상 시간을 절감하고 데이터 기반 의사결정까지 자동화합니다.",
    tech: ["n8n", "Supabase", "Python"],
    accent: "#45CAFF",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
        <circle cx="12" cy="12" r="3" /><path d="M12 1v2m0 18v2M4.22 4.22l1.42 1.42m12.72 12.72l1.42 1.42M1 12h2m18 0h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
      </svg>
    ),
    title: "관계형 지식베이스",
    description:
      "RAG와 Knowledge Graph를 결합한 AI 지식 시스템으로 문서·데이터·메타데이터를 유기적으로 연결하여 Obsidian처럼 지능형 검색 엔진을 구축합니다.",
    tech: ["LangChain", "RAG", "Neo4j"],
    accent: "#FFB800",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
        <path d="M3 3v18h18" /><path d="M18 9l-5 5-2-2-4 4" />
      </svg>
    ),
    title: "데이터 분석 자동화",
    description:
      "Python과 Plotly, Dash를 활용한 데이터 수집·가공·시각화 파이프라인으로 아마존 트렌드 리서치부터 HR 분석까지 인터랙티브 대시보드를 자동 생성합니다.",
    tech: ["Plotly", "Dash", "NLP"],
    accent: "#FF1B6B",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
        <path d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: "에이전트 설계",
    description:
      "LangChain과 MCP 기반 AI 에이전트가 LangGraph로 멀티스텝 워크플로우를 오케스트레이션하고 n8n을 통해 기업 시스템과 원활하게 통합됩니다.",
    tech: ["LangGraph", "MCP", "n8n"],
    accent: "#45CAFF",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
} as const;

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring" as const, stiffness: 200, damping: 25 },
  },
};

export default function Services() {
  return (
    <section id="services" className="relative z-10 py-[60px] md:py-[80px] overflow-hidden">
      <FloatingOrbs variant="services" />
      <div className="max-w-[1072px] mx-auto px-6 relative">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ type: "spring" as const, stiffness: 200, damping: 25 }}
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-accent-pink mb-5">
            Core Services
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-text-primary mb-4">
            핵심 서비스
          </h2>
          <div className="gold-divider" />
          <p className="text-text-body text-base mt-4 max-w-lg mx-auto">
            Maximize efficiency with No-Code & AI technology
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={cardVariants}
              whileHover={{
                y: -6,
                boxShadow: "0 12px 32px rgba(0, 0, 0, 0.1)",
              }}
              className="relative rounded-3xl p-8 flex flex-col"
              style={{
                background: "#F0EAE5",
                border: "1px solid rgba(0, 0, 0, 0.04)",
                boxShadow: "0 2px 16px rgba(0, 0, 0, 0.04)",
              }}
            >
              {/* Icon */}
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center mb-5"
                style={{ background: "#1A1A2E" }}
              >
                {service.icon}
              </div>

              <h3 className="text-lg font-semibold text-text-primary mb-3">
                {service.title}
              </h3>
              <p className="text-sm text-text-body leading-relaxed mb-6 flex-1" style={{ textAlign: "justify" }}>
                {service.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {service.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs px-3 py-1.5 rounded-full font-medium"
                    style={{
                      background: service.accent,
                      color: "#FFFFFF",
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
