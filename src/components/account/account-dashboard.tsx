import {
  Bell,
  BookOpen,
  ChartColumn,
  ClipboardCheck,
  ClipboardList,
  Database,
  FileCheck,
  FileText,
  FolderLock,
  History,
  LayoutGrid,
  ListChecks,
  MessageSquare,
  NotebookPen,
  Settings,
  ShieldCheck,
  Users,
} from "lucide-react";
import Link from "next/link";
import {
  getAppNavigation,
  getAppRole,
} from "@/components/app-shell/navigation";
import { accountCodeLabel, roleLabels } from "@/components/auth/destination";
import {
  ActionCard,
  RoleAvatar,
  buttonClass,
  Card,
  PageHeader,
  RoleBadge,
  StatusBadge,
} from "@/components/design/primitives";
import type { Role } from "@/generated/prisma/enums";
import type { AuthActor } from "@/server/auth/types";
import type { getAccountWorkSummary } from "@/server/services/account-work-summary";
import type { getMfaStatus } from "@/server/services/mfa";
import { EditorialHeader } from "../design/editorial-header";
import { accountLinks } from "./account-links";

type WorkSummary = Awaited<ReturnType<typeof getAccountWorkSummary>>;
type AppNavItem = ReturnType<typeof getAppNavigation>[number]["items"][number];

const roleOverview = {
  SINH_VIEN: [
    "Khảo sát và phản hồi",
    "Mở phiếu theo lớp học phần và theo dõi phản hồi đã gửi.",
  ],
  GIANG_VIEN: [
    "Giảng dạy và cải tiến",
    "Xử lý phản hồi của lớp, theo dõi kết quả khảo sát và các việc cần giải trình.",
  ],
  TRUONG_BO_MON: [
    "Điều hành bộ môn",
    "Theo dõi giải trình, kết quả môn học và kiến nghị trong phạm vi bộ môn.",
  ],
  TRUONG_KHOA: [
    "Tổng quan khoa",
    "Xem kết quả khảo sát và tiến độ cải tiến của các bộ môn trong khoa.",
  ],
  CAN_BO_DBCL: [
    "Điều phối khảo sát",
    "Quản lý đợt khảo sát, mẫu phiếu và hàng đợi phản hồi.",
  ],
  LANH_DAO: [
    "Tổng quan điều hành",
    "Phê duyệt đợt khảo sát và theo dõi kết quả đào tạo.",
  ],
  PHONG_DAO_TAO: [
    "Điều phối đào tạo",
    "Xác nhận dữ liệu đợt khảo sát và cập nhật danh mục đào tạo.",
  ],
  PHONG_KHAO_THI: [
    "Kiểm tra và đánh giá",
    "Theo dõi phản hồi, kết quả đánh giá gộp và kiến nghị rà soát.",
  ],
  THANH_TRA: [
    "Hồ sơ thanh tra",
    "Theo dõi hồ sơ được giao, cảnh báo khảo sát và phản hồi cần rà soát.",
  ],
  ADMIN: [
    "Quản trị hệ thống",
    "Quản lý tài khoản, nhật ký kiểm toán và chính sách xác thực.",
  ],
} satisfies Record<Role, [string, string]>;

const functionDetails = {
  "/khao-sat": {
    title: "Làm phiếu khảo sát",
    description: "Mở phiếu của các lớp học phần đã đăng ký.",
    icon: ClipboardList,
  },
  "/phan-hoi": {
    title: "Xử lý phản hồi",
    description: "Xem phản hồi trong phạm vi được phân công.",
    icon: MessageSquare,
  },
  "/phan-hoi/gui": {
    title: "Gửi phản hồi",
    description: "Chọn lớp học phần và nội dung cần phản hồi.",
    icon: MessageSquare,
  },
  "/giai-trinh": {
    title: "Xem việc giải trình",
    description: "Theo dõi yêu cầu và tiến độ giải trình.",
    icon: NotebookPen,
  },
  "/ket-qua": {
    title: "Xem kết quả khảo sát",
    description: "Tra cứu kết quả theo lớp học phần và quyền truy cập.",
    icon: ChartColumn,
  },
  "/kien-nghi": {
    title: "Xem kiến nghị rà soát",
    description: "Theo dõi kiến nghị và phản hồi của đơn vị liên quan.",
    icon: FileCheck,
  },
  "/dot-khao-sat": {
    title: "Theo dõi đợt khảo sát",
    description: "Mở danh sách đợt và kiểm tra trạng thái.",
    icon: ClipboardCheck,
  },
  "/mau-phieu": {
    title: "Quản lý mẫu phiếu",
    description: "Mở mẫu câu hỏi và phiên bản khảo sát.",
    icon: FileText,
  },
  "/bao-cao": {
    title: "Xem báo cáo",
    description: "Lọc và xem số liệu tổng hợp trong phạm vi được cấp.",
    icon: ChartColumn,
  },
  "/bao-cao/cau-hinh": {
    title: "Cấu hình báo cáo",
    description: "Xem và cập nhật các thiết lập báo cáo.",
    icon: Settings,
  },
  "/danh-muc/nhap-lieu": {
    title: "Nhập dữ liệu đào tạo",
    description: "Nhập danh mục theo mẫu và xem kết quả kiểm tra.",
    icon: Database,
  },
  "/thanh-tra": {
    title: "Theo dõi hồ sơ Thanh tra",
    description: "Mở hồ sơ và kiểm tra tiến độ xử lý theo quyền.",
    icon: FolderLock,
  },
  "/thanh-tra/bat-thuong": {
    title: "Xem cảnh báo khảo sát",
    description: "Xem các cảnh báo cần rà soát.",
    icon: ListChecks,
  },
  "/quan-tri/nguoi-dung": {
    title: "Quản lý người dùng",
    description: "Tra cứu tài khoản, trạng thái và vai trò.",
    icon: Users,
  },
  "/quan-tri/nhat-ky": {
    title: "Xem nhật ký kiểm toán",
    description: "Tra cứu các thao tác đã ghi nhận.",
    icon: History,
  },
  "/quan-tri/chinh-sach-mfa": {
    title: "Quản lý xác thực hai bước",
    description: "Xem chính sách bảo mật theo vai trò.",
    icon: ShieldCheck,
  },
  "/thong-bao": {
    title: "Xem thông báo",
    description: "Theo dõi cập nhật từ các công việc đã được giao.",
    icon: Bell,
  },
} as const;

const shortDate = new Intl.DateTimeFormat("vi-VN", {
  timeZone: "Asia/Ho_Chi_Minh",
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
});
const numberFormat = new Intl.NumberFormat("vi-VN");

function cardDetails(link: AppNavItem, role: Role | undefined) {
  if (link.id === "workspace") {
    return {
      title: "Xem lớp học phần",
      description: "Tra cứu các lớp trong phạm vi được phân công.",
      icon: BookOpen,
    };
  }
  if (role === "SINH_VIEN" && link.href === "/phan-hoi") {
    return {
      title: "Theo dõi phản hồi",
      description: "Xem trạng thái các phản hồi đã gửi.",
      icon: MessageSquare,
    };
  }
  if (role === "PHONG_KHAO_THI" && link.href === "/ket-qua") {
    return {
      title: "Xem kết quả đánh giá gộp",
      description:
        "Mở kết quả nhóm kiểm tra, đánh giá trong phạm vi được phép.",
      icon: ChartColumn,
    };
  }
  if (role === "PHONG_DAO_TAO" && link.href === "/dot-khao-sat") {
    return {
      title: "Xác nhận dữ liệu đợt khảo sát",
      description: "Xem các đợt chờ xác nhận danh sách khảo sát.",
      icon: ClipboardCheck,
    };
  }
  if (
    link.href.startsWith("/danh-muc/") &&
    link.href !== "/danh-muc/nhap-lieu"
  ) {
    return {
      title: `Xem ${link.label.toLocaleLowerCase("vi")}`,
      description: "Tra cứu dữ liệu theo quyền được cấp.",
      icon: Database,
    };
  }
  return (
    functionDetails[link.href as keyof typeof functionDetails] ?? {
      title: `Mở ${link.label.toLocaleLowerCase("vi")}`,
      description: "Truy cập theo quyền của tài khoản.",
      icon: LayoutGrid,
    }
  );
}

function taskMetric(
  href: string,
  role: Role | undefined,
  summary: WorkSummary,
) {
  if (href === "/khao-sat" && role === "SINH_VIEN" && summary.surveys) {
    return {
      count: summary.surveys.count,
      detail: summary.surveys.nextDeadline
        ? `Phiếu có thể nộp · Hạn gần nhất ${shortDate.format(summary.surveys.nextDeadline)}`
        : "Phiếu có thể nộp",
    };
  }
  if (href === "/phan-hoi" && role === "SINH_VIEN") {
    return { count: summary.studentFeedback, detail: "Phản hồi đang xử lý" };
  }
  if (
    href === "/phan-hoi" &&
    (role === "GIANG_VIEN" ||
      role === "CAN_BO_DBCL" ||
      role === "PHONG_DAO_TAO" ||
      role === "PHONG_KHAO_THI")
  ) {
    return {
      count: summary.feedbackQueues?.[role],
      detail: "Phản hồi cần xử lý",
    };
  }
  if (href === "/giai-trinh" && role === "GIANG_VIEN") {
    return {
      count: summary.improvements,
      detail: "Việc cần giải trình hoặc bổ sung",
    };
  }
  if (href === "/dot-khao-sat" && role === "CAN_BO_DBCL") {
    return { count: summary.openCampaigns, detail: "Đợt đang nhận phiếu" };
  }
  if (href === "/dot-khao-sat" && role === "PHONG_DAO_TAO") {
    return { count: summary.campaignsAwaitingData, detail: "Đợt chờ xác nhận" };
  }
  if (
    href === "/thanh-tra" &&
    role === "THANH_TRA" &&
    summary.inspectionCases
  ) {
    return {
      count: summary.inspectionCases.assigned,
      detail: `Hồ sơ được giao · ${numberFormat.format(summary.inspectionCases.overdue)} quá hạn`,
    };
  }
  return {};
}

export function AccountDashboard({
  actor,
  mfaStatus,
  summary,
}: {
  actor: AuthActor;
  mfaStatus: Awaited<ReturnType<typeof getMfaStatus>>;
  summary: WorkSummary;
}) {
  const role = getAppRole(actor);
  const { tasks, functions } = accountLinks(
    role,
    getAppNavigation(actor).flatMap(({ items }) => items),
  );
  const [primaryTask, ...taskCards] = tasks;
  const primaryMetric = primaryTask
    ? taskMetric(primaryTask.href, role, summary)
    : {};
  const displayPersonalName =
    !/^(?:Tài khoản minh họa(?:\s|$)|Quản trị dự án$)/iu.test(
      actor.displayName,
    );
  const scope = actor.assignments
    ?.filter((entry) => entry.role === role)
    .map(({ scopeType }) =>
      scopeType === "FACULTY"
        ? "Theo khoa"
        : scopeType === "DEPARTMENT"
          ? "Theo bộ môn"
          : null,
    )
    .filter((label) => label !== null);
  const scopeLabel = [...new Set(scope)].join(" · ");

  return (
    <div className="dashboard-work grid min-w-0 gap-6">
      {role ? (
        <EditorialHeader
          label={[roleLabels[role], scopeLabel].filter(Boolean).join(" · ")}
          title={roleOverview[role][0]}
          description={roleOverview[role][1]}
          actions={
            primaryTask && (
              <>
                <Link href={primaryTask.href} className={buttonClass()}>
                  {role === "LANH_DAO" && primaryTask.href === "/dot-khao-sat"
                    ? "Xem đợt khảo sát để phê duyệt"
                    : cardDetails(primaryTask, role).title}
                </Link>
                {primaryMetric.count !== undefined && (
                  <span className="editorial-task-count">
                    <strong>{numberFormat.format(primaryMetric.count)}</strong>{" "}
                    · {primaryMetric.detail}
                  </span>
                )}
              </>
            )
          }
        />
      ) : (
        <PageHeader title="Tổng quan tài khoản" />
      )}

      <div className="grid min-w-0 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(16.5rem,19rem)]">
        <div className="min-w-0 space-y-7">
          {taskCards.length > 0 && (
            <section aria-labelledby="account-tasks-title">
              <h2
                id="account-tasks-title"
                className="mb-3 text-xl font-bold text-app-ink"
              >
                Việc cần làm
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {taskCards.map((link) => {
                  const { icon: Icon, ...details } = cardDetails(link, role);
                  const metric = taskMetric(link.href, role, summary);
                  return (
                    <ActionCard
                      key={link.href}
                      href={link.href}
                      {...details}
                      icon={<Icon className="size-5" aria-hidden="true" />}
                      count={metric.count}
                      detail={
                        metric.count === undefined ? undefined : metric.detail
                      }
                    />
                  );
                })}
              </div>
            </section>
          )}
          {functions.length > 0 && (
            <section aria-labelledby="account-functions-title">
              <h2
                id="account-functions-title"
                className="mb-3 text-xl font-bold text-app-ink"
              >
                Chức năng
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {functions.map((link) => {
                  const { icon: Icon, ...details } = cardDetails(link, role);
                  return (
                    <ActionCard
                      key={link.href}
                      href={link.href}
                      {...details}
                      icon={<Icon className="size-5" aria-hidden="true" />}
                    />
                  );
                })}
              </div>
            </section>
          )}
        </div>
        <aside aria-labelledby="account-security-title" className="min-w-0">
          <Card className="p-5">
            <h2
              id="account-security-title"
              className="text-base font-bold text-app-ink"
            >
              Tài khoản và bảo mật
            </h2>
            <div className="mt-4 flex items-start gap-3">
              <RoleAvatar role={role} />
              <div className="min-w-0">
                <p className="ui-wrap font-semibold text-app-ink">
                  {displayPersonalName
                    ? actor.displayName
                    : role
                      ? roleLabels[role]
                      : "Tài khoản"}
                </p>
              </div>
            </div>
            <dl className="mt-5 space-y-3 border-y border-app-line py-4 text-sm">
              <div>
                <dt className="text-xs font-medium text-app-muted">
                  {accountCodeLabel(actor.roles)}
                </dt>
                <dd className="ui-wrap mt-1 font-semibold text-app-ink">
                  {actor.loginCode}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-app-muted">Email</dt>
                <dd className="ui-wrap mt-1 text-app-text">{actor.email}</dd>
              </div>
              {actor.roles.length > 1 && (
                <div>
                  <dt className="mb-2 text-xs font-medium text-app-muted">
                    Vai trò được cấp
                  </dt>
                  <dd className="flex flex-wrap gap-1.5">
                    {actor.roles.map((assignedRole) => (
                      <RoleBadge key={assignedRole} role={assignedRole} />
                    ))}
                  </dd>
                </div>
              )}
              <div>
                <dt className="mb-2 text-xs font-medium text-app-muted">
                  Xác thực hai bước
                </dt>
                <dd>
                  <StatusBadge tone={mfaStatus.enabled ? "success" : "neutral"}>
                    {mfaStatus.enabled ? "Đang bật" : "Chưa bật"}
                  </StatusBadge>
                  {mfaStatus.enabled && (
                    <p className="mt-2 text-xs text-app-muted">
                      Mã 6 chữ số đổi mỗi{" "}
                      {mfaStatus.periodSeconds === 60 ? 60 : 30} giây.
                    </p>
                  )}
                </dd>
              </div>
            </dl>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link
                href="/doi-mat-khau"
                className={buttonClass({ variant: "secondary", size: "sm" })}
              >
                Đổi mật khẩu
              </Link>
              {mfaStatus.enabled &&
                mfaStatus.periodSeconds === 30 &&
                actor.mfa && (
                  <Link
                    href="/bao-mat/chu-ky"
                    className={buttonClass({ size: "sm" })}
                  >
                    Chuyển mã xác minh sang 60 giây
                  </Link>
                )}
            </div>
          </Card>
        </aside>
      </div>
    </div>
  );
}
