/** BR-69: so sánh tài khoản, kể cả khi người đó đổi vai trò. */
export function hasSelfReviewConflict(
  userId: string,
  involvedIds: readonly (string | null)[],
) {
  return involvedIds.includes(userId);
}
