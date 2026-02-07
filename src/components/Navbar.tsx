"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { useState } from "react";

const navLinks = [
  { label: "서비스", href: "#services" },
  { label: "소개", href: "#about" },
  { label: "포트폴리오", href: "#projects" },
  { label: "기술 스택", href: "#tech" },
  { label: "문의", href: "#cta" },
];

// Dreelio Nav: floating pill 100px radius, transparent → white on scroll, shrink to 834px
export default function Navbar() {
  const { scrollY } = useScroll();
  const [mobileOpen, setMobileOpen] = useState(false);

  const bgOpacity = useTransform(scrollY, [0, 120], [0, 1]);
  const maxWidth = useTransform(scrollY, [0, 120], [1072, 834]);
  const navPadY = useTransform(scrollY, [0, 120], [16, 10]);
  const navPadX = useTransform(scrollY, [0, 120], [24, 20]);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-4">
      {/* Pill container — Dreelio: 100px radius, shrinks on scroll */}
      <motion.div
        className="relative w-full"
        style={{
          maxWidth,
          paddingTop: navPadY,
          paddingBottom: navPadY,
          paddingLeft: navPadX,
          paddingRight: navPadX,
          borderRadius: 100,
          backgroundColor: useTransform(bgOpacity, (v) => `rgba(255, 255, 255, ${v * 0.95})`),
          boxShadow: useTransform(bgOpacity, (v) =>
            v > 0.1 ? `0 4px 24px rgba(0, 0, 0, ${v * 0.08})` : "none"
          ),
          border: useTransform(bgOpacity, (v) =>
            `1px solid rgba(0, 0, 0, ${v * 0.06})`
          ),
          backdropFilter: useTransform(bgOpacity, (v) =>
            v > 0.1 ? "blur(20px)" : "none"
          ),
        }}
      >
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#45CAFF] to-[#FFB800] flex items-center justify-center text-[#0a0a0a] font-bold text-xs">
              DW
            </div>
            <span className="text-text-primary font-bold text-base tracking-tight">
              Datawave
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <motion.a
                key={link.href}
                href={link.href}
                className="text-text-body text-sm font-medium transition-colors hover:text-text-primary"
                whileHover={{ y: -1 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              >
                {link.label}
              </motion.a>
            ))}
          </div>

          {/* CTA */}
          <motion.a
            href="#cta"
            className="hidden md:inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold"
            style={{
              background: "linear-gradient(135deg, #45CAFF, #FFB800)",
              color: "#0A0A0A",
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
          >
            무료 상담
          </motion.a>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-text-primary relative z-10"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "메뉴 닫기" : "메뉴 열기"}
            aria-expanded={mobileOpen}
          >
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
              {mobileOpen ? (
                <path d="M6 6l12 12M6 18L18 6" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </motion.div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="md:hidden absolute top-20 left-4 right-4 rounded-3xl px-6 py-4 flex flex-col gap-4"
          style={{
            background: "rgba(255, 255, 255, 0.98)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(0, 0, 0, 0.06)",
            boxShadow: "0 8px 32px rgba(0, 0, 0, 0.08)",
          }}
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-text-secondary text-base font-medium py-2"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#cta"
            className="px-5 py-2.5 rounded-full text-sm font-semibold text-center"
            style={{
              background: "linear-gradient(135deg, #45CAFF, #FFB800)",
              color: "#0A0A0A",
            }}
            onClick={() => setMobileOpen(false)}
          >
            무료 상담
          </a>
        </motion.div>
      )}
    </nav>
  );
}
