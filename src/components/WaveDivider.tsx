"use client";

// Reusable SVG wave dividers between sections — Dreelio style
type WaveVariant = "gentle" | "sharp" | "double";

export function WaveDivider({
  variant = "gentle",
  flip = false,
  color = "#F5F0EB",
  className = "",
}: {
  variant?: WaveVariant;
  flip?: boolean;
  color?: string;
  className?: string;
}) {
  const transform = flip ? "rotate(180deg)" : undefined;

  const waves: Record<WaveVariant, React.ReactNode> = {
    gentle: (
      <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full h-[60px] md:h-[80px]" style={{ transform }}>
        <path
          d="M0 60C240 120 480 0 720 60C960 120 1200 0 1440 60V120H0V60Z"
          fill={color}
        />
      </svg>
    ),
    sharp: (
      <svg viewBox="0 0 1440 100" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full h-[50px] md:h-[70px]" style={{ transform }}>
        <path
          d="M0 40L60 50C120 60 240 80 360 75C480 70 600 40 720 30C840 20 960 30 1080 45C1200 60 1320 80 1380 90L1440 100V100H0V40Z"
          fill={color}
        />
      </svg>
    ),
    double: (
      <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full h-[60px] md:h-[80px]" style={{ transform }}>
        <path
          d="M0 80C360 40 720 100 1080 60C1260 40 1380 50 1440 60V120H0V80Z"
          fill={color}
          opacity="0.5"
        />
        <path
          d="M0 90C240 50 600 110 960 70C1200 50 1380 60 1440 70V120H0V90Z"
          fill={color}
        />
      </svg>
    ),
  };

  return (
    <div className={`relative z-10 -mt-px -mb-px ${className}`} aria-hidden="true">
      {waves[variant]}
    </div>
  );
}
