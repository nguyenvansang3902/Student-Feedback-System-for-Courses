import { seedWeek11WorkflowData } from "./week11-demo-seed";
import { seedWeek12AnomalyData } from "./week12-demo-seed";
import { createHash } from "node:crypto";
import { fakerVI } from "@faker-js/faker";
import { compare, hash } from "bcryptjs";
import { getDb } from "../../lib/db";
import { getAuthConfig } from "../../lib/env";
import type { Role, ScopeType } from "../../generated/prisma/enums";
import { authorizeConsole, type ServerConsoleActor } from "../policies/console";
import { lockAdminMutations } from "./access";
import { seedDemoSurveyData } from "./demo-survey-seed";
import { seedDefaultTemplate } from "./seed-template-default";
import { seedWeek7ReadinessData } from "./week7-demo-seed";
import { seedWeek9ResultsData } from "./week9-demo-seed";
import { seedWeek10FeedbackData } from "./week10-demo-seed";
import { seedUiDSurveyData } from "./ui-d-survey-seed";
import { seedUiDFeedbackData } from "./ui-d-feedback-seed";
import { demoRoleLoginCodes, demoRolePassword } from "./demo-login-codes";

export const demoSizes = {
  small: {
    departments: 8,
    courses: 12,
    sections: 12,
    teachers: 8,
    students: 60,
  },
  medium: {
    departments: 8,
    courses: 40,
    sections: 120,
    teachers: 60,
    students: 1500,
  },
  large: {
    departments: 8,
    courses: 80,
    sections: 240,
    teachers: 120,
    students: 3000,
  },
} as const;
export type DemoSize = keyof typeof demoSizes;
export function demoId(key: string): string {
  const hex = createHash("sha256").update(`sfs-demo-v1:${key}`).digest("hex");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-4${hex.slice(13, 16)}-a${hex.slice(17, 20)}-${hex.slice(20, 32)}`;
}

/** Thêm dữ liệu giả còn thiếu và thay tên minh họa cũ nếu chưa được chỉnh sửa. */
export async function seedDemo(
  actor: ServerConsoleActor | null,
  size: DemoSize,
) {
  authorizeConsole(actor);
  const config = getAuthConfig();
  if (
    !(size in demoSizes) ||
    process.env.NODE_ENV === "production" ||
    !["localhost", "127.0.0.1"].includes(
      new URL(config.databaseUrl).hostname,
    ) ||
    !["localhost", "127.0.0.1"].includes(new URL(config.appUrl).hostname)
  )
    throw new Error(
      "Seed demo chỉ cho size hợp lệ trong môi trường cục bộ, không production.",
    );
  const counts = demoSizes[size];
  const originalDemoPassword = "Demo2026!HocTap";
  const passwordHash = await hash(originalDemoPassword, config.bcryptCost);
  const rolePasswordHash = await hash(demoRolePassword, config.bcryptCost);
  fakerVI.seed(20261022);
  const facultyNames = ["Công nghệ thông tin", "Kinh tế", "Ngôn ngữ"];
  const departmentNames = [
    "Công nghệ phần mềm",
    "Quản trị kinh doanh",
    "Ngôn ngữ Anh",
    "Dữ liệu và hệ thống",
    "Tài chính",
    "Biên phiên dịch",
    "Mạng máy tính",
    "Vận hành doanh nghiệp",
  ];
  const courseNames = [
    "Phân tích yêu cầu phần mềm",
    "Quản trị dự án",
    "Tiếng Anh học thuật",
    "Cơ sở dữ liệu",
    "Kế toán quản trị",
    "Biên dịch ứng dụng",
    "Mạng máy tính",
    "Quản trị chuỗi cung ứng",
    "Kiểm thử phần mềm",
    "Hành vi tổ chức",
    "Kỹ năng thuyết trình tiếng Anh",
    "Trực quan hóa dữ liệu",
    "Tài chính doanh nghiệp",
    "Phiên dịch nối tiếp",
    "An toàn hệ thống",
    "Phân tích vận hành",
  ];
  const faculties = facultyNames.map((name, i) => ({
    id: demoId(`faculty:${i}`),
    code: `DEMO-K${i + 1}`,
    name: `Khoa ${name}`,
  }));
  const departments = Array.from({ length: counts.departments }, (_, i) => ({
    id: demoId(`department:${i}`),
    code: `DEMO-BM${i + 1}`,
    name: departmentNames[i],
    facultyId: faculties[i % 3].id,
  }));
  const courses = Array.from({ length: counts.courses }, (_, i) => ({
    id: demoId(`course:${i}`),
    code: `DEMO-MH${String(i + 1).padStart(3, "0")}`,
    name:
      i < courseNames.length
        ? courseNames[i]
        : `${courseNames[i % courseNames.length]} – Chuyên đề ${Math.floor(i / courseNames.length)}`,
    credits: 3,
    departmentId: departments[i % departments.length].id,
  }));
  const semester = {
    id: demoId("semester:2026-1"),
    code: "DEMO-HK1-2026",
    name: "Học kỳ 1 năm học 2026–2027 (DEMO)",
    startsOn: new Date("2026-09-30T00:00:00Z"),
    endsOn: new Date("2027-01-15T00:00:00Z"),
  };
  const sections = Array.from({ length: counts.sections }, (_, i) => ({
    id: demoId(`section:${i}`),
    code: `DEMO-LHP${String(i + 1).padStart(3, "0")}`,
    courseId: courses[i % courses.length].id,
    semesterId: semester.id,
  }));
  const people = (kind: "SV" | "GV", count: number) =>
    Array.from({ length: count }, (_, i) => {
      const originalCode = `DEMO-${kind}${String(i + 1).padStart(5, "0")}`;
      const roleCode = demoRoleLoginCodes.get(originalCode);
      return {
        id: demoId(`${kind}:${i}`),
        loginCode: roleCode ?? originalCode,
        email: `${kind.toLowerCase()}${i + 1}@seed.demo.invalid`,
        displayName: fakerVI.person.fullName(),
        passwordHash: roleCode ? rolePasswordHash : passwordHash,
        status: "ACTIVE" as const,
        mustChangePassword: false,
      };
    });
  const teachers = people("GV", counts.teachers),
    students = people("SV", counts.students);
  const operators = [
    {
      loginCode: "DBCL2026001",
      displayName: "Trịnh An Nhiên",
      role: "CAN_BO_DBCL",
      scopeType: "GLOBAL",
      facultyId: null,
      departmentId: null,
    },
    {
      loginCode: "TK2026001",
      displayName: "Võ Hải Lam",
      role: "TRUONG_KHOA",
      scopeType: "FACULTY",
      facultyId: faculties[0].id,
      departmentId: null,
    },
    {
      loginCode: "TBM2026001",
      displayName: "Lâm Quang Vũ",
      role: "TRUONG_BO_MON",
      scopeType: "DEPARTMENT",
      facultyId: null,
      departmentId: departments[0].id,
    },
    {
      loginCode: "LD2026001",
      displayName: "Phan Minh Châu",
      role: "LANH_DAO",
      scopeType: "GLOBAL",
      facultyId: null,
      departmentId: null,
    },
    ...(
      [
        ["PDT2026001", "PHONG_DAO_TAO", "Lý Ngọc San"],
        ["KT2026001", "PHONG_KHAO_THI", "Đặng Thu An"],
        ["TT2026001", "THANH_TRA", "Bùi Minh Khuê"],
        ["TT2026002", "THANH_TRA", "Đỗ Chiêu Vân"],
      ] as const
    ).map(([loginCode, role, displayName]) => ({
      loginCode,
      role,
      displayName,
      scopeType: "GLOBAL" as const,
      facultyId: null,
      departmentId: null,
    })),
  ] as const;
  const operatorUsers = operators.map((p) => ({
    id: demoId(p.loginCode),
    loginCode: demoRoleLoginCodes.get(p.loginCode) ?? p.loginCode,
    email: `${p.loginCode.toLowerCase()}@seed.demo.invalid`,
    displayName: p.displayName,
    passwordHash: demoRoleLoginCodes.has(p.loginCode)
      ? rolePasswordHash
      : passwordHash,
    status: "ACTIVE" as const,
    mustChangePassword: false,
  }));
  const db = getDb();
  return db.$transaction(
    async (tx) => {
      await lockAdminMutations(tx);
      // Phát hiện mã/email đã thuộc ID khác trước khi thêm bất kỳ dữ liệu nào.
      const checkCodes = async (
        records: { code: string; id: string }[],
        find: (codes: string[]) => Promise<{ code: string; id: string }[]>,
      ) => {
        const wanted = new Map(records.map((r) => [r.code, r.id]));
        const found = await find([...wanted.keys()]);
        if (found.some((r) => wanted.get(r.code) !== r.id))
          throw new Error(
            "Mã demo trùng dữ liệu hiện có; đã hủy toàn bộ seed.",
          );
      };
      await checkCodes(faculties, (codes) =>
        tx.faculty.findMany({
          where: { code: { in: codes } },
          select: { id: true, code: true },
        }),
      );
      await checkCodes(departments, (codes) =>
        tx.department.findMany({
          where: { code: { in: codes } },
          select: { id: true, code: true },
        }),
      );
      await checkCodes(courses, (codes) =>
        tx.course.findMany({
          where: { code: { in: codes } },
          select: { id: true, code: true },
        }),
      );
      await checkCodes([semester], (codes) =>
        tx.semester.findMany({
          where: { code: { in: codes } },
          select: { id: true, code: true },
        }),
      );
      const existingSemester = await tx.semester.findUnique({
        where: { id: semester.id },
      });
      if (existingSemester?.lockedAt)
        throw new Error(
          "Học kỳ demo đã khóa; seed không thay đổi dữ liệu học kỳ này.",
        );
      const sectionCodes = new Map(sections.map((r) => [r.code, r.id]));
      const existingSections = await tx.courseSection.findMany({
        where: {
          semesterId: semester.id,
          code: { in: [...sectionCodes.keys()] },
        },
      });
      if (existingSections.some((r) => sectionCodes.get(r.code) !== r.id))
        throw new Error("Mã lớp demo trùng dữ liệu hiện có.");
      const allUsers = [...teachers, ...students, ...operatorUsers];
      const wantedUsers = new Map(allUsers.map((r) => [r.loginCode, r]));
      const wantedEmails = new Map(allUsers.map((r) => [r.email, r.id]));
      const previousUsers = new Map(
        Array.from(demoRoleLoginCodes, ([previous, current]) => [
          previous,
          wantedUsers.get(current),
        ]),
      );
      const existingUsers = await tx.user.findMany({
        where: {
          OR: [
            {
              loginCode: {
                in: [...wantedUsers.keys(), ...previousUsers.keys()],
              },
            },
            { email: { in: [...wantedEmails.keys()] } },
          ],
        },
        select: { id: true, loginCode: true, email: true, passwordHash: true },
      });
      if (
        existingUsers.some(
          (r) =>
            (wantedUsers.get(r.loginCode) ?? previousUsers.get(r.loginCode))
              ?.id !== r.id || wantedEmails.get(r.email) !== r.id,
        )
      )
        throw new Error(
          "Mã/email demo trùng hoặc đã đổi; giữ nguyên dữ liệu, hủy seed.",
        );
      for (const user of existingUsers) {
        const expected = previousUsers.get(user.loginCode);
        if (!expected) continue;
        const replacePassword =
          !!user.passwordHash &&
          (await compare(originalDemoPassword, user.passwordHash));
        await tx.user.update({
          where: { id: user.id },
          data: {
            loginCode: expected.loginCode,
            ...(replacePassword ? { passwordHash: rolePasswordHash } : {}),
          },
        });
        if (replacePassword) {
          const now = new Date();
          await tx.userSession.updateMany({
            where: { userId: user.id, revokedAt: null },
            data: { revokedAt: now },
          });
          await tx.authToken.updateMany({
            where: { userId: user.id, usedAt: null },
            data: { usedAt: now },
          });
        }
      }
      const existingIds = new Set(existingUsers.map((u) => u.id));
      const newFaculties = await tx.faculty.createMany({
        data: faculties,
        skipDuplicates: true,
      });
      const newDepartments = await tx.department.createMany({
        data: departments,
        skipDuplicates: true,
      });
      const newCourses = await tx.course.createMany({
        data: courses,
        skipDuplicates: true,
      });
      const newSemesters = await tx.semester.createMany({
        data: [semester],
        skipDuplicates: true,
      });
      const newSections = await tx.courseSection.createMany({
        data: sections,
        skipDuplicates: true,
      });
      // Chỉ đổi nhãn gốc khớp cả ID và mã demo. Giữ nhãn người dùng đã sửa.
      for (const faculty of faculties)
        await tx.faculty.updateMany({
          where: {
            id: faculty.id,
            code: faculty.code,
            name: `${faculty.name} (giả lập)`,
          },
          data: { name: faculty.name },
        });
      for (const [index, department] of departments.entries())
        await tx.department.updateMany({
          where: {
            id: department.id,
            code: department.code,
            name: `Bộ môn minh họa ${index + 1}`,
          },
          data: { name: department.name },
        });
      for (const [index, course] of courses.entries())
        await tx.course.updateMany({
          where: {
            id: course.id,
            code: course.code,
            name: `Môn học minh họa ${index + 1}`,
          },
          data: { name: course.name },
        });
      await tx.semester.updateMany({
        where: {
          id: semester.id,
          code: semester.code,
          name: "Học kỳ 1 2026–2027 (giả lập)",
        },
        data: { name: semester.name },
      });
      for (let offset = 0; offset < allUsers.length; offset += 300)
        await tx.user.createMany({
          data: allUsers
            .slice(offset, offset + 300)
            .filter((u) => !existingIds.has(u.id)),
        });
      for (const operator of operators)
        await tx.user.updateMany({
          where: {
            id: demoId(operator.loginCode),
            loginCode:
              demoRoleLoginCodes.get(operator.loginCode) ?? operator.loginCode,
            email: `${operator.loginCode.toLowerCase()}@seed.demo.invalid`,
            displayName: `Tài khoản minh họa ${operator.role}`,
          },
          data: { displayName: operator.displayName },
        });
      const grants: {
        userId: string;
        role: Role;
        scopeType: ScopeType;
        scopeKey: string;
        facultyId?: string | null;
        departmentId?: string | null;
      }[] = [
        ...teachers.map((u) => ({
          userId: u.id,
          role: "GIANG_VIEN" as const,
          scopeType: "GLOBAL" as const,
          scopeKey: "GLOBAL",
        })),
        ...students.map((u) => ({
          userId: u.id,
          role: "SINH_VIEN" as const,
          scopeType: "GLOBAL" as const,
          scopeKey: "GLOBAL",
        })),
        ...operators.map((p) => ({
          userId: demoId(p.loginCode),
          role: p.role,
          scopeType: p.scopeType,
          scopeKey: p.facultyId
            ? `FACULTY:${p.facultyId}`
            : p.departmentId
              ? `DEPARTMENT:${p.departmentId}`
              : "GLOBAL",
          facultyId: p.facultyId,
          departmentId: p.departmentId,
        })),
      ].filter((p) => !existingIds.has(p.userId));
      for (let offset = 0; offset < grants.length; offset += 300)
        await tx.roleAssignment.createMany({
          data: grants.slice(offset, offset + 300),
        });
      const led = new Set(
        (
          await tx.teachingAssignment.findMany({
            where: {
              sectionId: { in: sections.map((s) => s.id) },
              isLead: true,
            },
            select: { sectionId: true },
          })
        ).map((a) => a.sectionId),
      );
      const teaching = sections
        .filter((s) => !led.has(s.id))
        .map((s) => ({
          sectionId: s.id,
          teacherId: teachers[sections.indexOf(s) % teachers.length].id,
          isLead: true,
        }));
      const enrollments = students.flatMap((u, i) =>
        Array.from({ length: 3 }, (_, j) => ({
          id: demoId(`enrollment:${i}:${j}`),
          studentId: u.id,
          sectionId: sections[(i * 3 + j) % sections.length].id,
          registeredAt: semester.startsOn,
        })),
      );
      // Hai tài khoản auth cũ có lớp để xem mà không đổi mật khẩu/quyền/trạng thái.
      for (const code of ["SV2026001", "GV2026001"]) {
        const user = await tx.user.findUnique({
          where: { loginCode: code },
          include: { roles: true },
        });
        if (
          user?.email ===
          (code.startsWith("SV")
            ? "sinhvien@demo.invalid"
            : "giangvien@demo.invalid")
        ) {
          if (
            code.startsWith("SV") &&
            user.roles.some((r) => r.role === "SINH_VIEN")
          )
            enrollments.push({
              id: demoId("primary-enrollment"),
              studentId: user.id,
              sectionId: sections[0].id,
              registeredAt: semester.startsOn,
            });
          if (
            code.startsWith("GV") &&
            user.roles.some((r) => r.role === "GIANG_VIEN")
          )
            teaching.push({
              sectionId: sections[0].id,
              teacherId: user.id,
              isLead: false,
            });
        }
      }
      const newTeaching = await tx.teachingAssignment.createMany({
        data: teaching,
        skipDuplicates: true,
      });
      let newEnrollments = 0;
      for (let offset = 0; offset < enrollments.length; offset += 500)
        newEnrollments += (
          await tx.enrollment.createMany({
            data: enrollments.slice(offset, offset + 500),
            skipDuplicates: true,
          })
        ).count;
      const surveyData = await seedDemoSurveyData(
        actor,
        tx,
        {
          id: demoId,
          teacherId: teachers[0].id,
          studentIds: students.map((u) => u.id),
          sectionIds: sections.map((s) => s.id),
          semesterId: semester.id,
          createdById: demoId("DBCL2026001"),
          approvedById: demoId("LD2026001"),
        },
        size,
      );
      await seedDefaultTemplate(actor, tx, {
        id: demoId,
        createdById: demoId("DBCL2026001"),
        legacyDefaultId: demoId("survey-data:template"),
      });
      const readinessData = await seedWeek7ReadinessData(actor, tx, {
        id: demoId,
        departmentId: departments[0].id,
        teacherIds: teachers.map((teacher) => teacher.id),
        studentIds: students.map((student) => student.id),
        createdById: demoId("DBCL2026001"),
        templateId: demoId("amendment1-default-template"),
      });
      const resultsData = await seedWeek9ResultsData(actor, tx, {
        id: demoId,
        departmentId: departments[0].id,
        teacherIds: teachers.map((teacher) => teacher.id),
        studentIds: students.map((student) => student.id),
        createdById: demoId("DBCL2026001"),
        approvedById: demoId("LD2026001"),
      });
      const workflowData = await seedWeek11WorkflowData(actor, tx);
      const anomalyData = await seedWeek12AnomalyData(actor, tx);
      const feedbackData = await seedWeek10FeedbackData(actor, tx, {
        id: demoId,
        semesterId: semester.id,
        courseId: courses[0].id,
        teacherId: teachers[0].id,
        studentIds: students.map((student) => student.id),
        qualityId: demoId("DBCL2026001"),
        headId: demoId("TBM2026001"),
        trainingId: demoId("PDT2026001"),
        examId: demoId("KT2026001"),
        inspectorId: demoId("TT2026001"),
      });
      const uiDSurveyData = await seedUiDSurveyData(actor, tx, {
        id: demoId,
        courseIds: courses.map((course) => course.id),
        instructorIds: teachers.map((teacher) => teacher.id),
        studentIds: students.map((student) => student.id),
        qualityId: demoId("DBCL2026001"),
        trainingId: demoId("PDT2026001"),
        leadershipId: demoId("LD2026001"),
      });
      const uiDFeedbackData = await seedUiDFeedbackData(
        actor,
        tx,
        passwordHash,
      );
      const newUsers = allUsers.length - existingIds.size;
      if (
        newUsers ||
        newFaculties.count ||
        newDepartments.count ||
        newCourses.count ||
        newSemesters.count ||
        newSections.count ||
        newTeaching.count ||
        newEnrollments ||
        uiDSurveyData.created ||
        uiDFeedbackData.created
      )
        await tx.auditLog.create({
          data: {
            actorType: null,
            actorId: null,
            action: "DEMO_SEEDED",
            objectType: "System",
            redactedSummary: {
              console: true,
              size,
              newUsers,
              futureModules: true,
            },
          },
        });
      return {
        size,
        faculties: faculties.length,
        ...counts,
        enrollments: enrollments.length,
        surveyData,
        readinessData,
        resultsData,
        workflowData,
        anomalyData,
        feedbackData,
        uiDSurveyData,
        uiDFeedbackData,
      };
    },
    { maxWait: 15000, timeout: 60000 },
  );
}
