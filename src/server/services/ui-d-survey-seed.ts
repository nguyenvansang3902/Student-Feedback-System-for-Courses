import { systemEvent } from "../policies/event-actor";
import { randomUUID } from "node:crypto";
import type { Prisma } from "../../generated/prisma/client";
import type { CampaignStatus } from "../../generated/prisma/enums";
import { authorizeConsole, type ServerConsoleActor } from "../policies/console";
import { hashCampaignCohort } from "./campaign-readiness";
import {
  calculateSurveyScore,
  DEFAULT_SURVEY_RATING_BANDS,
  type SurveyAggregateDetails,
  type SurveyScoreTemplate,
} from "./survey-score";

const markerKey = "DEMO_UI_D_SURVEY_V1";
const minimumResponses = 5;
const minimumRate = 0.3;
const warningScore = 3.3;
const explanationDays = 14;
const dayMs = 86_400_000;
const openResponses = [18, 13, 12, 5];
const publishedResponses = [12, 13, 12, 4];
const publishedPoints = [
  { low: 4, highCount: 8 },
  { low: 3, highCount: 9 },
  { low: 3, highCount: 2 },
  { low: 3, highCount: 2 },
];
const comments = [
  "Ví dụ trên lớp giúp theo kịp phần bài tập.",
  "Có thể dành thêm thời gian để trao đổi sau buổi thực hành.",
  "Mong tiêu chí chấm bài được gửi cùng đề bài.",
  "Tài liệu ôn tập theo chủ đề giúp dễ tìm lại nội dung.",
];

interface UiDSurveyContext {
  id: (key: string) => string;
  courseIds: readonly string[];
  instructorIds: readonly string[];
  studentIds: readonly string[];
  qualityId: string;
  trainingId: string;
  leadershipId: string;
}

/** Fixture mới có marker riêng. Các đợt đã chốt giữ nguyên khi chạy lại. */
export async function seedUiDSurveyData(
  actor: ServerConsoleActor | null,
  tx: Prisma.TransactionClient,
  context: UiDSurveyContext,
) {
  authorizeConsole(actor);
  if (
    process.env.NODE_ENV === "production" ||
    context.courseIds.length < 5 ||
    context.instructorIds.length < 5 ||
    context.studentIds.length < 60
  ) {
    throw new Error(
      "Seed khảo sát UI-D cần danh mục và tài khoản demo cục bộ.",
    );
  }
  if (await tx.systemSetting.findUnique({ where: { key: markerKey } }))
    return { created: false };

  const id = (key: string) => context.id(`ui-d:${key}`);
  const semesterId = id("semester");
  const semesterCode = "DEMO-UI-D-HK";
  const templateId = id("template");
  const sectionCodes = Array.from(
    { length: 5 },
    (_, index) => `DEMO-UI-D-LHP0${index + 1}`,
  );
  const sections = sectionCodes.map((code, index) => ({
    id: id(`section:${index}`),
    code,
    courseId: context.courseIds[index],
    semesterId,
  }));
  const campaigns = [
    {
      key: "open",
      title: "DEMO · Khảo sát trải nghiệm học phần",
      status: "DANG_MO",
      sectionIndexes: [0, 1, 2, 3],
      start: -2,
      end: 14,
      responseCounts: openResponses,
    },
    {
      key: "published",
      title: "DEMO · Kết quả khảo sát giữa kỳ",
      status: "DA_CONG_BO",
      sectionIndexes: [0, 1, 2, 3],
      start: -21,
      end: -7,
      responseCounts: publishedResponses,
    },
    {
      key: "readiness",
      title: "DEMO · Khảo sát thực hành chuyên đề",
      status: "CHO_XAC_NHAN_DL",
      sectionIndexes: [4],
      start: 7,
      end: 21,
      responseCounts: [],
    },
  ] as const;
  const collisions = await Promise.all([
    tx.semester.count({
      where: { OR: [{ id: semesterId }, { code: semesterCode }] },
    }),
    tx.courseSection.count({
      where: { id: { in: sections.map((s) => s.id) } },
    }),
    tx.surveyTemplate.count({ where: { id: templateId } }),
    tx.surveyCampaign.count({
      where: { id: { in: campaigns.map(({ key }) => id(`campaign:${key}`)) } },
    }),
  ]);
  if (collisions.some(Boolean))
    throw new Error("Seed khảo sát UI-D đã có dữ liệu nhưng thiếu marker.");

  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);
  const date = (days: number) => new Date(today.getTime() + days * dayMs);
  const template: SurveyScoreTemplate = {
    groups: [
      {
        id: id("group:learning"),
        title: "Trải nghiệm học tập",
        position: 1,
        weight: 1,
        isAssessmentGroup: false,
        questions: [
          {
            id: id("question:learning"),
            label: "Nội dung trên lớp giúp tôi hiểu rõ chủ đề của học phần.",
            type: "LIKERT",
            position: 1,
            weight: 1,
            scaleMin: 1,
            scaleMax: 5,
            options: [],
          },
          {
            id: id("question:comment"),
            label: "Góp ý về cách tổ chức buổi học",
            type: "TEXT",
            position: 2,
            weight: 1,
            scaleMin: null,
            scaleMax: null,
            options: [],
          },
        ],
      },
      {
        id: id("group:assessment"),
        title: "Kiểm tra và đánh giá",
        position: 2,
        weight: 1,
        isAssessmentGroup: true,
        questions: [
          {
            id: id("question:assessment"),
            label: "Tiêu chí đánh giá được giải thích trước khi giao bài.",
            type: "LIKERT",
            position: 1,
            weight: 1,
            scaleMin: 1,
            scaleMax: 5,
            options: [],
          },
        ],
      },
    ],
  };
  await tx.semester.create({
    data: {
      id: semesterId,
      code: semesterCode,
      name: "Học kỳ thực hành (DEMO)",
      startsOn: date(-60),
      endsOn: date(120),
    },
  });
  await tx.courseSection.createMany({ data: sections });
  await tx.teachingAssignment.createMany({
    data: sections.map(({ id: sectionId }, index) => ({
      sectionId,
      teacherId: context.instructorIds[index],
      isLead: true,
    })),
  });
  const studentsBySection = [0, 20, 40, 50, 55].map((offset, sectionIndex) =>
    Array.from({ length: sectionIndex === 4 ? 4 : 20 }, (_, index) => {
      const position = sectionIndex === 0 ? (index + 1) % 20 : index;
      return context.studentIds[(offset + position) % 60];
    }),
  );
  await tx.enrollment.createMany({
    data: sections.flatMap(({ id: sectionId }, index) =>
      studentsBySection[index].map((studentId) => ({
        id: id(`enrollment:${sectionId}:${studentId}`),
        sectionId,
        studentId,
        registeredAt: date(-45),
      })),
    ),
  });
  await tx.surveyTemplate.create({
    data: {
      id: templateId,
      familyId: id("template-family"),
      version: 1,
      name: "Trải nghiệm học phần (DEMO)",
      status: "DA_KHOA",
      lockedAt: date(-30),
      createdAt: date(-33),
      createdById: context.qualityId,
      groups: {
        create: template.groups.map(({ questions, ...group }) => ({
          ...group,
          weight: Number(group.weight),
          questions: {
            create: questions.map((question) => ({
              id: question.id,
              label: question.label,
              type: question.type,
              position: question.position,
              weight: Number(question.weight),
              scaleMin: question.scaleMin,
              scaleMax: question.scaleMax,
              required: question.type === "LIKERT",
              allowNA: question.type === "LIKERT",
            })),
          },
        })),
      },
    },
  });

  for (const campaign of campaigns) {
    const { key, start, end, title, status, sectionIndexes, responseCounts } =
      campaign;
    const campaignId = id(`campaign:${key}`);
    const published = key === "published";
    const started = key !== "readiness";
    const sectionIds = sectionIndexes.map((index) => sections[index].id);
    const pairs = sectionIndexes.flatMap((index) =>
      studentsBySection[index].map((studentId) => ({
        sectionId: sections[index].id,
        studentId,
      })),
    );
    const snapshotHash = hashCampaignCohort(sectionIds, pairs);
    const history: {
      from: CampaignStatus;
      to: CampaignStatus;
      action: string;
      by: string | null;
      when: number;
    }[] = [
      {
        from: "NHAP",
        to: "CHO_XAC_NHAN_DL",
        action: "SUBMIT",
        by: context.qualityId,
        when: Math.min(start - 4, -1),
      },
    ];
    if (started)
      history.push(
        {
          from: "CHO_XAC_NHAN_DL",
          to: "CHO_DUYET",
          action: "CONFIRM",
          by: context.trainingId,
          when: start - 3,
        },
        {
          from: "CHO_DUYET",
          to: "DA_DUYET",
          action: "APPROVE",
          by: context.leadershipId,
          when: start - 1,
        },
        {
          from: "DA_DUYET",
          to: "DANG_MO",
          action: "AUTO_OPEN",
          by: null,
          when: start,
        },
      );
    if (published)
      history.push(
        {
          from: "DANG_MO",
          to: "DA_DONG",
          action: "AUTO_CLOSE",
          by: null,
          when: end,
        },
        {
          from: "DA_DONG",
          to: "DA_TONG_HOP",
          action: "RESULTS_AGGREGATE",
          by: context.qualityId,
          when: end + 1,
        },
        {
          from: "DA_TONG_HOP",
          to: "DA_CONG_BO",
          action: "RESULTS_PUBLISH",
          by: context.qualityId,
          when: end + 2,
        },
      );
    await tx.surveyCampaign.create({
      data: {
        id: campaignId,
        title,
        semesterId,
        templateId,
        scope: "SECTIONS",
        startsAt: date(start),
        endsAt: date(end),
        status,
        minResponses: minimumResponses,
        minRate: minimumRate,
        warningScore,
        explanationDays,
        createdById: context.qualityId,
        createdAt: date(history[0].when - 1),
        approvedById: started ? context.leadershipId : null,
        approvedAt: started ? date(start - 1) : null,
        openedAt: started ? date(start) : null,
        openedSnapshotHash: started ? snapshotHash : null,
        revision: history.length + 1,
      },
    });
    await tx.campaignSection.createMany({
      data: sectionIds.map((sectionId) => ({ campaignId, sectionId })),
    });
    await tx.campaignHistory.createMany({
      data: history.map(({ from, to, action, by, when }, index) => ({
        id: id(`history:${key}:${index}`),
        campaignId,
        actorId: by,
        ...(action === "AUTO_OPEN" && systemEvent("campaign.open")),
        ...(action === "AUTO_CLOSE" && systemEvent("campaign.close")),
        fromStatus: from,
        toStatus: to,
        action,
        occurredAt: date(when),
        campaignRevision: index + 2,
        reason: "Dữ liệu lịch sử giả cho kịch bản DEMO.",
      })),
    });
    if (!started) continue;
    await tx.campaignDataConfirmation.create({
      data: {
        id: id(`confirmation:${key}`),
        campaignId,
        campaignRevision: 3,
        status: "DA_XAC_NHAN",
        confirmedById: context.trainingId,
        occurredAt: date(start - 3),
        snapshotHash,
        sectionCount: sectionIds.length,
        pairCount: pairs.length,
        warnings: [],
      },
    });
    const submittedDate = date(start + 1);
    for (const sectionIndex of sectionIndexes) {
      const sectionId = sections[sectionIndex].id;
      const students = studentsBySection[sectionIndex];
      const responseCount = responseCounts[sectionIndex];
      await tx.surveyTask.createMany({
        data: students.map((studentId, index) => ({
          id: id(`task:${key}:${sectionId}:${studentId}`),
          campaignId,
          sectionId,
          studentId,
          status: index < responseCount ? "DONE" : "PENDING",
          doneDate: index < responseCount ? submittedDate : null,
        })),
      });

      // Phiếu và đáp án chỉ dùng số đếm của lớp. Không nhận danh sách sinh viên hay SurveyTask.
      const responses = Array.from({ length: responseCount }, () => ({
        id: randomUUID(),
        campaignId,
        sectionId,
        submittedDate,
      }));
      const points = publishedPoints[sectionIndex];
      const numericAnswers = responses.flatMap(({ id: responseId }, index) =>
        ["learning", "assessment"].map((question) => ({
          responseId,
          questionId: id(`question:${question}`),
          valueNumber: points.low + Number(index < points.highCount),
        })),
      );
      const textAnswers = responses
        .slice(0, 3)
        .map(({ id: responseId }, index) => ({
          responseId,
          questionId: id("question:comment"),
          valueText: comments[(sectionIndex + index) % comments.length],
          moderationStatus: published
            ? ("HIEN_THI" as const)
            : ("CHO_KIEM_DUYET" as const),
        }));
      await tx.surveyResponse.createMany({ data: responses });
      await tx.surveyAnswer.createMany({
        data: [...numericAnswers, ...textAnswers],
      });
      if (!published) continue;

      const teacherId = context.instructorIds[sectionIndex];
      const score = calculateSurveyScore(
        template,
        [
          ...numericAnswers.map(({ questionId, valueNumber }) => ({
            questionId,
            valueNumber,
          })),
          ...textAnswers.map(({ questionId }) => ({
            questionId,
            hasText: true,
          })),
        ],
        {
          responseCount,
          taskCount: students.length,
          doneTaskCount: responseCount,
          minResponses: minimumResponses,
          minRate: minimumRate,
        },
      );
      const details: SurveyAggregateDetails = {
        version: 2,
        templateId,
        template,
        teacherIds: [teacherId],
        bands: [...DEFAULT_SURVEY_RATING_BANDS],
        score,
      };
      await tx.aggregateResult.create({
        data: {
          id: id(`result:${sectionId}`),
          campaignId,
          sectionId,
          responseCount,
          taskCount: students.length,
          participationRate: score.participationRate,
          overallScore: score.overallScore,
          eligibleToPublish: score.eligibleToPublish,
          details: details as unknown as Prisma.InputJsonObject,
          aggregatedAt: date(end + 1),
        },
      });
      if (
        score.eligibleToPublish &&
        score.overallScore !== null &&
        score.overallScore < warningScore
      )
        await tx.improvementPlan.create({
          data: {
            id: id(`improvement:${sectionId}`),
            campaignId,
            sectionId,
            teacherId,
            dueAt: date(end + 2 + explanationDays),
          },
        });
    }
  }
  await tx.systemSetting.create({
    data: { key: markerKey, value: { version: 1, demo: true } },
  });
  return { created: true };
}
