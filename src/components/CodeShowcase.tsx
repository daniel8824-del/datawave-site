"use client";

import { motion, useAnimationControls } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const codeLines = [
  { indent: 0, text: "// Datawave AI Automation Pipeline", color: "#6B7280" },
  { indent: 0, text: 'import { n8n } from "workflow-engine";', color: "#45CAFF" },
  { indent: 0, text: 'import { LangChain } from "ai-agents";', color: "#45CAFF" },
  { indent: 0, text: 'import { Supabase } from "database";', color: "#45CAFF" },
  { indent: 0, text: "", color: "" },
  { indent: 0, text: "const pipeline = n8n.createWorkflow({", color: "#FFB800" },
  { indent: 1, text: 'name: "ERP Automation",', color: "#FF1B6B" },
  { indent: 1, text: "triggers: [webhook, schedule, email],", color: "#E8C875" },
  { indent: 1, text: "steps: [", color: "#E8C875" },
  { indent: 2, text: "fetchOrders(),", color: "#D4A843" },
  { indent: 2, text: "validateInventory(),", color: "#D4A843" },
  { indent: 2, text: "processPayment(),", color: "#D4A843" },
  { indent: 2, text: "updateDatabase(),", color: "#D4A843" },
  { indent: 2, text: "sendNotification(),", color: "#D4A843" },
  { indent: 1, text: "],", color: "#E8C875" },
  { indent: 0, text: "});", color: "#FFB800" },
  { indent: 0, text: "", color: "" },
  { indent: 0, text: "const agent = LangChain.create({", color: "#FFB800" },
  { indent: 1, text: 'model: "gpt-4o",', color: "#FF1B6B" },
  { indent: 1, text: 'memory: "knowledge-graph",', color: "#FF1B6B" },
  { indent: 1, text: "tools: [search, analyze, report],", color: "#E8C875" },
  { indent: 0, text: "});", color: "#FFB800" },
  { indent: 0, text: "", color: "" },
  { indent: 0, text: "// Real-time data sync", color: "#6B7280" },
  { indent: 0, text: "Supabase.realtime.subscribe(", color: "#45CAFF" },
  { indent: 1, text: '"orders",', color: "#FF1B6B" },
  { indent: 1, text: "(data) => pipeline.execute(data)", color: "#D4A843" },
  { indent: 0, text: ");", color: "#45CAFF" },
  { indent: 0, text: "", color: "" },
  { indent: 0, text: "// ✓ 80% time saved", color: "#0EA158" },
  { indent: 0, text: "// ✓ Zero manual intervention", color: "#0EA158" },
  { indent: 0, text: "// ✓ Real-time monitoring", color: "#0EA158" },
];

function CodeLine({ line }: { line: { indent: number; text: string; color: string } }) {
  return (
    <div className="whitespace-pre" style={{ paddingLeft: line.indent * 20 }}>
      <span style={{ color: line.color || "transparent" }}>{line.text || "\u00A0"}</span>
    </div>
  );
}

function AutoScrollCode() {
  const controls = useAnimationControls();
  const trackRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  // Triple the lines for seamless looping
  const allLines = [...codeLines, ...codeLines, ...codeLines];

  useEffect(() => {
    if (!trackRef.current) return;

    const lineHeight = 24; // leading-6 = 24px
    const oneSetHeight = codeLines.length * lineHeight;

    const startScroll = async () => {
      // Reset to top
      controls.set({ y: 0 });
      // Animate to end of first set (scrolls one block worth)
      await controls.start({
        y: -oneSetHeight,
        transition: {
          duration: 20,
          ease: "linear",
          repeat: Infinity,
          repeatType: "loop" as const,
        },
      });
    };

    if (!isPaused) {
      startScroll();
    } else {
      controls.stop();
    }
  }, [controls, isPaused, codeLines.length]);

  return (
    <div
      className="h-[360px] overflow-hidden relative"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <motion.div
        ref={trackRef}
        className="p-5 font-mono text-[13px] leading-6"
        animate={controls}
      >
        {allLines.map((line, i) => (
          <CodeLine key={i} line={line} />
        ))}
      </motion.div>

      {/* Gradient fade top/bottom */}
      <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-[#1A1A2E] to-transparent pointer-events-none z-10" />
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#1A1A2E] to-transparent pointer-events-none z-10" />
    </div>
  );
}

export default function CodeShowcase() {
  return (
    <section className="relative z-10 py-[60px] md:py-[80px] overflow-hidden">
      <div className="max-w-[1072px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: description */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring" as const, stiffness: 150, damping: 25 }}
          >
            <p className="text-sm font-semibold uppercase tracking-widest text-accent-pink mb-5">
              Under the Hood
            </p>
            <h2 className="text-3xl md:text-5xl font-bold text-text-primary mb-6 leading-tight">
              강력한 코드,<br />
              <span className="gradient-text">심플한 워크플로우</span>
            </h2>
            <p className="text-text-body text-base leading-relaxed mb-8">
              No-code automation meets AI agents.
              Build pipelines with n8n, LangChain, relational & vector databases.
            </p>

            <div className="flex flex-wrap gap-3">
              {["TypeScript", "Python", "n8n", "LangChain", "Supabase"].map((tech) => (
                <span
                  key={tech}
                  className="px-4 py-2 rounded-full text-sm font-medium"
                  style={{
                    background: "#F0EAE5",
                    color: "#1A1A2E",
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right: auto-scrolling code block */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring" as const, stiffness: 150, damping: 25, delay: 0.15 }}
            className="relative"
          >
            <div
              className="rounded-[20px] overflow-hidden"
              style={{
                background: "#1A1A2E",
                border: "1px solid rgba(255, 255, 255, 0.08)",
                boxShadow: "0 8px 40px rgba(0, 0, 0, 0.15)",
              }}
            >
              {/* Terminal header */}
              <div className="flex items-center gap-2 px-5 py-3 border-b border-white/5">
                <div className="w-3 h-3 rounded-full bg-[#FF5F57]" />
                <div className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
                <div className="w-3 h-3 rounded-full bg-[#28C840]" />
                <span className="ml-3 text-xs text-text-body font-mono">pipeline.ts</span>
              </div>

              <AutoScrollCode />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
