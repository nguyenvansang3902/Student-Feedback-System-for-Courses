import { StatusScreen } from "@/components/design/status-screen";

export default function NotFound() {
  return (
    <>
      <title>Không tìm thấy trang | Khảo sát & phản hồi</title>
      <main>
        <StatusScreen code={404} />
      </main>
    </>
  );
}
