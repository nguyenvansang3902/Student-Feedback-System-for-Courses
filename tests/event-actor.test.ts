import { describe, expect, it } from "vitest";
import { eventActorLabel, systemEvent } from "../src/server/policies/event-actor";

describe("TC-CH-01 — tác nhân ghi lịch sử", () => {
  it("tác vụ tự động ghi tên tác vụ và không gắn tài khoản", () => {
    expect(systemEvent("feedback.escalate")).toEqual({
      actorType: "SYSTEM", actorId: null, jobName: "feedback.escalate",
    });
    expect(() => systemEvent("unknown" as never)).toThrow();
  });
  it("chỉ hiện tên người có căn cứ, giữ nhãn ẩn danh khi được yêu cầu", () => {
    expect(eventActorLabel("SYSTEM")).toBe("Hệ thống");
    expect(eventActorLabel("USER", "Sinh viên ẩn danh")).toBe("Sinh viên ẩn danh");
    expect(eventActorLabel(null, "Tài khoản được nhập")).toBe("Chưa xác định");
    expect(eventActorLabel("USER", null)).toBe("Chưa xác định");
  });
});
