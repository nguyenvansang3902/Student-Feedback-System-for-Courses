type Grant = {
  role: string;
  scopeType: string;
  facultyId?: string | null;
  departmentId?: string | null;
};

export function addsSensitiveGrant(before: readonly Grant[], after: readonly Grant[]) {
  return after.some((grant) =>
    grant.role !== "SINH_VIEN" && grant.role !== "GIANG_VIEN" &&
    !before.some((old) => old.role === grant.role && old.scopeType === grant.scopeType &&
      (old.facultyId ?? null) === (grant.facultyId ?? null) &&
      (old.departmentId ?? null) === (grant.departmentId ?? null)),
  );
}
