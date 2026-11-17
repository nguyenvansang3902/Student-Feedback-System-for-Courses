import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ClipboardList, Mail, Save } from "lucide-react";
import { Field } from "@/components/admin/ui";
import {
  ActionCard,
  Alert,
  Avatar,
  Button,
  Card,
  EmptyState,
  PageHeader,
  RoleBadge,
  RoleIllustration,
  Skeleton,
  StatCard,
  StatusBadge,
} from "@/components/design/primitives";
import { roleLabels } from "@/components/auth/destination";
import {
  StatusIllustration,
  statusIllustrations,
} from "@/components/design/status-illustration";

export const metadata: Metadata = {
  title: "Thư viện giao diện",
  robots: { index: false, follow: false },
};

const colors = [
  ["Nền trang", "bg-app-canvas", "--color-app-canvas"],
  ["Bề mặt", "bg-app-surface", "--color-app-surface"],
  ["Nền dịu", "bg-app-subtle", "--color-app-subtle"],
  ["Teal", "bg-app-primary", "--color-app-primary"],
  ["Hổ phách", "bg-app-amber-400", "--color-app-amber-400"],
  ["Viền ô nhập", "bg-app-control", "--color-app-control"],
  ["Chữ phụ", "bg-app-muted", "--color-app-muted"],
  ["Focus", "bg-app-focus", "--color-app-focus"],
];

export default function StyleGuidePage() {
  if (process.env.NODE_ENV === "production") notFound();

  return (
    <main className="mx-auto max-w-6xl space-y-8 px-4 py-6 sm:px-6 sm:py-10">
      <PageHeader
        title="Thư viện giao diện"
        description="Màu, kiểu chữ và thành phần dùng chung của website."
        role="CAN_BO_DBCL"
        illustration={<RoleIllustration role="CAN_BO_DBCL" />}
      />

      <section aria-labelledby="palette-heading">
        <h2
          id="palette-heading"
          className="mb-4 text-xl font-bold text-app-ink"
        >
          Bảng màu
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {colors.map(([label, swatch, token]) => (
            <Card key={token} className="flex min-w-0 items-center gap-3 p-3">
              <span
                aria-hidden="true"
                className={`size-10 shrink-0 rounded-app-control border border-app-control ${swatch}`}
              />
              <div className="min-w-0">
                <p className="text-sm font-semibold text-app-ink">{label}</p>
                <code className="ui-wrap block text-xs text-app-muted">
                  {token}
                </code>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section aria-labelledby="type-heading">
        <h2 id="type-heading" className="mb-4 text-xl font-bold text-app-ink">
          Kiểu chữ
        </h2>
        <Card className="space-y-3 p-4 sm:p-5">
          <p className="ui-wrap text-3xl leading-tight font-bold text-app-ink">
            Khảo sát học phần
          </p>
          <p className="ui-wrap font-semibold text-app-text">
            Nguyễn Thị Thủy Tiên · Phòng Đào tạo
          </p>
          <p className="ui-wrap text-sm text-app-muted">
            Học kỳ II năm học 2025–2026
          </p>
          <p className="text-2xl font-bold text-app-primary tabular-nums">
            0123456789
          </p>
        </Card>
      </section>

      <section aria-labelledby="roles-heading">
        <h2 id="roles-heading" className="mb-4 text-xl font-bold text-app-ink">
          Vai trò và trạng thái
        </h2>
        <Card className="space-y-4 p-4 sm:p-5">
          <ul className="flex flex-wrap gap-2">
            {Object.keys(roleLabels).map((role) => (
              <li key={role}>
                <RoleBadge role={role} />
              </li>
            ))}
          </ul>
          <ul className="flex flex-wrap gap-2">
            <li>
              <StatusBadge>Chưa bắt đầu</StatusBadge>
            </li>
            <li>
              <StatusBadge tone="info">Đang xử lý</StatusBadge>
            </li>
            <li>
              <StatusBadge tone="success">Đã nộp</StatusBadge>
            </li>
            <li>
              <StatusBadge tone="warning">Sắp đến hạn</StatusBadge>
            </li>
            <li>
              <StatusBadge tone="danger">Quá hạn</StatusBadge>
            </li>
          </ul>
        </Card>
      </section>

      <section
        id="forms"
        aria-labelledby="forms-heading"
        className="scroll-mt-6"
      >
        <h2 id="forms-heading" className="mb-4 text-xl font-bold text-app-ink">
          Nút và ô nhập
        </h2>
        <Card className="space-y-5 p-4 sm:p-5">
          <div className="flex flex-wrap gap-3">
            <Button>
              <Save aria-hidden="true" className="size-4" /> Lưu thay đổi
            </Button>
            <Button variant="secondary">Xem báo cáo</Button>
            <Button variant="ghost">Xóa bộ lọc</Button>
            <Button variant="danger">Hủy đợt</Button>
            <Button disabled>Đã lưu</Button>
            <Button pending>Đang tải</Button>
          </div>
          <p className="text-sm text-app-muted">
            Dùng Tab để xem trạng thái focus và di chuột để xem trạng thái
            hover.
          </p>
          <div className="grid gap-4 md:grid-cols-3">
            <Field id="guide-course" label="Tên học phần">
              <input id="guide-course" className="ui-control ui-focus" />
            </Field>
            <Field id="guide-disabled" label="Học kỳ đã khóa">
              <input
                id="guide-disabled"
                className="ui-control ui-focus"
                value="Học kỳ II"
                disabled
                readOnly
              />
            </Field>
            <Field id="guide-error" label="Mã học phần">
              <input
                id="guide-error"
                className="ui-control ui-focus"
                aria-invalid="true"
                aria-describedby="guide-error-message"
              />
              <p
                id="guide-error-message"
                className="mt-1 text-sm text-app-danger"
              >
                Nhập mã học phần.
              </p>
            </Field>
          </div>
        </Card>
      </section>

      <section aria-labelledby="cards-heading">
        <h2 id="cards-heading" className="mb-4 text-xl font-bold text-app-ink">
          Thẻ và thông báo
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <ActionCard
            title="Làm phiếu khảo sát"
            description="Mở các phiếu đang nhận trả lời."
            href="#forms"
            icon={<ClipboardList />}
            count={3}
            detail="phiếu có thể nộp"
          />
          <StatCard label="Phiếu đã nộp" value="24" detail="Trong học kỳ này" />
          <EmptyState
            title="Chưa có phản hồi"
            action={<Button variant="secondary">Gửi phản hồi</Button>}
          >
            Phản hồi đã gửi sẽ xuất hiện ở đây.
          </EmptyState>
          <Card className="space-y-3 p-4">
            <div className="flex items-center gap-3">
              <Avatar name="Nguyễn Thị Thủy Tiên" />
              <p className="ui-wrap text-sm font-semibold text-app-ink">
                Nguyễn Thị Thủy Tiên
              </p>
            </div>
            <div role="status" className="space-y-2">
              <p className="text-sm text-app-muted">Đang tải danh sách</p>
              <Skeleton className="h-4 w-4/5" />
              <Skeleton className="h-4 w-3/5" />
            </div>
          </Card>
          <Alert tone="warning" title="Sắp đến hạn">
            Còn hai ngày để hoàn thành phiếu.
          </Alert>
          <Alert tone="danger" title="Không thể tải dữ liệu">
            Thử lại sau khi kiểm tra kết nối.
          </Alert>
          <Card className="flex items-center gap-3 p-4 text-sm text-app-muted sm:col-span-2">
            <Mail
              aria-hidden="true"
              className="size-5 shrink-0 text-app-primary"
            />
            Biểu tượng dùng cùng nhãn văn bản.
          </Card>
        </div>
      </section>
      <section aria-labelledby="illustrations-heading">
        <h2
          id="illustrations-heading"
          className="mb-4 text-xl font-bold text-app-ink"
        >
          Minh họa trạng thái
        </h2>
        <ul className="grid gap-4 md:grid-cols-2">
          {(
            Object.keys(statusIllustrations) as Array<
              keyof typeof statusIllustrations
            >
          ).map((kind) => (
            <li key={kind}>
              <Card className="p-4">
                <h3 className="font-semibold text-app-ink">
                  {statusIllustrations[kind]}
                </h3>
                <div className="mt-3 flex flex-wrap items-end gap-4">
                  <StatusIllustration kind={kind} className="w-10" />
                  <StatusIllustration kind={kind} className="w-18" />
                  <StatusIllustration kind={kind} className="w-28" />
                </div>
              </Card>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
