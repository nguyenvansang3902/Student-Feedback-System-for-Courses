"use client";

import { StatusScreen } from "@/components/design/status-screen";

export default function ErrorBoundary({ reset }: { reset: () => void }) {
  return (
    <>
      <title>Chưa tải được trang | Khảo sát & phản hồi</title>
      <main>
        <StatusScreen code={500} retry={reset} />
      </main>
    </>
  );
}
