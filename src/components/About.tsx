"use client";

import { motion } from "framer-motion";

const credentials = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
        <path d="M12 14l9-5-9-5-9 5 9 5z" /><path d="M12 14l6.16-3.422A12.083 12.083 0 0121 17.5c0 1.38-4.03 2.5-9 2.5S3 18.88 3 17.5a12.083 12.083 0 012.84-6.922L12 14z" /><path d="M12 14v7.5" />
      </svg>
    ),
    label: "숭실대학교 교육학 석사",
    sub: "커리어/학습코칭 전공",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
        <path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    label: "이화여대 스타트업 센터",
    sub: "입주 기업 · 오픈스페이스 1층",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
        <path d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    label: "AI 전문가 교육 1,200시간+",
    sub: "생성형 AI 800h + 에이전트 400h",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
        <path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    label: "진로교육연구원 원장",
    sub: "심리검사 개발 & 코칭 프로그램 설계",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
        <path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    label: "B2B 개발 프로젝트",
    sub: "ERP 자동화 · 지식 그래프 · AI 에이전트",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
        <path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    label: "B2C 솔루션 구축",
    sub: "스마트 비서 · 데이터 분석 · 교육 플랫폼",
  },
];

export default function About() {
  return (
    <section id="about" className="relative z-10 py-[60px] md:py-[80px] overflow-hidden">
      <div className="max-w-[1072px] mx-auto px-6 relative">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring" as const, stiffness: 200, damping: 25 }}
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-accent-pink mb-5">
            About
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-text-primary mb-4">
            기술과 교육의 만남
          </h2>
          <div className="gold-divider" />
          <p className="text-text-body text-base mt-4 max-w-xl mx-auto leading-relaxed">
            Where AI engineering meets instructional design
          </p>
        </motion.div>

        {/* Credentials Grid — Dreelio: beige cards, dark icon circles, p-8 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {credentials.map((cred, i) => (
            <motion.div
              key={cred.label}
              className="rounded-3xl p-8 text-center"
              style={{
                background: "#F0EAE5",
                border: "1px solid rgba(0, 0, 0, 0.04)",
              }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, type: "spring" as const, stiffness: 200, damping: 25 }}
              whileHover={{
                boxShadow: "0 8px 24px rgba(0, 0, 0, 0.08)",
                y: -4,
              }}
            >
              <div className="flex justify-center mb-4">
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center"
                  style={{ background: "#1A1A2E" }}
                >
                  {cred.icon}
                </div>
              </div>
              <div className="text-sm font-semibold text-text-primary mb-1">{cred.label}</div>
              <div className="text-xs text-text-muted">{cred.sub}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
