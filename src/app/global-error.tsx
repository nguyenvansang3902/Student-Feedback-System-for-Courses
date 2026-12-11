"use client";

import { ErrorScreen } from "@/components/design/error-screen";
import "./globals.css";

export default function GlobalError({ retry }: { retry: () => void }) {
  return (
    <html lang="vi">
      <body className="min-h-screen bg-app-canvas font-sans text-app-ink antialiased">
        <title>Chưa tải được trang | Khảo sát & phản hồi</title>
        <ErrorScreen retry={retry} />
      </body>
    </html>
  );
}
