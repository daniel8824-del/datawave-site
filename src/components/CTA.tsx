"use client";

import { motion } from "framer-motion";
import { FloatingOrbs } from "./FloatingOrbs";

export default function CTA() {
  return (
    <section
      id="cta"
      className="relative z-10 py-[60px] md:py-[80px] overflow-hidden"
    >
      {/* Background decorations */}
      <FloatingOrbs variant="cta" />

      <div className="max-w-[700px] mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            type: "spring" as const,
            stiffness: 150,
            damping: 25,
            delay: 0.1,
          }}
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#D4A843]/20 bg-[#D4A843]/5 text-xs font-bold text-[#D4A843] tracking-widest uppercase mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D4A843] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#D4A843]" />
            </span>
            Free Consultation
          </div>

          <h2 className="text-3xl md:text-5xl font-bold text-[#1A1A2E] mb-6 leading-tight">
            비즈니스 혁신을
            <br />
            <span className="gradient-text">시작하세요</span>
          </h2>
          <p className="text-lg text-[#6B7280] mb-10 leading-relaxed">
            AI 자동화 전문가와 무료 상담을 시작해보세요.
            <br />
            귀사에 최적화된 솔루션을 제안드립니다.
          </p>

          {/* CTA — 준비 중 */}
          <div
            className="inline-flex px-10 py-4 rounded-full font-bold text-lg cursor-not-allowed opacity-50"
            style={{
              background: "linear-gradient(135deg, #45CAFF, #FFB800)",
              color: "#0A0A0A",
            }}
          >
            Coming Soon
          </div>

          <p className="text-sm text-[#9CA3AF] mt-6">
            곧 상담 서비스가 오픈됩니다
          </p>
        </motion.div>
      </div>
    </section>
  );
}
