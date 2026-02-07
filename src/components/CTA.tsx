"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, FormEvent } from "react";
import { FloatingOrbs } from "./FloatingOrbs";

type FormStatus = "idle" | "sending" | "success" | "error";

function ContactModal({ onClose }: { onClose: () => void }) {
  const [status, setStatus] = useState<FormStatus>("idle");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch("https://formsubmit.co/ajax/i6435862@gmail.com", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      if (res.ok) {
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex items-center justify-center px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <motion.div
        className="relative w-full max-w-[480px] rounded-3xl p-8 md:p-10"
        style={{
          background: "#FFFFFF",
          border: "1px solid rgba(0, 0, 0, 0.06)",
          boxShadow: "0 24px 64px rgba(0, 0, 0, 0.15)",
        }}
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full hover:bg-black/5 transition-colors text-text-body"
          aria-label="닫기"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>

        {status === "success" ? (
          <div className="text-center py-6">
            <div className="w-16 h-16 rounded-full bg-[#0EA158]/10 flex items-center justify-center mx-auto mb-5">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#0EA158" strokeWidth="2">
                <path d="M20 6L9 17l-5-5" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-text-primary mb-2">
              문의가 접수되었습니다
            </h3>
            <p className="text-sm text-text-body mb-6">
              빠른 시일 내에 답변 드리겠습니다.
            </p>
            <button
              onClick={onClose}
              className="px-6 py-2.5 rounded-full text-sm font-semibold text-white"
              style={{ background: "linear-gradient(135deg, #45CAFF, #FFB800)" }}
            >
              확인
            </button>
          </div>
        ) : (
          <>
            <h3 className="text-xl font-bold text-text-primary mb-1">
              무료 상담 신청
            </h3>
            <p className="text-sm text-text-body mb-6">
              아래 내용을 작성해주시면 이메일로 답변 드리겠습니다.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Formsubmit config */}
              <input type="hidden" name="_subject" value="[Datawave] 새 상담 문의" />
              <input type="hidden" name="_template" value="table" />
              <input type="text" name="_honey" className="hidden" />

              <div>
                <label className="block text-sm font-medium text-text-primary mb-1.5">
                  이름 / 회사명
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="홍길동 / ABC Corp"
                  className="w-full px-4 py-3 rounded-xl text-sm text-text-primary placeholder:text-text-muted outline-none transition-shadow focus:ring-2 focus:ring-[#45CAFF]/40"
                  style={{
                    background: "#F5F0EB",
                    border: "1px solid rgba(0, 0, 0, 0.06)",
                  }}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text-primary mb-1.5">
                  이메일
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 rounded-xl text-sm text-text-primary placeholder:text-text-muted outline-none transition-shadow focus:ring-2 focus:ring-[#45CAFF]/40"
                  style={{
                    background: "#F5F0EB",
                    border: "1px solid rgba(0, 0, 0, 0.06)",
                  }}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text-primary mb-1.5">
                  관심 서비스
                </label>
                <select
                  name="service"
                  className="w-full px-4 py-3 rounded-xl text-sm text-text-primary outline-none transition-shadow focus:ring-2 focus:ring-[#45CAFF]/40"
                  style={{
                    background: "#F5F0EB",
                    border: "1px solid rgba(0, 0, 0, 0.06)",
                  }}
                >
                  <option value="ERP 자동화">ERP 자동화</option>
                  <option value="관계형 지식베이스">관계형 지식베이스</option>
                  <option value="데이터 분석">데이터 분석 자동화</option>
                  <option value="AI 에이전트">AI 에이전트 설계</option>
                  <option value="기타">기타 문의</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-text-primary mb-1.5">
                  문의 내용
                </label>
                <textarea
                  name="message"
                  required
                  rows={4}
                  placeholder="프로젝트 개요나 궁금한 점을 자유롭게 작성해주세요."
                  className="w-full px-4 py-3 rounded-xl text-sm text-text-primary placeholder:text-text-muted outline-none transition-shadow resize-none focus:ring-2 focus:ring-[#45CAFF]/40"
                  style={{
                    background: "#F5F0EB",
                    border: "1px solid rgba(0, 0, 0, 0.06)",
                  }}
                />
              </div>

              {status === "error" && (
                <p className="text-sm text-[#FF1B6B]">
                  전송에 실패했습니다. 다시 시도해주세요.
                </p>
              )}

              <motion.button
                type="submit"
                disabled={status === "sending"}
                className="w-full py-3.5 rounded-full font-bold text-base disabled:opacity-60"
                style={{
                  background: "linear-gradient(135deg, #45CAFF, #FFB800)",
                  color: "#0A0A0A",
                }}
                whileHover={status !== "sending" ? { scale: 1.02 } : {}}
                whileTap={status !== "sending" ? { scale: 0.98 } : {}}
              >
                {status === "sending" ? (
                  <span className="inline-flex items-center gap-2">
                    <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" className="opacity-25" />
                      <path d="M4 12a8 8 0 018-8" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="opacity-75" />
                    </svg>
                    전송 중...
                  </span>
                ) : (
                  "상담 신청하기"
                )}
              </motion.button>
            </form>
          </>
        )}
      </motion.div>
    </motion.div>
  );
}

export default function CTA() {
  const [modalOpen, setModalOpen] = useState(false);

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

          {/* CTA — Primary: opens modal */}
          <motion.button
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-2 px-10 py-4 rounded-full font-bold text-lg cursor-pointer"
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
          </motion.button>

          {/* Secondary buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 mt-8">
            <motion.a
              href="https://www.youtube.com/@datawave-ai"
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
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M23.5 6.2c-.3-1-1-1.8-2-2.1C19.8 3.6 12 3.6 12 3.6s-7.8 0-9.5.5c-1 .3-1.7 1.1-2 2.1C0 7.9 0 12 0 12s0 4.1.5 5.8c.3 1 1 1.8 2 2.1 1.7.5 9.5.5 9.5.5s7.8 0 9.5-.5c1-.3 1.7-1.1 2-2.1.5-1.7.5-5.8.5-5.8s0-4.1-.5-5.8zM9.5 15.6V8.4l6.3 3.6-6.3 3.6z" />
              </svg>
              YouTube
            </motion.a>
            <motion.a
              href="https://www.instagram.com/"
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
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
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

      {/* Contact Modal */}
      <AnimatePresence>
        {modalOpen && <ContactModal onClose={() => setModalOpen(false)} />}
      </AnimatePresence>
    </section>
  );
}
