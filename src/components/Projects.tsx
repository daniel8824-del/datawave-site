"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FloatingOrbs } from "./FloatingOrbs";

const projects = [
  {
    title: "ERP 재고관리 시스템",
    description: "주문/재고/생산/발주 자동화 시스템",
    image: "/k1solution.png",
    url: "https://inventory-assistant.up.railway.app/",
    accent: "#45CAFF",
  },
  {
    title: "화장품 R&D 지식 그래프",
    description: "화장품 R&D를 위한 지식 그래프",
    image: "/beauty_graph.png",
    url: "https://beauty-science-chat.vercel.app/",
    accent: "#FF1B6B",
  },
  {
    title: "화장품 R&D 연구 플랫폼",
    description: "화장품 R&D를 위한 RAG 시스템",
    image: "/beauty_system.png",
    url: "https://knowledge-base-assistant.up.railway.app/",
    accent: "#FFB800",
  },
  {
    title: "에이전트 클래스 사이트",
    description: "n8n을 활용한 에이전트 강의 시스템",
    image: "/agent_class.png",
    url: "https://agent-class-site.vercel.app/",
    accent: "#45CAFF",
  },
  {
    title: "GrowFit 커리큘럼 사이트",
    description: "GrowFit 맞춤형 AI 교육 플랫폼",
    image: "/growfit.png",
    url: "https://growfit-curriculum.vercel.app/",
    accent: "#FF1B6B",
  },
  {
    title: "스마트 비서 솔루션",
    description: "업무 자동화 스마트 비서 에이전트",
    image: "/smart.png",
    url: "https://daniel8824.app.n8n.cloud/webhook/assistant",
    accent: "#FFB800",
  },
  {
    title: "금융 분석 에이전트",
    description: "실시간 주식 차트 분석 에이전트",
    image: "/financial.png",
    url: "https://daniel8824.app.n8n.cloud/webhook/financial-report",
    accent: "#45CAFF",
  },
  {
    title: "서울 생활 정보 에이전트",
    description: "서울시 공공데이터 연동 에이전트",
    image: "/seoul.png",
    url: "https://daniel8824.app.n8n.cloud/webhook/seoul-udt",
    accent: "#FF1B6B",
  },
  {
    title: "산업 안전 데이터 분석 솔루션",
    description: "중대재해 사고현황 연동 에이전트",
    image: "/accident.png",
    url: "https://daniel8824.app.n8n.cloud/webhook/accident",
    accent: "#FFB800",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06, delayChildren: 0.2 },
  },
} as const;

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 200, damping: 25 },
  },
};

export default function Projects() {
  return (
    <section id="projects" className="relative z-10 py-[60px] md:py-[80px] overflow-hidden section-alt">
      <FloatingOrbs variant="projects" />
      <div className="max-w-[1072px] mx-auto px-6 relative">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring" as const, stiffness: 200, damping: 25 }}
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-accent-pink mb-5">
            Portfolio
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-text-primary mb-4">
            라이브 프로젝트
          </h2>
          <div className="gold-divider" />
          <p className="text-text-body text-base mt-4 max-w-lg mx-auto">
            Battle-tested AI automation solutions in production
          </p>
        </motion.div>

        {/* 3x3 Grid — Dreelio: gap 24px, card radius 24px */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
        >
          {projects.map((project) => (
            <motion.a
              key={project.title}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              variants={cardVariants}
              whileHover={{
                y: -6,
                boxShadow: "0 12px 32px rgba(0, 0, 0, 0.1)",
              }}
              className="relative rounded-3xl overflow-hidden group"
              style={{
                background: "#FFFFFF",
                border: "1px solid rgba(0, 0, 0, 0.06)",
                boxShadow: "0 2px 16px rgba(0, 0, 0, 0.04)",
              }}
            >
              {/* Image */}
              <div className="h-48 relative overflow-hidden">
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                ) : (
                  <div
                    className="absolute inset-0"
                    style={{
                      background: `linear-gradient(135deg, ${project.accent}20, #F0EAE5)`,
                    }}
                  />
                )}
                {/* Live indicator — unified palette */}
                <div className="absolute top-3 right-3 flex items-center gap-1.5">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#45CAFF] opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#45CAFF]" />
                  </span>
                  <span className="text-[10px] text-text-primary font-bold uppercase tracking-wider bg-white/80 px-1.5 py-0.5 rounded-full">Live</span>
                </div>
              </div>

              {/* Content — Dreelio: padding 32px */}
              <div className="p-6">
                <h3 className="text-base font-semibold text-text-primary mb-1 group-hover:text-accent-cyan transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-text-body leading-relaxed">
                  {project.description}
                </p>
              </div>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
