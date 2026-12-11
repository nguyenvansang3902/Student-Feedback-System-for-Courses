import type { Metadata } from "next";
import { StatusScreen } from "@/components/design/status-screen";

export const metadata: Metadata = {
  title: "Không tìm thấy trang",
};

export default function NotFound() {
  return (
    <main>
      <StatusScreen code={404} />
    </main>
  );
}
