import type { Metadata } from "next";
import { StatusScreen } from "@/components/design/status-screen";

export const metadata: Metadata = {
  title: "Không đủ quyền truy cập",
  robots: { index: false, follow: false },
};

export default function AccessDeniedPage() {
  return (
    <main>
      <StatusScreen code={403} />
    </main>
  );
}
