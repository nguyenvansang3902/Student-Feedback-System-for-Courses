"use client";

import { StatusScreen } from "@/components/design/status-screen";

export default function ErrorBoundary({ reset }: { reset: () => void }) {
  return (
    <main>
      <StatusScreen code={500} retry={reset} />
    </main>
  );
}
