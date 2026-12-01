/** Tác vụ nội bộ có thể ghi nhật ký bằng tên cố định của tác vụ. */
const jobs = [
  "campaign.open",
  "campaign.close",
  "feedback.escalate",
  "campaign.email",
  "notification.email",
  "improvement.required",
  "survey.anomaly",
] as const;
type JobName = (typeof jobs)[number];

export function systemEvent(jobName: JobName) {
  if (!jobs.includes(jobName)) throw new Error("Tác vụ hệ thống chưa được khai báo.");
  return { actorType: "SYSTEM", jobName, actorId: null } as const;
}

export function eventActorLabel(type: string | null, userLabel?: string | null): string {
  if (type === "SYSTEM") return "Hệ thống";
  if (type === "USER" && userLabel) return userLabel;
  return "Chưa xác định";
}
