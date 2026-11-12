import type { Role } from "@/generated/prisma/enums";

export const accountTaskPaths: Record<Role, readonly string[]> = {
  SINH_VIEN: ["/khao-sat", "/phan-hoi"],
  GIANG_VIEN: ["/phan-hoi", "/giai-trinh", "/ket-qua"],
  TRUONG_BO_MON: ["/giai-trinh", "/ket-qua", "/kien-nghi", "/phan-hoi"],
  TRUONG_KHOA: ["/ket-qua", "/giai-trinh", "/phan-hoi", "/bao-cao"],
  CAN_BO_DBCL: ["/dot-khao-sat", "/mau-phieu", "/phan-hoi"],
  LANH_DAO: ["/dot-khao-sat", "/bao-cao", "/ket-qua", "/phan-hoi"],
  PHONG_DAO_TAO: ["/dot-khao-sat", "/danh-muc/nhap-lieu", "/phan-hoi"],
  PHONG_KHAO_THI: ["/phan-hoi", "/ket-qua", "/kien-nghi"],
  THANH_TRA: ["/thanh-tra", "/thanh-tra/bat-thuong", "/phan-hoi"],
  ADMIN: [
    "/quan-tri/nguoi-dung",
    "/quan-tri/nhat-ky",
    "/quan-tri/chinh-sach-mfa",
  ],
};

export function accountLinks<T extends { href: string }>(
  role: Role | undefined,
  permittedLinks: readonly T[],
) {
  const byHref = new Map<string, T>();
  for (const link of permittedLinks) {
    if (link.href !== "/tai-khoan" && !byHref.has(link.href)) {
      byHref.set(link.href, link);
    }
  }
  const tasks = (role ? accountTaskPaths[role] : []).flatMap((href) => {
    const link = byHref.get(href);
    if (!link) return [];
    byHref.delete(href);
    return [link];
  });

  return { tasks, functions: [...byHref.values()] };
}
