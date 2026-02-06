import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Datawave — AI 자동화로 완성하는 비즈니스 솔루션";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #FAFAF8 0%, #F0EAE5 100%)",
          fontFamily: "sans-serif",
        }}
      >
        {/* Decorative circles */}
        <div
          style={{
            position: "absolute",
            top: -80,
            right: -80,
            width: 400,
            height: 400,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(69,202,255,0.12) 0%, transparent 70%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -60,
            left: -60,
            width: 350,
            height: 350,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(255,184,0,0.1) 0%, transparent 70%)",
          }}
        />

        {/* Logo */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 20,
            marginBottom: 40,
          }}
        >
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 14,
              background: "linear-gradient(135deg, #45CAFF, #FFB800)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#0A0A0A",
              fontSize: 28,
              fontWeight: 800,
            }}
          >
            DW
          </div>
          <span
            style={{
              fontSize: 48,
              fontWeight: 800,
              color: "#1A1A2E",
            }}
          >
            Datawave
          </span>
        </div>

        {/* Tagline */}
        <div
          style={{
            fontSize: 32,
            fontWeight: 700,
            color: "#1A1A2E",
            marginBottom: 16,
          }}
        >
          AI 자동화로 완성하는 비즈니스 솔루션
        </div>

        <div
          style={{
            fontSize: 20,
            color: "#6B7280",
          }}
        >
          ERP Automation · Knowledge Graph · Data Analytics · AI Agent
        </div>

        {/* Bottom accent line */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: 6,
            background: "linear-gradient(90deg, #45CAFF, #FFB800, #FF1B6B)",
          }}
        />
      </div>
    ),
    { ...size }
  );
}
