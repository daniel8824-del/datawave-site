"use client";

import { motion } from "framer-motion";

const footerLinks = {
  서비스: [
    { label: "ERP 자동화", href: "#services" },
    { label: "관계형 지식베이스", href: "#services" },
    { label: "데이터 분석", href: "#services" },
    { label: "AI 에이전트", href: "#services" },
  ],
  회사: [
    { label: "포트폴리오", href: "#projects" },
    { label: "기술 스택", href: "#tech" },
    { label: "문의하기", href: "#cta" },
  ],
  리소스: [
    { label: "홈페이지", href: "https://publish.obsidian.md/datawave", external: true },
    { label: "GitHub", href: "https://github.com/daniel8824-del/n8n-datawave", external: true },
    { label: "YouTube", href: "https://www.youtube.com/@datawave-ai", external: true },
  ],
};

export default function Footer() {
  return (
    <motion.footer
      className="relative z-10"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.6 }}
    >
      {/* Warm beige container — Dreelio style */}
      <div
        className="mx-4 mb-4 rounded-[32px] overflow-hidden"
        style={{
          background: "#F0EAE5",
          border: "1px solid rgba(0, 0, 0, 0.04)",
        }}
      >
        <div className="max-w-[1072px] mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            {/* Brand */}
            <div className="md:col-span-1">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#45CAFF] to-[#FFB800] flex items-center justify-center text-[#0a0a0a] font-bold text-sm">
                  DW
                </div>
                <span className="text-[#1A1A2E] font-bold text-lg">Datawave</span>
              </div>
              <p className="text-sm text-[#6B7280] leading-relaxed">
                AI 자동화로 완성하는
                <br />
                비즈니스 솔루션
              </p>
              {/* Social */}
              <div className="flex gap-3 mt-6">
                <motion.a
                  href="https://github.com/daniel8824-del/n8n-datawave"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-[#6B7280] hover:text-[#1A1A2E] transition-colors"
                  style={{
                    background: "rgba(255, 255, 255, 0.6)",
                    border: "1px solid rgba(0, 0, 0, 0.06)",
                  }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                </motion.a>
                <motion.a
                  href="https://www.youtube.com/@datawave-ai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-[#6B7280] hover:text-[#FF0000] transition-colors"
                  style={{
                    background: "rgba(255, 255, 255, 0.6)",
                    border: "1px solid rgba(0, 0, 0, 0.06)",
                  }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M23.5 6.2c-.3-1-1-1.8-2-2.1C19.8 3.6 12 3.6 12 3.6s-7.8 0-9.5.5c-1 .3-1.7 1.1-2 2.1C0 7.9 0 12 0 12s0 4.1.5 5.8c.3 1 1 1.8 2 2.1 1.7.5 9.5.5 9.5.5s7.8 0 9.5-.5c1-.3 1.7-1.1 2-2.1.5-1.7.5-5.8.5-5.8s0-4.1-.5-5.8zM9.5 15.6V8.4l6.3 3.6-6.3 3.6z" />
                  </svg>
                </motion.a>
                <motion.a
                  href="https://publish.obsidian.md/datawave"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-[#6B7280] hover:text-[#7C3AED] transition-colors"
                  style={{
                    background: "rgba(255, 255, 255, 0.6)",
                    border: "1px solid rgba(0, 0, 0, 0.06)",
                  }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2L4 6.5v11L12 22l8-4.5v-11L12 2zm0 2l6 3.4L12 11 6 7.4 12 4z" />
                  </svg>
                </motion.a>
              </div>
            </div>

            {/* Links */}
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category}>
                <h4 className="text-[#1A1A2E] font-semibold text-sm mb-4">
                  {category}
                </h4>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        target={"external" in link ? "_blank" : undefined}
                        rel={"external" in link ? "noopener noreferrer" : undefined}
                        className="text-sm text-[#6B7280] hover:text-[#D4A843] transition-colors"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-black/5 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-[#9CA3AF]">
              © 2025 Datawave. All rights reserved.
            </p>
            <p className="text-xs text-[#9CA3AF]">
              서울특별시 서대문구 이화여대길 52, 이화 스타트업 오픈 스페이스 1층
            </p>
          </div>
        </div>
      </div>
    </motion.footer>
  );
}
