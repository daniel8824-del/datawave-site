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

          <h2 className="text-3xl md:text-5xl font-bold text-text-primary mb-6 leading-tight">
            비즈니스 혁신을
            <br />
            <span className="gradient-text">시작하세요</span>
          </h2>
          <p className="text-lg text-text-body mb-10 leading-relaxed">
            AI 자동화 전문가와 무료 상담을 시작해보세요.
            <br />
            귀사에 최적화된 솔루션을 제안드립니다.
          </p>

          {/* CTA — Primary */}
          <motion.a
            href="mailto:i6435862@gmail.com?subject=Datawave 무료 상담 문의"
            className="inline-flex items-center gap-2 px-10 py-4 rounded-full font-bold text-lg"
            style={{
              background: "linear-gradient(135deg, #45CAFF, #FFB800)",
              color: "#0A0A0A",
            }}
            whileHover={{ scale: 1.05, boxShadow: "0 4px 20px rgba(69, 202, 255, 0.3)" }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,13 2,6" />
            </svg>
            무료 상담 신청하기
          </motion.a>

          {/* Secondary buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 mt-8">
            <motion.a
              href="https://www.youtube.com/@datawave-ai"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white"
              style={{ background: "#FF0000" }}
              whileHover={{ scale: 1.05, boxShadow: "0 4px 16px rgba(255, 0, 0, 0.25)" }}
              whileTap={{ scale: 0.97 }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                <path d="M23.5 6.2c-.3-1-1-1.8-2-2.1C19.8 3.6 12 3.6 12 3.6s-7.8 0-9.5.5c-1 .3-1.7 1.1-2 2.1C0 7.9 0 12 0 12s0 4.1.5 5.8c.3 1 1 1.8 2 2.1 1.7.5 9.5.5 9.5.5s7.8 0 9.5-.5c1-.3 1.7-1.1 2-2.1.5-1.7.5-5.8.5-5.8s0-4.1-.5-5.8zM9.5 15.6V8.4l6.3 3.6-6.3 3.6z" />
              </svg>
              YouTube
            </motion.a>
            <motion.a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white"
              style={{ background: "linear-gradient(135deg, #833AB4, #FD1D1D, #F77737)" }}
              whileHover={{ scale: 1.05, boxShadow: "0 4px 16px rgba(131, 58, 180, 0.25)" }}
              whileTap={{ scale: 0.97 }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
              </svg>
              Instagram
            </motion.a>
            <motion.a
              href="https://publish.obsidian.md/datawave"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold"
              style={{
                background: "rgba(0, 0, 0, 0.06)",
                color: "#1A1A2E",
              }}
              whileHover={{ scale: 1.05, boxShadow: "0 4px 16px rgba(0, 0, 0, 0.1)" }}
              whileTap={{ scale: 0.97 }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 14l9-5-9-5-9 5 9 5z" /><path d="M12 14l6.16-3.422A12.083 12.083 0 0121 17.5c0 1.38-4.03 2.5-9 2.5S3 18.88 3 17.5a12.083 12.083 0 012.84-6.922L12 14z" />
              </svg>
              강의 사이트
            </motion.a>
          </div>

          <p className="text-sm text-text-muted mt-6">
            이메일 · SNS · 강의 사이트에서 만나보세요
          </p>
        </motion.div>
      </div>
    </section>
  );
}
