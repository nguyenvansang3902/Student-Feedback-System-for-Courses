export const MIN_PUBLICATION_RESPONSES = 3;

/** Đợt cũ có thể đã lưu ngưỡng 1 hoặc 2. */
export function publicationMinimum(configured: number): number {
  return Math.max(MIN_PUBLICATION_RESPONSES, configured);
}
