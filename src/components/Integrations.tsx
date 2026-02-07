"use client";

import { motion } from "framer-motion";

/* Simple recognizable SVG logos for each tech — Dreelio light marquee */
const techLogos: { name: string; color: string; svg: React.ReactNode }[] = [
  {
    name: "n8n",
    color: "#EA4B71",
    svg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="#EA4B71">
        <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm0 3a2 2 0 110 4 2 2 0 010-4zm-4 6a2 2 0 110 4 2 2 0 010-4zm8 0a2 2 0 110 4 2 2 0 010-4zm-4 4a2 2 0 110 4 2 2 0 010-4z" />
      </svg>
    ),
  },
  {
    name: "LangChain",
    color: "#2DB87F",
    svg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2DB87F" strokeWidth="2">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
  },
  {
    name: "Python",
    color: "#3776AB",
    svg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="#3776AB">
        <path d="M11.9 2C6.4 2 7 4.5 7 4.5v2.6h5v.8H5.3S2 7.4 2 12.1s2.9 4.5 2.9 4.5H6.5v-2.2s-.1-2.9 2.8-2.9h4.9s2.7 0 2.7-2.7V5.1S17.3 2 11.9 2zm-2.8 1.8a.9.9 0 110 1.8.9.9 0 010-1.8z" />
        <path d="M12.1 22c5.5 0 4.9-2.5 4.9-2.5v-2.6h-5v-.8h6.7s3.3.5 3.3-4.2-2.9-4.5-2.9-4.5h-1.6v2.2s.1 2.9-2.8 2.9h-4.9s-2.7 0-2.7 2.7v3.7S6.7 22 12.1 22zm2.8-1.8a.9.9 0 110-1.8.9.9 0 010 1.8z" />
      </svg>
    ),
  },
  {
    name: "Supabase",
    color: "#3ECF8E",
    svg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="#3ECF8E">
        <path d="M13.7 21.8c-.4.5-1.3.2-1.3-.5v-8.1H21c.8 0 1.2 1 .7 1.5L13.7 21.8z" opacity="0.6" />
        <path d="M10.3 2.2c.4-.5 1.3-.2 1.3.5v8.1H3c-.8 0-1.2-1-.7-1.5L10.3 2.2z" />
      </svg>
    ),
  },
  {
    name: "OpenAI",
    color: "#1A1A2E",
    svg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="#1A1A2E">
        <path d="M22.3 10.1c.3-1.5.1-3.1-.7-4.5a6.6 6.6 0 00-7.1-3.3A6.5 6.5 0 009.6.3 6.6 6.6 0 003 4.1a6.5 6.5 0 00-1.3 4.5 6.5 6.5 0 001 4.9c-.3 1.5-.1 3.1.7 4.5a6.6 6.6 0 007.1 3.3 6.5 6.5 0 004.9 2.1 6.6 6.6 0 006.6-3.8 6.5 6.5 0 001.3-4.5 6.5 6.5 0 00-1-5zm-9.9 12a5 5 0 01-3.2-1.2l.2-.1 5.3-3.1c.3-.1.4-.4.4-.7V10.8l2.2 1.3v6.2a5 5 0 01-4.9 4.8zM3.6 18.4a5 5 0 01-.6-3.4l.2.1L8.5 18c.3.2.6.2.8 0l6.5-3.7v2.5l-5.4 3.1a5 5 0 01-6.8-1.5zM2.3 7.9a5 5 0 012.6-2.2v6.4c0 .3.1.5.4.7l6.5 3.7-2.3 1.3L4.2 14.7a5 5 0 01-1.9-6.8zm17.1 4l-6.5-3.8 2.3-1.3 5.3 3.1a5 5 0 01-.8 8.8v-6.1c0-.3-.1-.5-.3-.7zm2.2-3.5l-.2-.1-5.3-3c-.3-.2-.5-.2-.8 0L9 9.1V6.6l5.3-3.1a5 5 0 017.3 5zM8 13.2L5.7 12V5.8a5 5 0 018.1-3.8l-.2.1-5.3 3c-.2.2-.4.4-.4.7l.1 7.4zm1.2-2.6l2.9-1.7 2.9 1.7v3.3l-2.9 1.7-2.9-1.7v-3.3z" />
      </svg>
    ),
  },
  {
    name: "MCP",
    color: "#FFB800",
    svg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFB800" strokeWidth="1.5">
        <rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /><line x1="10" y1="6.5" x2="14" y2="6.5" /><line x1="6.5" y1="10" x2="6.5" y2="14" />
      </svg>
    ),
  },
  {
    name: "Plotly",
    color: "#636EFA",
    svg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#636EFA" strokeWidth="2">
        <path d="M3 3v18h18" /><path d="M7 14l4-6 4 4 4-8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "Next.js",
    color: "#1A1A2E",
    svg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="#1A1A2E">
        <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm-1.5 14.7V7.3l7.5 9.4h-1.7L10.5 9.5v7.2h-1.3l1.3-.1z" />
      </svg>
    ),
  },
  {
    name: "LangGraph",
    color: "#45CAFF",
    svg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#45CAFF" strokeWidth="1.5">
        <circle cx="6" cy="6" r="3" /><circle cx="18" cy="6" r="3" /><circle cx="12" cy="18" r="3" /><path d="M8.5 7.5l3 7.5M15.5 7.5l-3 7.5M9 6h6" />
      </svg>
    ),
  },
  {
    name: "RAG",
    color: "#FF1B6B",
    svg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FF1B6B" strokeWidth="1.5">
        <path d="M4 19.5A2.5 2.5 0 016.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" /><path d="M8 7h8M8 11h5" />
      </svg>
    ),
  },
  {
    name: "Cursor AI",
    color: "#00D4FF",
    svg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00D4FF" strokeWidth="1.5">
        <path d="M5 3l14 9-14 9V3z" fill="#00D4FF" opacity="0.2" /><path d="M5 3l14 9-14 9V3z" />
      </svg>
    ),
  },
  {
    name: "Dash",
    color: "#119DFF",
    svg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#119DFF" strokeWidth="2">
        <rect x="3" y="3" width="8" height="8" rx="2" /><rect x="13" y="3" width="8" height="8" rx="2" /><rect x="3" y="13" width="8" height="8" rx="2" /><rect x="13" y="13" width="8" height="8" rx="2" />
      </svg>
    ),
  },
];

const techLogos2: { name: string; color: string; svg: React.ReactNode }[] = [
  {
    name: "Obsidian",
    color: "#7C3AED",
    svg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="#7C3AED">
        <path d="M12 2l8 4.5v11L12 22l-8-4.5v-11L12 2z" opacity="0.3" /><path d="M12 2l8 4.5L12 11 4 6.5 12 2z" />
      </svg>
    ),
  },
  {
    name: "Notion",
    color: "#1A1A2E",
    svg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="#1A1A2E">
        <path d="M4.5 3.5l10.2-.8c.4 0 .5 0 .8.2l2.8 2c.2.1.3.3.3.5v13.3c0 .5-.2.7-.6.7l-11.6.7c-.3 0-.5-.1-.6-.3L3.4 16.4c-.2-.3-.3-.5-.3-.8V4.3c0-.4.2-.7.6-.8h.8zm7.5 2v10.8l-5-.3V6.5l5-1zm1.4-.5v1l4.8 2.8V17l-4.8-.3V5z" />
      </svg>
    ),
  },
  {
    name: "Railway",
    color: "#C049FF",
    svg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C049FF" strokeWidth="1.5">
        <path d="M4 15l8 5 8-5M4 10l8 5 8-5M4 5l8 5 8-5" />
      </svg>
    ),
  },
  {
    name: "Cloudflare",
    color: "#F38020",
    svg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="#F38020">
        <path d="M16.5 16.7l.6-2.1c.1-.3.1-.6-.1-.8-.2-.2-.4-.3-.7-.3h-9l-.2-.3.1-.3h9.5c1 0 2-.7 2.3-1.7l.5-1.8c0-.1 0-.2-.1-.3a5.5 5.5 0 00-10.6 0c-.6-.4-1.3-.6-2.1-.5a3 3 0 00-2.7 2.6c0 .2 0 .5.1.7A3.5 3.5 0 001 15.7c0 .7.2 1.3.5 1.8h15c.1-.3.1-.6 0-.8z" />
      </svg>
    ),
  },
  {
    name: "Cohere",
    color: "#39A275",
    svg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#39A275" strokeWidth="2">
        <circle cx="12" cy="12" r="9" /><path d="M12 3c-2 3-3 6-3 9s1 6 3 9M12 3c2 3 3 6 3 9s-1 6-3 9M3 12h18" />
      </svg>
    ),
  },
  {
    name: "PostgreSQL",
    color: "#336791",
    svg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#336791" strokeWidth="1.5">
        <path d="M12 2C7 2 4 5 4 9c0 3 1 5 3 6v4c0 1 1 2 2 2h6c1 0 2-1 2-2v-4c2-1 3-3 3-6 0-4-3-7-8-7z" /><path d="M9 12h6M9 15h6" />
      </svg>
    ),
  },
  {
    name: "LightRAG",
    color: "#45CAFF",
    svg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#45CAFF" strokeWidth="1.5">
        <circle cx="12" cy="12" r="3" /><circle cx="6" cy="6" r="2" /><circle cx="18" cy="6" r="2" /><circle cx="6" cy="18" r="2" /><circle cx="18" cy="18" r="2" /><path d="M8 8l2 2M14 8l-2 2M8 16l2-2M14 16l-2-2" />
      </svg>
    ),
  },
  {
    name: "Make",
    color: "#6D00CC",
    svg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="#6D00CC">
        <circle cx="12" cy="12" r="10" opacity="0.2" /><circle cx="12" cy="12" r="4" />
      </svg>
    ),
  },
  {
    name: "Pandas",
    color: "#150458",
    svg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="#150458">
        <rect x="6" y="2" width="4" height="6" rx="1" /><rect x="6" y="10" width="4" height="4" rx="1" /><rect x="6" y="16" width="4" height="6" rx="1" /><rect x="14" y="4" width="4" height="6" rx="1" /><rect x="14" y="12" width="4" height="4" rx="1" /><rect x="14" y="18" width="4" height="4" rx="1" />
      </svg>
    ),
  },
  {
    name: "Slack",
    color: "#4A154B",
    svg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M5.5 10a1.5 1.5 0 110-3H8v1.5A1.5 1.5 0 015.5 10z" fill="#36C5F0" /><path d="M10 10a1.5 1.5 0 001.5-1.5V3.5a1.5 1.5 0 10-3 0v5A1.5 1.5 0 0010 10z" fill="#36C5F0" /><path d="M14 5.5A1.5 1.5 0 0117 5.5V8h-1.5A1.5 1.5 0 0114 5.5z" fill="#2EB67D" /><path d="M14 10a1.5 1.5 0 001.5 1.5h5a1.5 1.5 0 100-3h-5A1.5 1.5 0 0014 10z" fill="#2EB67D" /><path d="M18.5 14a1.5 1.5 0 110 3H16v-1.5a1.5 1.5 0 011.5-1.5z" fill="#ECB22E" /><path d="M14 14a1.5 1.5 0 00-1.5 1.5v5a1.5 1.5 0 103 0v-5A1.5 1.5 0 0014 14z" fill="#ECB22E" /><path d="M10 18.5A1.5 1.5 0 017 18.5V16h1.5a1.5 1.5 0 011.5 1.5z" fill="#E01E5A" /><path d="M10 14a1.5 1.5 0 00-1.5-1.5h-5a1.5 1.5 0 100 3h5A1.5 1.5 0 0010 14z" fill="#E01E5A" />
      </svg>
    ),
  },
  {
    name: "Neo4j",
    color: "#008CC1",
    svg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#008CC1" strokeWidth="1.5">
        <circle cx="7" cy="7" r="3" fill="#008CC1" opacity="0.3" /><circle cx="17" cy="7" r="3" fill="#008CC1" opacity="0.3" /><circle cx="12" cy="17" r="3" fill="#008CC1" opacity="0.3" /><path d="M9.5 8.5L11 15M14.5 8.5L13 15M10 7h4" />
      </svg>
    ),
  },
  {
    name: "Apify",
    color: "#97D700",
    svg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="#97D700">
        <path d="M12 2L4 6v12l8 4 8-4V6l-8-4zm0 2l6 3v9l-6 3-6-3V7l6-3z" opacity="0.3" /><path d="M12 7l4 2v6l-4 2-4-2V9l4-2z" />
      </svg>
    ),
  },
];

function LogoItem({ name, color, svg }: { name: string; color: string; svg: React.ReactNode }) {
  return (
    <motion.div
      className="flex items-center gap-3 px-5 py-3 rounded-xl shrink-0"
      style={{
        background: "#FFFFFF",
        border: "1px solid rgba(0, 0, 0, 0.06)",
      }}
      whileHover={{
        scale: 1.08,
        boxShadow: "0 8px 24px rgba(0, 0, 0, 0.08)",
      }}
      transition={{ type: "spring" as const, stiffness: 400, damping: 30 }}
    >
      <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: `${color}10` }}>
        {svg}
      </div>
      <span className="text-sm text-text-secondary font-medium whitespace-nowrap">
        {name}
      </span>
    </motion.div>
  );
}

export default function Integrations() {
  const row1 = [...techLogos, ...techLogos];
  const row2 = [...techLogos2, ...techLogos2];

  return (
    <section id="tech" className="relative z-10 py-[60px] md:py-[80px] overflow-hidden section-alt">
      <div className="max-w-[1072px] mx-auto px-6 mb-10">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring" as const, stiffness: 200, damping: 25 }}
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-accent-pink mb-4">
            Tech Stack
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-text-primary mb-4">
            기술 스택
          </h2>
          <div className="gold-divider" />
          <p className="text-text-body text-base mt-4">
            Built with cutting-edge AI, automation & data analytics tools
          </p>
        </motion.div>
      </div>

      <div className="marquee-container mb-4">
        <div className="marquee-track">
          {row1.map((item, i) => (
            <LogoItem key={`r1-${i}`} name={item.name} color={item.color} svg={item.svg} />
          ))}
        </div>
      </div>

      <div className="marquee-container">
        <div className="marquee-track" style={{ animationDirection: "reverse", animationDuration: "35s" }}>
          {row2.map((item, i) => (
            <LogoItem key={`r2-${i}`} name={item.name} color={item.color} svg={item.svg} />
          ))}
        </div>
      </div>
    </section>
  );
}
