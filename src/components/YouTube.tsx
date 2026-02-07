"use client";

import { motion } from "framer-motion";

export default function YouTube() {
  return (
    <section className="relative z-10 py-[60px] md:py-[80px] overflow-hidden section-alt">
      <div className="max-w-[1072px] mx-auto px-6">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring" as const, stiffness: 200, damping: 25 }}
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-accent-pink mb-5">
            YouTube Channel
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-text-primary mb-4">
            영상 콘텐츠
          </h2>
          <div className="gold-divider" />
          <p className="text-text-body text-base mt-4 max-w-lg mx-auto">
            AI automation tutorials & workflow guides
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring" as const, stiffness: 150, damping: 25, delay: 0.1 }}
        >
          {/* Video embed */}
          <div
            className="rounded-[20px] overflow-hidden aspect-video"
            style={{
              border: "1px solid rgba(0, 0, 0, 0.06)",
              boxShadow: "0 8px 40px rgba(0, 0, 0, 0.08)",
            }}
          >
            <iframe
              src="https://www.youtube.com/embed/H5TAW-0X7eQ"
              title="Datawave YouTube"
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              loading="lazy"
              style={{ border: 0 }}
            />
          </div>

          {/* Topics — vertically centered with video */}
          <div className="flex flex-col justify-center space-y-4">
            {[
              { label: "n8n Workflow Automation", desc: "No-code automation guides" },
              { label: "AI Agent Development", desc: "LangChain & MCP agent builds" },
              { label: "Data Pipeline & Analytics", desc: "Collection, analysis & visualization" },
            ].map((topic) => (
              <div
                key={topic.label}
                className="flex items-center gap-4 p-5 rounded-2xl"
                style={{
                  background: "#FFFFFF",
                  border: "1px solid rgba(0, 0, 0, 0.04)",
                }}
              >
                <div className="w-2.5 h-2.5 rounded-full bg-[#FF0000] shrink-0" />
                <div>
                  <div className="text-sm font-semibold text-text-primary">{topic.label}</div>
                  <div className="text-xs text-text-muted">{topic.desc}</div>
                </div>
              </div>
            ))}

            {/* Subscribe CTA */}
            <motion.a
              href="https://www.youtube.com/@datawave-ai"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-6 py-3 rounded-full font-semibold text-sm text-white w-fit"
              style={{ background: "#FF0000" }}
              whileHover={{ scale: 1.05, boxShadow: "0 4px 20px rgba(255, 0, 0, 0.25)" }}
              whileTap={{ scale: 0.97 }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                <path d="M23.5 6.2c-.3-1-1-1.8-2-2.1C19.8 3.6 12 3.6 12 3.6s-7.8 0-9.5.5c-1 .3-1.7 1.1-2 2.1C0 7.9 0 12 0 12s0 4.1.5 5.8c.3 1 1 1.8 2 2.1 1.7.5 9.5.5 9.5.5s7.8 0 9.5-.5c1-.3 1.7-1.1 2-2.1.5-1.7.5-5.8.5-5.8s0-4.1-.5-5.8zM9.5 15.6V8.4l6.3 3.6-6.3 3.6z" />
              </svg>
              Subscribe to Channel
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
