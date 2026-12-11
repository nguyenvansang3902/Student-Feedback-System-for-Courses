import type { Prisma } from "../../generated/prisma/client";
import { getDb } from "../../lib/db";
import type { AuthActor } from "../auth/types";
import { actorGrants, can, requireCan } from "../policies/can";
import { assertFreshActor, lockAdminReaders } from "./access";
import { feedbackQueueWhere } from "./feedback";
import { teacherWorkWhere } from "./improvements";
import {
  inspectionScope,
  terminalInspectionStatuses,
} from "./inspection-workflow";

const feedbackQueueRoles = [
  "GIANG_VIEN",
  "CAN_BO_DBCL",
  "PHONG_DAO_TAO",
  "PHONG_KHAO_THI",
] as const;
type FeedbackQueueRole = (typeof feedbackQueueRoles)[number];
const pendingFeedbackStatuses = ["MOI", "DA_TIEP_NHAN", "DANG_XU_LY"] as const;

export interface AccountWorkSummary {
  surveys?: { count: number; nextDeadline: Date | null };
  studentFeedback?: number;
  improvements?: number;
  feedbackQueues?: Partial<Record<FeedbackQueueRole, number>>;
  openCampaigns?: number;
  campaignsAwaitingData?: number;
  inspectionCases?: { assigned: number; overdue: number };
}

/** E2 chỉ đọc số liệu tổng hợp, trong cùng ảnh chụp dữ liệu với quyền hiện hành. */
export async function getAccountWorkSummary(
  actor: AuthActor,
): Promise<AccountWorkSummary> {
  requireCan(actor, "workspace:view");
  return getDb().$transaction(
    async (tx) => {
      // Current read trước ảnh chụp, dùng chung khóa với luồng sửa quyền.
      // Với Repeatable Read, hàng khóa chưa có cũng được bảo vệ bằng khóa khoảng.
      await lockAdminReaders(tx);
      const fresh = await assertFreshActor(tx, actor);
      requireCan(fresh, "workspace:view");
      const roles = new Set(actorGrants(fresh).map((grant) => grant.role));
      const now = new Date();
      const summary: AccountWorkSummary = {};
      // Cùng trạng thái, học kỳ và khoảng thời gian với khả dụng phiếu BR-04.
      const acceptingCampaign: Prisma.SurveyCampaignWhereInput = {
        status: "DANG_MO",
        startsAt: { lte: now },
        endsAt: { gte: now },
        semester: { lockedAt: null },
      };

      if (can(fresh, "student-surveys:submit")) {
        const where: Prisma.SurveyTaskWhereInput = {
          studentId: fresh.userId,
          status: "PENDING",
          cohort: { campaign: acceptingCampaign },
        };
        const [count, next] = await Promise.all([
          tx.surveyTask.count({ where }),
          tx.surveyTask.findFirst({
            where,
            select: {
              cohort: { select: { campaign: { select: { endsAt: true } } } },
            },
            orderBy: { cohort: { campaign: { endsAt: "asc" } } },
          }),
        ]);
        summary.surveys = {
          count,
          nextDeadline: next?.cohort.campaign.endsAt ?? null,
        };
      }

      if (can(fresh, "feedback:list") && can(fresh, "feedback:create"))
        summary.studentFeedback = await tx.feedback.count({
          where: {
            authorId: fresh.userId,
            status: { in: [...pendingFeedbackStatuses] },
          },
        });

      if (can(fresh, "improvements:list") && can(fresh, "improvements:submit"))
        summary.improvements = await tx.improvementPlan.count({
          where: teacherWorkWhere(fresh.userId),
        });

      if (can(fresh, "feedback:list") && can(fresh, "feedback:process")) {
        const queueRoles = feedbackQueueRoles.filter((role) => roles.has(role));
        if (queueRoles.length)
          summary.feedbackQueues = Object.fromEntries(
            await Promise.all(
              queueRoles.map(
                async (role) =>
                  [
                    role,
                    await tx.feedback.count({
                      where: {
                        ...feedbackQueueWhere(fresh, role),
                        status: { in: [...pendingFeedbackStatuses] },
                      },
                    }),
                  ] as const,
              ),
            ),
          );
      }

      if (roles.has("CAN_BO_DBCL") && can(fresh, "campaigns:list"))
        summary.openCampaigns = await tx.surveyCampaign.count({
          where: acceptingCampaign,
        });

      if (can(fresh, "campaigns:confirm") && can(fresh, "campaigns:list"))
        summary.campaignsAwaitingData = await tx.surveyCampaign.count({
          where: {
            status: "CHO_XAC_NHAN_DL",
            endsAt: { gt: now },
            semester: { lockedAt: null },
          },
        });

      if (
        roles.has("THANH_TRA") &&
        can(fresh, "inspection:list") &&
        can(fresh, "inspection:read")
      ) {
        const where: Prisma.InspectionCaseWhereInput = {
          assigneeId: fresh.userId,
          status: { notIn: [...terminalInspectionStatuses] },
          section: inspectionScope(fresh),
        };
        const [assigned, overdue] = await Promise.all([
          tx.inspectionCase.count({ where }),
          tx.inspectionCase.count({
            where: {
              ...where,
              OR: [
                { acceptedAt: null, acceptDueAt: { lt: now } },
                { completeDueAt: { lt: now } },
              ],
            },
          }),
        ]);
        summary.inspectionCases = { assigned, overdue };
      }
      return summary;
    },
    { isolationLevel: "RepeatableRead", maxWait: 15_000, timeout: 30_000 },
  );
}
