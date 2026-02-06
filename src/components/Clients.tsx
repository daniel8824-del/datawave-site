"use client";

import { motion } from "framer-motion";

// NEW section: Clients/Trust — showcasing partners and client industries
const clients = [
  { name: "K-One Solutions", industry: "제조/유통", description: "LED 공급망 ERP 자동화" },
  { name: "Beauty Science", industry: "헬스케어/뷰티", description: "화장품 R&D AI 인텔리전스" },
  { name: "GrowFit", industry: "교육/에듀테크", description: "AI 커리큘럼 플랫폼 구축" },
  { name: "진로교육연구원", industry: "교육/연구", description: "심리검사 데이터 분석 자동화" },
  { name: "개인 컨설팅 고객", industry: "다양한 산업군", description: "맞춤형 AI 자동화 솔루션" },
  { name: "이화여대 스타트업", industry: "인큐베이팅", description: "입주 기업 AI 기술 지원" },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
} as const;

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 200, damping: 25 },
  },
};

export default function Clients() {
  return (
    <section className="relative z-10 py-24 md:py-32 overflow-hidden section-alt">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#D4A843]/10 to-transparent" />

      <div className="max-w-[1072px] mx-auto px-6 relative">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring" as const, stiffness: 200, damping: 25 }}
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-[#D4A843] mb-4">
            Trusted Partners
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            신뢰하는 파트너들
          </h2>
          <div className="gold-divider" />
          <p className="text-[#888] text-base mt-4 max-w-lg mx-auto">
            다양한 산업군의 기업들이 데이터웨이브와 함께합니다
          </p>
        </motion.div>

        {/* Client Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {clients.map((client) => (
            <motion.div
              key={client.name}
              variants={itemVariants}
              whileHover={{
                y: -6,
                borderColor: "rgba(212, 168, 67, 0.3)",
                boxShadow: "0 12px 40px rgba(212, 168, 67, 0.1)",
              }}
              className="relative rounded-2xl p-6 overflow-hidden"
              style={{
                background: "rgba(30, 58, 95, 0.25)",
                backdropFilter: "blur(20px)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3)",
              }}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{
                    background: "rgba(212, 168, 67, 0.1)",
                    border: "1px solid rgba(212, 168, 67, 0.2)",
                  }}
                >
                  <span className="text-[#D4A843] font-bold text-sm">{client.name.charAt(0)}</span>
                </div>
                <div>
                  <h3 className="text-base font-semibold text-white">{client.name}</h3>
                  <span className="text-xs text-[#D4A843]">{client.industry}</span>
                </div>
              </div>
              <p className="text-sm text-[#B0B0B0]">{client.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
