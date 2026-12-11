import { systemEvent } from "../policies/event-actor";
import type { Prisma } from "../../generated/prisma/client";
import type {
  FeedbackCategory,
  FeedbackStatus,
  InspectionStatus,
  Role,
} from "../../generated/prisma/enums";
import { authorizeConsole, type ServerConsoleActor } from "../policies/console";
import { demoId } from "./demo-seed";
import { addBusinessDays, feedbackOverdue } from "./feedback-deadlines";
import {
  readWorkflowSettings,
  type WorkflowSettings,
} from "./workflow-settings";

export const UI_D_DEMO_FEEDBACK_MARKER = "UI_D_DEMO_FEEDBACK_V1";

const id = (key: string) => demoId(`ui-d:${key}`);
const atHours = (time: Date, hours: number) =>
  new Date(time.getTime() + hours * 3600000);

const officeExamples = [
  {
    key: "near-due",
    category: "TO_CHUC_LOP_HOC",
    status: "DA_TIEP_NHAN",
    title: "DEMO · Đề nghị xác nhận lịch học bù",
    body: "Đề nghị thông báo phòng học và giờ bắt đầu của buổi học bù để lớp chủ động sắp xếp.",
    ownerCode: "PDT2026001",
    ownerRole: "PHONG_DAO_TAO",
  },
  {
    key: "overdue",
    category: "THI_KET_THUC_HOC_PHAN",
    status: "DANG_XU_LY",
    title: "DEMO · Hỏi về hướng dẫn vào phòng thi",
    body: "Thông báo đã nêu giờ thi. Đề nghị bổ sung vị trí phòng chờ và thời điểm thí sinh cần có mặt.",
    ownerCode: "KT2026001",
    ownerRole: "PHONG_KHAO_THI",
  },
  {
    key: "escalated",
    category: "TO_CHUC_LOP_HOC",
    status: "DANG_XU_LY",
    title: "DEMO · Phản hồi về lịch thực hành trùng giờ",
    body: "Hai buổi thực hành giả định được xếp cùng giờ. Đề nghị kiểm tra lịch và thông báo cách đăng ký buổi thay thế.",
    ownerCode: "PDT2026001",
    ownerRole: "PHONG_DAO_TAO",
  },
] as const satisfies ReadonlyArray<{
  key: string;
  category: FeedbackCategory;
  status: FeedbackStatus;
  title: string;
  body: string;
  ownerCode: string;
  ownerRole: Role;
}>;

const inspections = [
  {
    status: "TIEP_NHAN",
    title: "DEMO · Kiểm tra lịch thực hiện đề cương",
    body: "Một số buổi được đổi nội dung trong lịch giả định. Sinh viên đề nghị đối chiếu với đề cương của lớp.",
  },
  {
    status: "XAC_MINH",
    title: "DEMO · Xác minh cách tổ chức khảo sát",
    body: "Sinh viên đề nghị xem xét cách nhắc hoàn thành phiếu khảo sát trong giờ học giả định.",
  },
  {
    status: "KET_LUAN",
    title: "DEMO · Đối chiếu yêu cầu của đề kiểm tra",
    body: "Sinh viên đề nghị đối chiếu các yêu cầu trong đề kiểm tra mẫu với tài liệu hướng dẫn đã công bố.",
  },
  {
    status: "THONG_BAO",
    title: "DEMO · Rà soát việc thông báo tiêu chí",
    body: "Sinh viên đề nghị xem lại thời điểm đăng tiêu chí chấm bài của một học phần giả định.",
  },
  {
    status: "DONG",
    title: "DEMO · Làm rõ lịch tổ chức thực hành",
    body: "Sinh viên đề nghị xác minh thông báo về số buổi thực hành trong kế hoạch giả định.",
  },
  {
    status: "TU_CHOI",
    title: "DEMO · Đề nghị xem xét nội dung chưa đủ thông tin",
    body: "Đề nghị xác minh một việc tại lớp mẫu nhưng hồ sơ chưa có thời gian và buổi học liên quan.",
  },
  {
    status: "CHUYEN_LAI",
    title: "DEMO · Xin hướng dẫn đăng ký buổi học bù",
    body: "Sinh viên muốn biết cách đăng ký buổi học bù trong lịch minh họa.",
  },
] as const satisfies ReadonlyArray<{
  status: InspectionStatus;
  title: string;
  body: string;
}>;

function subtractBusinessDays(time: Date, count: number) {
  let value = time;
  while (count > 0) {
    value = atHours(value, -24);
    const day = atHours(value, 7).getUTCDay();
    if (day !== 0 && day !== 6) count--;
  }
  return value;
}

async function seedOfficeExamples(
  tx: Prisma.TransactionClient,
  settings: WorkflowSettings,
  now: Date,
) {
  const qualityId = demoId("DBCL2026001");
  for (const [index, example] of officeExamples.entries()) {
    const feedbackId = id(`feedback:${example.key}`);
    const authorId = demoId(`SV:${index}`);
    const ownerId = demoId(example.ownerCode);
    const escalated = example.key === "escalated";
    const due =
      example.key === "near-due"
        ? addBusinessDays(now, 1)
        : subtractBusinessDays(now, 1);
    const createdAt = subtractBusinessDays(due, settings.officeReplyDays);
    const acceptDueAt = addBusinessDays(createdAt, settings.officeAcceptDays);
    const acceptedAt = atHours(createdAt, 1);
    const handlingAt = atHours(acceptedAt, 1);
    const escalatedAt = atHours(due, 1);
    await tx.feedback.create({
      data: {
        id: feedbackId,
        sectionId: id("section:feedback"),
        authorId,
        assigneeId: escalated ? qualityId : ownerId,
        category: example.category,
        severity: "DE_XUAT",
        title: example.title,
        body: example.body,
        isAnonymous: true,
        status: example.status,
        revision: escalated ? 4 : example.status === "DANG_XU_LY" ? 3 : 2,
        createdAt,
        acceptedAt,
        acceptDueAt,
        replyDueAt: due,
        isOverdue: feedbackOverdue(
          { status: example.status, acceptDueAt, replyDueAt: due },
          now,
        ),
        escalationLevel: escalated ? 1 : 0,
        recipients: {
          create: [
            {
              userId: ownerId,
              accessRole: example.ownerRole,
              isActive: !escalated,
              isPrimary: !escalated,
            },
            ...(escalated
              ? [
                  {
                    userId: qualityId,
                    accessRole: "CAN_BO_DBCL" as const,
                    isPrimary: true,
                  },
                ]
              : []),
          ],
        },
        history: {
          create: [
            {
              id: id(`feedback-history:${example.key}:send`),
              actorId: authorId,
              event: "GUI",
              fromStatus: "MOI",
              toStatus: "MOI",
              occurredAt: createdAt,
            },
            {
              id: id(`feedback-history:${example.key}:accept`),
              actorId: ownerId,
              event: "TIEP_NHAN",
              fromStatus: "MOI",
              toStatus: "DA_TIEP_NHAN",
              toAssigneeId: ownerId,
              occurredAt: acceptedAt,
            },
            ...(example.status === "DANG_XU_LY"
              ? [
                  {
                    id: id(`feedback-history:${example.key}:handle`),
                    actorId: ownerId,
                    event: "BAT_DAU_XU_LY" as const,
                    fromStatus: "DA_TIEP_NHAN" as const,
                    toStatus: "DANG_XU_LY" as const,
                    fromAssigneeId: ownerId,
                    toAssigneeId: ownerId,
                    occurredAt: handlingAt,
                  },
                ]
              : []),
            ...(escalated
              ? [
                  {
                    id: id(`feedback-history:${example.key}:escalate`),
                    ...systemEvent("feedback.escalate"),
                    event: "LEO_THANG" as const,
                    fromStatus: example.status,
                    toStatus: example.status,
                    fromAssigneeId: ownerId,
                    toAssigneeId: qualityId,
                    reason: "DEMO · Quá hạn trả lời theo cấu hình SLA.",
                    occurredAt: escalatedAt,
                  },
                ]
              : []),
          ],
        },
        ...(escalated
          ? {
              escalations: {
                create: {
                  id: id("escalation:1"),
                  level: 1,
                  processedAt: escalatedAt,
                },
              },
            }
          : {}),
      },
    });
  }
}

const inspectionSteps = [
  { status: "TIEP_NHAN", event: "CREATED" },
  { status: "XAC_MINH", event: "ACCEPT" },
  {
    status: "KET_LUAN",
    event: "CONCLUDE",
    reason: "Đối chiếu xong hồ sơ giả định.",
  },
  { status: "THONG_BAO", event: "NOTIFY" },
  {
    status: "DONG",
    event: "CLOSE",
    reason: "Đã thông báo kết quả hồ sơ minh họa.",
  },
] as const;
const branchSteps = {
  TU_CHOI: {
    status: "TU_CHOI",
    event: "REJECT",
    reason: "Thiếu thời gian và buổi học để xác minh.",
  },
  CHUYEN_LAI: {
    status: "CHUYEN_LAI",
    event: "RETURN",
    reason: "Chuyển Phòng Đào tạo hướng dẫn đăng ký lịch học bù.",
  },
} as const;
const feedbackStatusByInspection: Record<InspectionStatus, FeedbackStatus> = {
  TIEP_NHAN: "MOI",
  XAC_MINH: "DANG_XU_LY",
  KET_LUAN: "DANG_XU_LY",
  THONG_BAO: "DA_TRA_LOI",
  DONG: "DA_DONG",
  TU_CHOI: "TU_CHOI",
  CHUYEN_LAI: "MOI",
};

async function seedInspectionExamples(
  tx: Prisma.TransactionClient,
  settings: WorkflowSettings,
  now: Date,
) {
  const inspectorId = demoId("TT2026001");
  const trainingId = demoId("PDT2026001");
  for (const [index, example] of inspections.entries()) {
    const workflowIndex = inspectionSteps.findIndex(
      (step) => step.status === example.status,
    );
    const branch =
      example.status === "TU_CHOI" || example.status === "CHUYEN_LAI";
    const returned = example.status === "CHUYEN_LAI";
    const steps = branch
      ? [inspectionSteps[0], branchSteps[example.status]]
      : inspectionSteps.slice(0, workflowIndex + 1);
    const key = example.status;
    const feedbackId = id(`inspection-feedback:${key}`);
    const authorId = demoId(`SV:${index + officeExamples.length}`);
    const sectionId = id(
      key === "XAC_MINH" ? "section:conflict" : "section:feedback",
    );
    const createdAt = atHours(now, -Math.max(4, steps.length * 4));
    const moment = (step: number) => atHours(createdAt, step * 2);
    const acceptedAt = workflowIndex >= 1 ? moment(1) : null;
    const answeredAt = workflowIndex >= 3 ? moment(3) : null;
    const transitionAt = moment(steps.length - 1);
    const acceptDueAt = addBusinessDays(
      createdAt,
      settings.inspectionAcceptDays,
    );
    const completeDueAt = addBusinessDays(
      createdAt,
      settings.inspectionCompleteDays,
    );
    const status = feedbackStatusByInspection[key];
    await tx.feedback.create({
      data: {
        id: feedbackId,
        sectionId,
        authorId,
        assigneeId: returned ? trainingId : acceptedAt ? inspectorId : null,
        category: returned ? "TO_CHUC_LOP_HOC" : "KHIEU_NAI_NGHIEM_TRONG",
        severity: "KHIEU_NAI",
        title: example.title,
        body: example.body,
        isAnonymous: true,
        identityLevel: returned ? null : "AN_DANH_HOAN_TOAN",
        status,
        revision: steps.length,
        createdAt,
        acceptedAt,
        acceptDueAt: returned
          ? addBusinessDays(transitionAt, settings.officeAcceptDays)
          : acceptDueAt,
        replyDueAt: returned
          ? addBusinessDays(transitionAt, settings.officeReplyDays)
          : completeDueAt,
        answeredAt,
        closedAt: key === "DONG" ? transitionAt : null,
        recipients: {
          create: returned
            ? {
                userId: trainingId,
                accessRole: "PHONG_DAO_TAO",
                isPrimary: true,
              }
            : { userId: inspectorId, accessRole: "THANH_TRA", isPrimary: true },
        },
        history: {
          create: [
            {
              id: id(`inspection-feedback-history:${key}:send`),
              actorId: authorId,
              event: "GUI",
              fromStatus: "MOI",
              toStatus: "MOI",
              occurredAt: createdAt,
            },
            ...(returned
              ? [
                  {
                    id: id(`inspection-feedback-history:${key}:return`),
                    actorId: inspectorId,
                    event: "CHUYEN_TIEP" as const,
                    fromStatus: "MOI" as const,
                    toStatus: "MOI" as const,
                    toAssigneeId: trainingId,
                    reason: branchSteps.CHUYEN_LAI.reason,
                    occurredAt: transitionAt,
                  },
                ]
              : []),
          ],
        },
      },
    });
    await tx.inspectionCase.create({
      data: {
        id: id(`inspection:${key}`),
        feedbackId,
        sectionId,
        source: "PHAN_HOI_NGHIEM_TRONG",
        violation: "VI_PHAM_QUY_CHE_GIANG_DAY",
        status: key,
        conclusion: workflowIndex >= 2 ? "KHONG_DU_THONG_TIN" : null,
        reason:
          workflowIndex >= 2
            ? "Dữ liệu minh họa hiện chưa đủ để kết luận có vi phạm."
            : null,
        studentSummary: answeredAt
          ? "Thanh tra đã đối chiếu hồ sơ minh họa. Kết quả là chưa đủ thông tin để kết luận."
          : null,
        assigneeId: acceptedAt ? inspectorId : null,
        createdById: authorId,
        createdAt,
        acceptDueAt,
        completeDueAt,
        acceptedAt,
        closedAt: branch || key === "DONG" ? transitionAt : null,
        revision: steps.length,
        events: {
          create: steps.map((step, index) => ({
            id: id(`inspection-event:${key}:${index}`),
            actorId: index === 0 ? authorId : inspectorId,
            fromStatus: steps[index - 1]?.status ?? null,
            toStatus: step.status,
            event: step.event,
            reason: "reason" in step ? step.reason : undefined,
            occurredAt: moment(index),
          })),
        },
        ...(acceptedAt
          ? {
              notes: {
                create: {
                  id: id(`inspection-note:${key}`),
                  authorId: inspectorId,
                  body:
                    key === "XAC_MINH"
                      ? "DEMO · Đã loại ứng viên có phân công giảng dạy lớp này. Cán bộ Thanh tra khác tiếp nhận xác minh."
                      : "DEMO · Đã đối chiếu lịch và tài liệu của học phần giả định.",
                  createdAt: atHours(acceptedAt, 1),
                },
              },
            }
          : {}),
      },
    });
  }
}

/** Gói E1 độc lập, chỉ chạy trong transaction seed đã xác minh đích. */
export async function seedUiDFeedbackData(
  actor: ServerConsoleActor | null,
  tx: Prisma.TransactionClient,
  passwordHash: string,
  now = new Date(),
) {
  authorizeConsole(actor);
  if (process.env.NODE_ENV === "production")
    throw new Error("Dữ liệu DEMO chỉ dùng ở môi trường minh họa.");
  const counts = {
    feedback: officeExamples.length + inspections.length,
    cases: inspections.length,
  };
  if (
    await tx.systemSetting.findUnique({
      where: { key: UI_D_DEMO_FEEDBACK_MARKER },
    })
  )
    return { created: false, ...counts };
  const semesterId = demoId("semester:2026-1");
  const semester = await tx.semester.findUniqueOrThrow({
    where: { id: semesterId },
  });
  if (semester.lockedAt)
    throw new Error("Học kỳ demo đã khóa, không bổ sung phản hồi.");
  const conflictOfficerId = id("inspector-conflict");
  await tx.user.create({
    data: {
      id: conflictOfficerId,
      loginCode: "DEMO-TT-XUNG-DOT",
      displayName: "Lê Thiện An",
      email: "tt-xung-dot@seed.demo.invalid",
      passwordHash,
      status: "ACTIVE",
      mustChangePassword: false,
      roles: {
        create: [
          { role: "THANH_TRA", scopeType: "GLOBAL", scopeKey: "GLOBAL" },
          { role: "GIANG_VIEN", scopeType: "GLOBAL", scopeKey: "GLOBAL" },
        ],
      },
    },
  });
  const settings = await readWorkflowSettings(tx);
  for (const section of [
    {
      id: id("section:feedback"),
      code: "DEMO-UID-PHAN-HOI",
      teacherId: demoId("GV:0"),
    },
    {
      id: id("section:conflict"),
      code: "DEMO-UID-XUNG-DOT",
      teacherId: conflictOfficerId,
    },
  ]) {
    await tx.courseSection.create({
      data: {
        id: section.id,
        code: section.code,
        courseId: demoId("course:0"),
        semesterId,
        teaching: { create: { teacherId: section.teacherId, isLead: true } },
        enrollments: {
          create: Array.from({ length: counts.feedback }, (_, index) => ({
            id: id(`enrollment:${section.code}:${index}`),
            studentId: demoId(`SV:${index}`),
            registeredAt: subtractBusinessDays(
              now,
              settings.officeReplyDays + 3,
            ),
          })),
        },
      },
    });
  }
  await seedOfficeExamples(tx, settings, now);
  await seedInspectionExamples(tx, settings, now);
  await tx.systemSetting.create({
    data: {
      key: UI_D_DEMO_FEEDBACK_MARKER,
      value: { version: 1, onlyFakeData: true, ...counts },
    },
  });
  return { created: true, ...counts };
}
