"use client";

import { ErrorScreen } from "@/components/design/error-screen";

export default function ErrorBoundary({ retry }: { retry: () => void }) {
  return <ErrorScreen retry={retry} />;
}
