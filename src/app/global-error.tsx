"use client";

import { StatusScreen } from "@/components/design/status-screen";
import "./globals.css";

export default function GlobalError({ reset }: { reset: () => void }) {
  return (
    <html lang="vi">
      <body className="min-h-screen bg-app-canvas font-sans text-app-ink antialiased">
        <title>Chưa tải được trang | Khảo sát & phản hồi</title>
        <main>
          <StatusScreen code={500} retry={reset} />
        </main>
      </body>
    </html>
  );
}
