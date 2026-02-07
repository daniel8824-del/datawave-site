"use client";

import { motion } from "framer-motion";
import { FloatingOrbs } from "./FloatingOrbs";

const testimonials = [
  {
    quote:
      "ERP 자동화 도입 후 반복 업무가 80% 이상 줄었습니다. 덕분에 핵심 업무에 집중할 수 있게 되었어요.",
    name: "김서연",
    role: "Operations Manager",
    company: "뷰티 스타트업",
    accent: "#45CAFF",
    // Professional woman with short hair
    avatar: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="22" fill="#E8F4FD" />
        {/* Hair */}
        <path d="M12 22c0-7.5 5-13 12-13s12 5.5 12 13c0 2-0.5 3-1 4h-22c-0.5-1-1-2-1-4z" fill="#2C1810" />
        {/* Face */}
        <ellipse cx="24" cy="27" rx="10" ry="11" fill="#F5D5B8" />
        {/* Eyes */}
        <ellipse cx="20" cy="25" rx="1.5" ry="2" fill="#1A1A2E" />
        <ellipse cx="28" cy="25" rx="1.5" ry="2" fill="#1A1A2E" />
        <circle cx="20.8" cy="24.5" r="0.6" fill="white" />
        <circle cx="28.8" cy="24.5" r="0.6" fill="white" />
        {/* Eyebrows */}
        <path d="M17.5 22c1-1.5 2.5-2 4-1.5" stroke="#2C1810" strokeWidth="1" strokeLinecap="round" fill="none" />
        <path d="M26.5 20.5c1.5-0.5 3 0 4 1.5" stroke="#2C1810" strokeWidth="1" strokeLinecap="round" fill="none" />
        {/* Smile */}
        <path d="M21 30c1.5 2 4.5 2 6 0" stroke="#E8836B" strokeWidth="1.2" strokeLinecap="round" fill="none" />
        {/* Blush */}
        <ellipse cx="17" cy="28" rx="2" ry="1.2" fill="#FFB3B3" opacity="0.3" />
        <ellipse cx="31" cy="28" rx="2" ry="1.2" fill="#FFB3B3" opacity="0.3" />
        {/* Collar / Blazer */}
        <path d="M14 38c0-4 4-6 10-6s10 2 10 6" fill="#45CAFF" />
        <path d="M20 32l4 3 4-3" fill="white" />
      </svg>
    ),
  },
  {
    quote:
      "AI 지식 그래프 시스템 덕분에 R&D 데이터 검색 시간이 5분에서 30초로 단축됐습니다. 놀라운 효율이에요.",
    name: "이준호",
    role: "R&D Lead",
    company: "코스메틱 기업",
    accent: "#FFB800",
    // Professional man with glasses
    avatar: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="22" fill="#FFF8E7" />
        {/* Hair */}
        <path d="M13 20c1-6 5-10 11-10s10 4 11 10c0 1-0.5 2-1 2.5h-20c-0.5-0.5-1-1.5-1-2.5z" fill="#1A1A2E" />
        {/* Face */}
        <ellipse cx="24" cy="27" rx="10" ry="11" fill="#F5D5B8" />
        {/* Glasses */}
        <circle cx="20" cy="25" r="4" stroke="#1A1A2E" strokeWidth="1.2" fill="none" />
        <circle cx="28" cy="25" r="4" stroke="#1A1A2E" strokeWidth="1.2" fill="none" />
        <path d="M24 25h0" stroke="#1A1A2E" strokeWidth="1.2" />
        <path d="M16 24l-2-1" stroke="#1A1A2E" strokeWidth="1" strokeLinecap="round" />
        <path d="M32 24l2-1" stroke="#1A1A2E" strokeWidth="1" strokeLinecap="round" />
        {/* Eyes behind glasses */}
        <ellipse cx="20" cy="25" rx="1.2" ry="1.5" fill="#1A1A2E" />
        <ellipse cx="28" cy="25" rx="1.2" ry="1.5" fill="#1A1A2E" />
        <circle cx="20.5" cy="24.5" r="0.5" fill="white" />
        <circle cx="28.5" cy="24.5" r="0.5" fill="white" />
        {/* Smile */}
        <path d="M22 30c1 1 3 1 4 0" stroke="#C4836B" strokeWidth="1.2" strokeLinecap="round" fill="none" />
        {/* Suit */}
        <path d="M14 38c0-4 4-6 10-6s10 2 10 6" fill="#1A1A2E" />
        <path d="M21 32l3 3 3-3" fill="white" />
        <circle cx="24" cy="36" r="1" fill="#FFB800" />
      </svg>
    ),
  },
  {
    quote:
      "교육공학적 접근으로 우리 팀에 딱 맞는 워크플로우를 설계해주셔서 도입이 매우 수월했습니다.",
    name: "박민지",
    role: "CEO",
    company: "에듀테크 스타트업",
    accent: "#FF1B6B",
    // Professional woman with long hair
    avatar: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="22" fill="#FFF0F3" />
        {/* Long hair */}
        <path d="M12 22c0-7 5-13 12-13s12 6 12 13v10c0 1-1 2-2 2h-2c0-3-1-5-2-6v-2c0-4-3-7-6-7s-6 3-6 7v2c-1 1-2 3-2 6h-2c-1 0-2-1-2-2v-10z" fill="#4A2C1A" />
        {/* Face */}
        <ellipse cx="24" cy="27" rx="10" ry="11" fill="#F5D5B8" />
        {/* Eyes */}
        <ellipse cx="20" cy="25" rx="1.5" ry="2" fill="#1A1A2E" />
        <ellipse cx="28" cy="25" rx="1.5" ry="2" fill="#1A1A2E" />
        <circle cx="20.8" cy="24.3" r="0.6" fill="white" />
        <circle cx="28.8" cy="24.3" r="0.6" fill="white" />
        {/* Eyelashes */}
        <path d="M17.5 23c1-1 2-1.5 3.5-1" stroke="#4A2C1A" strokeWidth="0.8" strokeLinecap="round" fill="none" />
        <path d="M27 22c1.5-0.5 2.5 0 3.5 1" stroke="#4A2C1A" strokeWidth="0.8" strokeLinecap="round" fill="none" />
        {/* Lips */}
        <path d="M21 30c1.5 2.5 4.5 2.5 6 0" stroke="#FF1B6B" strokeWidth="1.2" strokeLinecap="round" fill="none" />
        {/* Blush */}
        <ellipse cx="17" cy="28" rx="2" ry="1.2" fill="#FFB3B3" opacity="0.3" />
        <ellipse cx="31" cy="28" rx="2" ry="1.2" fill="#FFB3B3" opacity="0.3" />
        {/* Blazer */}
        <path d="M14 38c0-4 4-6 10-6s10 2 10 6" fill="#FF1B6B" />
        <path d="M20 32l4 3 4-3" fill="white" />
        {/* Earrings */}
        <circle cx="14" cy="28" r="1.5" fill="#FFB800" />
        <circle cx="34" cy="28" r="1.5" fill="#FFB800" />
      </svg>
    ),
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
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

export default function Testimonial() {
  return (
    <section className="relative z-10 py-[60px] md:py-[80px] overflow-hidden">
      <FloatingOrbs variant="section" />
      <div className="max-w-[1072px] mx-auto px-6">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring" as const, stiffness: 200, damping: 25 }}
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-accent-pink mb-5">
            Testimonials
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-text-primary mb-4">
            고객 후기
          </h2>
          <div className="gold-divider" />
          <p className="text-text-body text-base mt-4">
            Real feedback from our automation clients
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {testimonials.map((t) => (
            <motion.div
              key={t.name}
              variants={cardVariants}
              whileHover={{ y: -6, boxShadow: "0 12px 32px rgba(0, 0, 0, 0.1)" }}
              className="relative rounded-3xl p-8"
              style={{
                background: "#FFFFFF",
                border: "1px solid rgba(0, 0, 0, 0.04)",
                boxShadow: "0 2px 16px rgba(0, 0, 0, 0.04)",
              }}
            >
              {/* Quote */}
              <div className="relative mb-8">
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  className="mb-4 opacity-15"
                  fill="#1A1A2E"
                >
                  <path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311C9.591 11.68 11 13.23 11 15.09c0 1.927-1.517 3.49-3.39 3.49-1.004 0-1.96-.432-2.627-1.13L4.583 17.321zM14.583 17.321C13.553 16.227 13 15 13 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311C19.591 11.68 21 13.23 21 15.09c0 1.927-1.517 3.49-3.39 3.49-1.004 0-1.96-.432-2.627-1.13L14.583 17.321z" />
                </svg>
                <p className="text-text-secondary text-sm leading-relaxed" style={{ textAlign: "justify" }}>
                  {t.quote}
                </p>
              </div>

              {/* Avatar + info */}
              <div className="flex items-center gap-3 pt-6 border-t border-black/5">
                <div className="shrink-0">
                  {t.avatar}
                </div>
                <div>
                  <div className="text-sm font-semibold text-text-primary">{t.name}</div>
                  <div className="text-xs text-text-muted">
                    {t.role} · {t.company}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
