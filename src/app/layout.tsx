import type { Metadata } from "next";
import { Inter, Noto_Sans_KR } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const notoSansKR = Noto_Sans_KR({
  subsets: ["latin"],
  variable: "--font-noto-sans-kr",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Datawave — AI 자동화 솔루션",
  description:
    "ERP 자동화부터 관계형 지식베이스까지, 실전 워크플로우 구축. 노코드/AI 기술로 기업의 업무 효율을 극대화합니다.",
  metadataBase: new URL("https://datawave-site.vercel.app"),
  openGraph: {
    title: "Datawave — AI 자동화 솔루션",
    description: "ERP 자동화 · 관계형 지식베이스 · 데이터 분석 · AI 에이전트. 노코드/AI 기술로 비즈니스 효율을 극대화합니다.",
    siteName: "Datawave",
    locale: "ko_KR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Datawave — AI 자동화 솔루션",
    description: "ERP 자동화 · 관계형 지식베이스 · 데이터 분석 · AI 에이전트",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${notoSansKR.variable} antialiased`}
      >
        <a href="#main-content" className="skip-to-content">
          본문으로 건너뛰기
        </a>
        {children}
      </body>
    </html>
  );
}
