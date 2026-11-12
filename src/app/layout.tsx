import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const beVietnamPro = localFont({
  src: [
    {
      path: "./fonts/be-vietnam-pro/BeVietnamPro-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/be-vietnam-pro/BeVietnamPro-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/be-vietnam-pro/BeVietnamPro-SemiBold.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "./fonts/be-vietnam-pro/BeVietnamPro-Bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-be-vietnam-pro",
  display: "swap",
  preload: false,
});

// Mỗi HTML phải dùng nonce của chính request, không tái sử dụng bản dựng tĩnh.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Khảo sát và phản hồi môn học",
  description: "Dự án quản lý khảo sát và phản hồi của sinh viên về môn học.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi" className={beVietnamPro.variable}>
      <body className="min-h-screen bg-app-canvas font-sans text-app-ink antialiased">
        {children}
      </body>
    </html>
  );
}
