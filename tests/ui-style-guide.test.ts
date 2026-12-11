import { afterEach, describe, expect, it, vi } from "vitest";
import StyleGuidePage from "@/app/dev/style-guide/page";

afterEach(() => vi.unstubAllEnvs());

describe("TC-UI-06 — thư viện giao diện", () => {
  it("trả 404 ở production trước khi kết xuất nội dung", () => {
    vi.stubEnv("NODE_ENV", "production");
    expect(StyleGuidePage).toThrow("NEXT_HTTP_ERROR_FALLBACK;404");
  });

  it("kết xuất ở development", () => {
    vi.stubEnv("NODE_ENV", "development");
    expect(StyleGuidePage().type).toBe("main");
  });
});
