import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";

// Bản gốc và bằng chứng kiểm định trích nguyên văn câu cần sửa.
const historical = new Set([
  "docs/ASTRA_PROMPT.md",
  "docs/goc/prompt_toi_thuong_chot_ban_cuoi.md",
  "docs/KIEM_DINH_ASTRA.md",
  "docs/astra/PHU_LUC_ASTRA_1.md",
]);
const errors = [];
for (const root of ["src", "docs"]) {
  for (const item of readdirSync(root, { recursive: true })) {
    const file = root + "/" + item.replaceAll("\\", "/");
    if (
      !/\.(?:tsx?|jsx?|md|mdx|html)$/i.test(file) ||
      historical.has(file) ||
      file.startsWith("src/generated/")
    )
      continue;
    const content = readFileSync(file, "utf8").normalize("NFC");
    if (/ẩn\s+danh\s+hoàn\s+toàn|không\s+ai\s+biết/iu.test(content))
      errors.push(file);
  }
}
assert.equal(
  errors.length,
  0,
  "Cần làm rõ mô tả danh tính tại " + errors.join(", "),
);
console.log(
  "TC-CH-14: đã kiểm tra câu chữ về danh tính trong ứng dụng và tài liệu.",
);
