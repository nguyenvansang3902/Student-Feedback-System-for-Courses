import type { AppNavGroup } from "./navigation";

const aliasRoutes: Record<string, { section: string; label: string }> = {
  "chua-hoan-thanh": {
    section: "/ket-qua",
    label: "Sinh viên chưa hoàn thành",
  },
  "kiem-duyet": { section: "/ket-qua", label: "Kiểm duyệt góp ý" },
};

const routeLabels: Record<string, string> = {
  "/dot-khao-sat/moi": "Tạo đợt khảo sát",
  "/mau-phieu/moi": "Tạo mẫu phiếu",
  "/kien-nghi/gui": "Gửi kiến nghị rà soát",
  "/quan-tri/nguoi-dung/tao": "Thêm người dùng",
};

export function describeAppPath(
  pathname: string,
  groups: readonly AppNavGroup[],
) {
  const path = pathname.replace(/\/+$/, "") || "/";
  const alias = aliasRoutes[path.split("/")[1]];
  const section = alias?.section ?? path;
  const active = groups
    .flatMap((group) => group.items)
    .filter(({ href }) => section === href || section.startsWith(`${href}/`))
    .sort((left, right) => right.href.length - left.href.length)[0];

  const current =
    alias?.label ??
    routeLabels[path] ??
    (path.startsWith("/phan-hoi/chuyen/")
      ? "Tóm tắt hồ sơ chuyển Thanh tra"
      : undefined) ??
    (path.startsWith("/khao-sat/") && path.endsWith("/da-nop")
      ? "Xác nhận nộp phiếu"
      : undefined) ??
    (path.startsWith("/khao-sat/") ? "Phiếu khảo sát" : undefined) ??
    (path.startsWith("/mau-phieu/") && path.endsWith("/xem-truoc")
      ? "Xem trước mẫu phiếu"
      : undefined) ??
    (path === active?.href ? active.label : undefined) ??
    (path.startsWith("/khong-gian/") ? "Không gian theo vai trò" : "Chi tiết");
  return {
    active,
    current,
    isSection: path === active?.href,
    isAccount: path === "/tai-khoan",
  };
}
