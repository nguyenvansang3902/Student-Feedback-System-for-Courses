import { z } from "zod";

const settings = z.object({
  IMPORT_MAX_BYTES: z.coerce.number().int().min(1).max(5_000_000).default(2 * 1024 * 1024),
  IMPORT_MAX_ROWS: z.coerce.number().int().min(1).max(20_000).default(2000),
  IMPORT_MAX_ACCOUNT_ROWS: z.coerce.number().int().min(1).max(20_000).default(500),
});

export function readImportLimits(env: Record<string, string | undefined>) {
  const parsed = settings.safeParse(env);
  if (!parsed.success) throw new Error("Cấu hình giới hạn nhập tệp không hợp lệ.");
  const { IMPORT_MAX_BYTES, IMPORT_MAX_ROWS, IMPORT_MAX_ACCOUNT_ROWS } = parsed.data;
  return {
    bytes: IMPORT_MAX_BYTES,
    rows: IMPORT_MAX_ROWS,
    accountRows: Math.min(IMPORT_MAX_ROWS, IMPORT_MAX_ACCOUNT_ROWS),
  };
}

/** Giới hạn mỗi mục theo phần còn lại của tệp và tỷ lệ giải nén 200:1. */
export function xlsxEntryBudget(compressedBytes: number, expandedSoFar: number) {
  return Math.min(8 * 1024 * 1024, 16 * 1024 * 1024 - expandedSoFar, compressedBytes * 200);
}

export const importLimits = readImportLimits(process.env);
