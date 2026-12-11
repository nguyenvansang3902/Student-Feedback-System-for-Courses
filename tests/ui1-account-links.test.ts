import { describe, expect, it } from "vitest";
import { accountLinks } from "@/components/account/account-links";
import {
  getAppNavigation,
  getAppRole,
} from "@/components/app-shell/navigation";
import type { Role } from "@/generated/prisma/enums";
import type { AuthActor } from "@/server/auth/types";

const routesByRole: Record<Role, readonly string[]> = {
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

function fixture(role: Role, mfa = role === "ADMIN"): AuthActor {
  const scopeType =
    role === "TRUONG_KHOA"
      ? "FACULTY"
      : role === "TRUONG_BO_MON"
        ? "DEPARTMENT"
        : "GLOBAL";
  return {
    userId: "fixture-user",
    loginCode: "UI1-FIXTURE",
    email: "fixture@example.invalid",
    displayName: "Tài khoản kiểm thử",
    sessionId: "fixture-session",
    familyId: "fixture-family",
    roles: [role],
    assignments: [
      {
        role,
        scopeType,
        facultyId: scopeType === "FACULTY" ? "fixture-faculty" : null,
        departmentId: scopeType === "DEPARTMENT" ? "fixture-department" : null,
      },
    ],
    mustChangePassword: false,
    purpose: "FULL",
    mfa,
  };
}

describe("TC-UI-19 · thẻ trang chủ theo quyền", () => {
  it.each(Object.keys(routesByRole) as Role[])(
    "chọn tác vụ và chức năng cho %s",
    (role) => {
      const actor = fixture(role);
      const allowed = getAppNavigation(actor).flatMap(({ items }) => items);
      const { tasks, functions } = accountLinks(getAppRole(actor), allowed);
      expect(tasks.map(({ href }) => href)).toEqual(routesByRole[role]);
      const all = [...tasks, ...functions].map(({ href }) => href);
      expect(new Set(all).size).toBe(all.length);
      expect(all).not.toContain("/tai-khoan");
      if (role !== "ADMIN") expect(all).not.toContain("/quan-tri/nguoi-dung");
      if (role !== "SINH_VIEN") expect(all).not.toContain("/khao-sat");
      if (role === "ADMIN") expect(all).not.toContain("/thanh-tra");
    },
  );

  it("không hiển thị lối vào quản trị khi thiếu xác thực hai bước", () => {
    const actor = fixture("ADMIN", false);
    const allowed = getAppNavigation(actor).flatMap(({ items }) => items);
    const { tasks, functions } = accountLinks("ADMIN", allowed);
    expect(
      [...tasks, ...functions].some(({ href }) =>
        href.startsWith("/quan-tri/"),
      ),
    ).toBe(false);
  });
});
