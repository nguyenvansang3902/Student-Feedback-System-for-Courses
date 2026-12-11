import type { Role } from "@/generated/prisma/enums";
import type { AuthActor } from "@/server/auth/types";
import { actorGrants, can } from "@/server/policies/can";
import {
  catalogLabels,
  catalogPaths,
  type CatalogEntity,
} from "@/components/catalog/types";

export interface AppNavItem {
  id: string;
  href: string;
  label: string;
}

export interface AppNavGroup {
  id: string;
  label: string;
  items: AppNavItem[];
}

const roleOrder: readonly Role[] = [
  "ADMIN",
  "THANH_TRA",
  "PHONG_DAO_TAO",
  "PHONG_KHAO_THI",
  "CAN_BO_DBCL",
  "LANH_DAO",
  "TRUONG_KHOA",
  "TRUONG_BO_MON",
  "GIANG_VIEN",
  "SINH_VIEN",
];

export function getAppRole(actor: AuthActor): Role | undefined {
  const roles = new Set(actorGrants(actor).map((grant) => grant.role));
  return roleOrder.find((role) => roles.has(role));
}

function item(
  id: string,
  href: string,
  label: string,
  available: boolean,
): AppNavItem | null {
  return available ? { id, href, label } : null;
}

function group(
  id: string,
  label: string,
  items: (AppNavItem | null)[],
): AppNavGroup {
  return { id, label, items: items.filter((link) => link !== null) };
}

export function getAppNavigation(
  actor: AuthActor,
  role = getAppRole(actor),
): AppNavGroup[] {
  const administrativeSettings = can(actor, "campaign-settings:write");
  const catalogEntities = Object.keys(catalogPaths) as CatalogEntity[];
  const workspace =
    role && role !== "ADMIN" && can(actor, "workspace:view", { role })
      ? item(
          "workspace",
          `/khong-gian/${role}`,
          "Xem lớp học phần",
          can(actor, "sections:list"),
        )
      : null;
  return [
    group("home", "Tổng quan", [
      item(
        "account",
        "/tai-khoan",
        "Tổng quan tài khoản",
        can(actor, "workspace:view"),
      ),
      item(
        "notifications",
        "/thong-bao",
        "Thông báo",
        can(actor, "notifications:list"),
      ),
      workspace,
    ]),
    group("survey", "Khảo sát", [
      item(
        "surveys",
        "/khao-sat",
        "Khảo sát của tôi",
        can(actor, "student-surveys:list"),
      ),
      item(
        "campaigns",
        "/dot-khao-sat",
        "Đợt khảo sát",
        can(actor, "campaigns:list"),
      ),
      item(
        "templates",
        "/mau-phieu",
        "Mẫu phiếu khảo sát",
        can(actor, "templates:list"),
      ),
      item(
        "results",
        "/ket-qua",
        "Kết quả khảo sát",
        can(actor, "results:read") ||
          can(actor, "results:assessment") ||
          can(actor, "results:incomplete"),
      ),
      item("reports", "/bao-cao", "Báo cáo", can(actor, "reports:read")),
    ]),
    group("feedback", "Phản hồi và cải tiến", [
      item(
        "feedback",
        "/phan-hoi",
        can(actor, "feedback:create")
          ? "Phản hồi của tôi"
          : "Hàng đợi phản hồi",
        can(actor, "feedback:list"),
      ),
      item(
        "feedback-create",
        "/phan-hoi/gui",
        "Gửi phản hồi",
        can(actor, "feedback:create"),
      ),
      item(
        "improvements",
        "/giai-trinh",
        "Giải trình cải tiến",
        can(actor, "improvements:list"),
      ),
      item(
        "recommendations",
        "/kien-nghi",
        "Kiến nghị rà soát",
        can(actor, "exam-recommendations:list"),
      ),
      item(
        "inspection",
        "/thanh-tra",
        "Hồ sơ Thanh tra",
        can(actor, "inspection:list"),
      ),
      item(
        "anomalies",
        "/thanh-tra/bat-thuong",
        "Cảnh báo khảo sát",
        can(actor, "anomalies:list"),
      ),
    ]),
    group("catalog", "Danh mục đào tạo", [
      ...catalogEntities.map((entity) =>
        item(
          `catalog-${entity}`,
          `/danh-muc/${catalogPaths[entity]}`,
          catalogLabels[entity],
          can(actor, "catalog:list", { catalogEntity: entity }),
        ),
      ),
      item(
        "imports",
        "/danh-muc/nhap-lieu",
        "Nhập từ Excel / CSV",
        can(actor, "imports:manage"),
      ),
    ]),
    group("administration", "Quản trị hệ thống", [
      item(
        "users",
        "/quan-tri/nguoi-dung",
        "Người dùng",
        can(actor, "users:list"),
      ),
      item(
        "audit",
        "/quan-tri/nhat-ky",
        "Nhật ký kiểm toán",
        can(actor, "audit:list"),
      ),
      item(
        "mfa-policy",
        "/quan-tri/chinh-sach-mfa",
        "Chính sách hai bước",
        can(actor, "mfa-policy:read"),
      ),
      item(
        "survey-threshold",
        "/quan-tri/cau-hinh-khao-sat",
        "Ngưỡng khảo sát",
        administrativeSettings,
      ),
      item(
        "results-settings",
        "/quan-tri/cau-hinh-ket-qua",
        "Cấu hình kết quả và kiểm duyệt",
        can(actor, "users:list"),
      ),
    ]),
    group("settings", "Cấu hình nghiệp vụ", [
      item(
        "feedback-settings",
        "/phan-hoi/cau-hinh",
        "Cấu hình phản hồi",
        can(actor, "feedback-settings:read"),
      ),
      item(
        "anomaly-settings",
        "/phan-hoi/cau-hinh/bat-thuong",
        "Ngưỡng bất thường",
        can(actor, "anomalies:settings:read"),
      ),
      item(
        "report-settings",
        "/bao-cao/cau-hinh",
        "Cấu hình báo cáo",
        can(actor, "reports:settings:read"),
      ),
    ]),
  ].filter((section) => section.items.length > 0);
}
