import { describe, expect, it } from "vitest";
import {
  campaignAcademicYears,
  standardSemesters,
} from "../src/server/services/campaign-calendar";

describe("Lịch tạo đợt khảo sát", () => {
  it("dịch đúng một năm vào giao thừa theo giờ Việt Nam", () => {
    expect(campaignAcademicYears(new Date("2026-12-31T16:59:59Z"))).toEqual({
      currentYear: 2026,
      years: [2023, 2024, 2025, 2026, 2027, 2028],
    });
    expect(campaignAcademicYears(new Date("2026-12-31T17:00:00Z"))).toEqual({
      currentYear: 2027,
      years: [2024, 2025, 2026, 2027, 2028, 2029],
    });
  });
  it("tạo ba học kỳ kể cả sau năm cuối của lịch cũ", () => {
    expect(
      standardSemesters(2050).map((term) => [
        term.code,
        term.startsOn.toISOString().slice(0, 10),
        term.endsOn.toISOString().slice(0, 10),
      ]),
    ).toEqual([
      ["HKI-2050", "2050-09-01", "2051-01-31"],
      ["HKII-2050", "2051-02-01", "2051-06-30"],
      ["HKIII-2050", "2051-07-01", "2051-08-31"],
    ]);
  });
});
