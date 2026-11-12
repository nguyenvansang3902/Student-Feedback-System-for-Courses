import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { Role } from "../src/generated/prisma/enums";
import type { AuthActor } from "../src/server/auth/types";

const { db } = vi.hoisted(() => ({
  db: {
    $transaction: vi.fn(),
    $queryRaw: vi.fn(),
    $executeRaw: vi.fn(),
    userSession: { findUnique: vi.fn() },
    systemSetting: { findUnique: vi.fn() },
    department: { findFirst: vi.fn() },
    faculty: { findFirst: vi.fn() },
    surveyTask: { count: vi.fn(), findFirst: vi.fn() },
    feedback: { count: vi.fn() },
    improvementPlan: { count: vi.fn() },
    surveyCampaign: { count: vi.fn() },
    inspectionCase: { count: vi.fn() },
    auditLog: { create: vi.fn() },
  },
}));
vi.mock("../src/lib/db", () => ({ getDb: () => db }));

import { getAccountWorkSummary } from "../src/server/services/account-work-summary";

const now = new Date("2026-11-12T00:00:00Z");
const deadline = new Date("2026-11-13T00:00:00Z");
const departmentId = "fake-department";
const facultyId = "fake-faculty";
const activeFeedback = ["MOI", "DA_TIEP_NHAN", "DANG_XU_LY"];
const acceptingCampaign = {
  status: "DANG_MO",
  startsAt: { lte: now },
  endsAt: { gte: now },
  semester: { lockedAt: null },
};

function actor(...roles: Role[]): AuthActor {
  return {
    userId: "fake-account",
    sessionId: "fake-session",
    familyId: "fake-family",
    loginCode: "FAKE_LOGIN",
    displayName: "Tên giả",
    email: "person@example.invalid",
    roles,
    assignments: roles.map((role) => ({
      role,
      scopeType:
        role === "TRUONG_BO_MON"
          ? "DEPARTMENT"
          : role === "TRUONG_KHOA"
            ? "FACULTY"
            : "GLOBAL",
      departmentId: role === "TRUONG_BO_MON" ? departmentId : null,
      facultyId: role === "TRUONG_KHOA" ? facultyId : null,
    })),
    purpose: "FULL",
    mustChangePassword: false,
    mfa: true,
  };
}

function sessionFor(current: AuthActor) {
  return {
    userId: current.userId,
    familyId: current.familyId,
    revokedAt: null as Date | null,
    expiresAt: new Date(now.getTime() + 60_000),
    purpose: "FULL",
    mfaVerifiedAt: now,
    user: {
      status: "ACTIVE",
      mustChangePassword: false,
      loginCode: current.loginCode,
      displayName: current.displayName,
      email: current.email,
      roles: current.assignments,
    },
  };
}

beforeEach(() => {
  vi.resetAllMocks();
  vi.useFakeTimers();
  vi.setSystemTime(now);
  db.$transaction.mockImplementation((callback) => callback(db));
  db.$queryRaw.mockResolvedValue([{ key: "ADMIN_MUTATION_LOCK" }]);
  db.systemSetting.findUnique.mockResolvedValue(null);
  db.department.findFirst.mockResolvedValue({ id: departmentId });
  db.faculty.findFirst.mockResolvedValue({ id: facultyId });
  db.surveyTask.count.mockResolvedValue(0);
  db.surveyTask.findFirst.mockResolvedValue(null);
  db.feedback.count.mockResolvedValue(0);
  db.improvementPlan.count.mockResolvedValue(0);
  db.surveyCampaign.count.mockResolvedValue(0);
  db.inspectionCase.count.mockResolvedValue(0);
});

afterEach(() => {
  vi.useRealTimers();
});

describe("UI-1 E2 — số liệu theo quyền trên trang tài khoản", () => {
  it("E2-01 và E2-02 chỉ đếm nhiệm vụ có thể nộp và phản hồi còn xử lý của sinh viên", async () => {
    const student = actor("SINH_VIEN");
    db.userSession.findUnique.mockResolvedValue(sessionFor(student));
    db.surveyTask.count.mockResolvedValue(3);
    db.surveyTask.findFirst.mockResolvedValue({
      cohort: { campaign: { endsAt: deadline } },
    });
    db.feedback.count.mockResolvedValue(2);

    await expect(getAccountWorkSummary(student)).resolves.toEqual({
      surveys: { count: 3, nextDeadline: deadline },
      studentFeedback: 2,
    });
    const where = {
      studentId: student.userId,
      status: "PENDING",
      cohort: { campaign: acceptingCampaign },
    };
    expect(db.surveyTask.count).toHaveBeenCalledExactlyOnceWith({ where });
    expect(db.surveyTask.findFirst).toHaveBeenCalledExactlyOnceWith({
      where,
      select: {
        cohort: { select: { campaign: { select: { endsAt: true } } } },
      },
      orderBy: { cohort: { campaign: { endsAt: "asc" } } },
    });
    expect(db.feedback.count).toHaveBeenCalledExactlyOnceWith({
      where: { authorId: student.userId, status: { in: activeFeedback } },
    });
    expect(db.improvementPlan.count).not.toHaveBeenCalled();
    expect(db.surveyCampaign.count).not.toHaveBeenCalled();
    expect(db.inspectionCase.count).not.toHaveBeenCalled();
  });

  it("E2-03 chỉ đếm giải trình đang chờ của đúng giảng viên còn được phân công", async () => {
    const teacher = actor("GIANG_VIEN", "LANH_DAO");
    db.userSession.findUnique.mockResolvedValue(sessionFor(teacher));
    db.improvementPlan.count.mockResolvedValue(4);

    await expect(getAccountWorkSummary(teacher)).resolves.toEqual({
      improvements: 4,
      feedbackQueues: { GIANG_VIEN: 0 },
    });
    expect(db.improvementPlan.count).toHaveBeenCalledExactlyOnceWith({
      where: {
        AND: [
          {
            teacherId: teacher.userId,
            cohort: {
              section: { teaching: { some: { teacherId: teacher.userId } } },
            },
          },
          {
            cohort: { campaign: { status: { in: ["DA_CONG_BO", "LUU_TRU"] } } },
          },
        ],
        status: { in: ["CAN_GIAI_TRINH", "CAN_BO_SUNG"] },
      },
    });
  });

  it("E2-04 đếm hàng đợi riêng theo vai trò, không mở rộng quyền của các gán khác", async () => {
    const staff = actor(
      "GIANG_VIEN",
      "CAN_BO_DBCL",
      "PHONG_DAO_TAO",
      "PHONG_KHAO_THI",
      "TRUONG_KHOA",
    );
    db.userSession.findUnique.mockResolvedValue(sessionFor(staff));
    db.feedback.count
      .mockResolvedValueOnce(2)
      .mockResolvedValueOnce(4)
      .mockResolvedValueOnce(3)
      .mockResolvedValueOnce(1);

    await expect(getAccountWorkSummary(staff)).resolves.toMatchObject({
      feedbackQueues: {
        GIANG_VIEN: 2,
        CAN_BO_DBCL: 4,
        PHONG_DAO_TAO: 3,
        PHONG_KHAO_THI: 1,
      },
    });
    const roles = [
      "GIANG_VIEN",
      "CAN_BO_DBCL",
      "PHONG_DAO_TAO",
      "PHONG_KHAO_THI",
    ];
    expect(db.feedback.count).toHaveBeenCalledTimes(roles.length);
    roles.forEach((role, index) => {
      expect(db.feedback.count).toHaveBeenNthCalledWith(index + 1, {
        where: {
          OR: [
            {
              recipients: {
                some: {
                  userId: staff.userId,
                  isActive: true,
                  OR: [{ accessRole: role }, { accessRole: null }],
                },
              },
              category: { not: "KHIEU_NAI_NGHIEM_TRONG" },
              OR: [
                { inspectionCase: { is: null } },
                { inspectionCase: { is: { status: "CHUYEN_LAI" } } },
              ],
              ...(role === "GIANG_VIEN" && {
                section: { teaching: { some: { teacherId: staff.userId } } },
              }),
            },
          ],
          status: { in: activeFeedback },
        },
      });
    });
  });

  it("E2-05 và E2-06 áp dụng quyền, thời hạn và khóa sổ", async () => {
    const officer = actor("CAN_BO_DBCL", "PHONG_DAO_TAO");
    db.userSession.findUnique.mockResolvedValue(sessionFor(officer));
    db.surveyCampaign.count.mockResolvedValueOnce(2).mockResolvedValueOnce(1);

    await expect(getAccountWorkSummary(officer)).resolves.toEqual({
      feedbackQueues: { CAN_BO_DBCL: 0, PHONG_DAO_TAO: 0 },
      openCampaigns: 2,
      campaignsAwaitingData: 1,
    });
    expect(db.surveyCampaign.count).toHaveBeenNthCalledWith(1, {
      where: acceptingCampaign,
    });
    expect(db.surveyCampaign.count).toHaveBeenNthCalledWith(2, {
      where: {
        status: "CHO_XAC_NHAN_DL",
        endsAt: { gt: now },
        semester: { lockedAt: null },
      },
    });
  });

  it("E2-07 đếm hồ sơ được giao, loại xung đột và tính hạn trên cùng tập hồ sơ", async () => {
    const inspector = actor("THANH_TRA", "TRUONG_BO_MON", "TRUONG_KHOA");
    db.userSession.findUnique.mockResolvedValue(sessionFor(inspector));
    db.inspectionCase.count.mockResolvedValueOnce(5).mockResolvedValueOnce(2);

    await expect(getAccountWorkSummary(inspector)).resolves.toEqual({
      inspectionCases: { assigned: 5, overdue: 2 },
    });
    const where = {
      assigneeId: inspector.userId,
      status: { notIn: ["DONG", "TU_CHOI", "CHUYEN_LAI"] },
      section: {
        NOT: [
          { teaching: { some: { teacherId: inspector.userId } } },
          { course: { departmentId: { in: [departmentId] } } },
          { course: { department: { facultyId: { in: [facultyId] } } } },
        ],
      },
    };
    expect(db.inspectionCase.count).toHaveBeenNthCalledWith(1, { where });
    expect(db.inspectionCase.count).toHaveBeenNthCalledWith(2, {
      where: {
        ...where,
        OR: [
          { acceptedAt: null, acceptDueAt: { lt: now } },
          { completeDueAt: { lt: now } },
        ],
      },
    });
    expect(db.auditLog.create).not.toHaveBeenCalled();
  });

  it("dùng quyền mới nhất và không ghi dữ liệu ngay cả khi chưa có hàng khóa", async () => {
    const original = actor(
      "SINH_VIEN",
      "GIANG_VIEN",
      "THANH_TRA",
      "CAN_BO_DBCL",
    );
    db.userSession.findUnique.mockResolvedValue(sessionFor(actor("LANH_DAO")));
    db.$queryRaw.mockResolvedValue([]);

    await expect(getAccountWorkSummary(original)).resolves.toEqual({});
    expect(db.$queryRaw.mock.invocationCallOrder[0]).toBeLessThan(
      db.userSession.findUnique.mock.invocationCallOrder[0],
    );
    expect(db.$transaction).toHaveBeenCalledWith(
      expect.any(Function),
      expect.objectContaining({ isolationLevel: "RepeatableRead" }),
    );
    expect(db.$executeRaw).not.toHaveBeenCalled();
    expect(db.surveyTask.count).not.toHaveBeenCalled();
    expect(db.feedback.count).not.toHaveBeenCalled();
    expect(db.improvementPlan.count).not.toHaveBeenCalled();
    expect(db.surveyCampaign.count).not.toHaveBeenCalled();
    expect(db.inspectionCase.count).not.toHaveBeenCalled();
  });

  it("giữ các luật loại trừ trên tài khoản kiêm quyền", async () => {
    const mixedAdmin = actor("ADMIN", "GIANG_VIEN", "THANH_TRA");
    db.userSession.findUnique.mockResolvedValue(sessionFor(mixedAdmin));
    await expect(getAccountWorkSummary(mixedAdmin)).resolves.toEqual({});

    const mixedInspector = actor("THANH_TRA", "CAN_BO_DBCL");
    db.userSession.findUnique.mockResolvedValue(sessionFor(mixedInspector));
    await expect(getAccountWorkSummary(mixedInspector)).resolves.toEqual({
      feedbackQueues: { CAN_BO_DBCL: 0 },
      openCampaigns: 0,
    });
    expect(db.inspectionCase.count).not.toHaveBeenCalled();
  });

  it("từ chối phiên không đủ quyền hoặc đã bị thu hồi trước khi đọc số liệu", async () => {
    const student = actor("SINH_VIEN");
    await expect(
      getAccountWorkSummary({ ...student, purpose: "MFA_VERIFY" }),
    ).rejects.toMatchObject({ code: "FORBIDDEN" });
    expect(db.$transaction).not.toHaveBeenCalled();

    db.userSession.findUnique.mockResolvedValue({
      ...sessionFor(student),
      revokedAt: now,
    });
    await expect(getAccountWorkSummary(student)).rejects.toMatchObject({
      code: "INVALID_SESSION",
    });
    expect(db.surveyTask.count).not.toHaveBeenCalled();
    expect(db.feedback.count).not.toHaveBeenCalled();
  });
});
