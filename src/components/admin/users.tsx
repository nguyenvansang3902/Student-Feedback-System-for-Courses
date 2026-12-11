"use client";
import Link from "next/link";
import { EditorialHeader } from "../design/editorial-header";
import { addsSensitiveGrant } from "@/lib/sensitive-grants";
import { Search, X } from "lucide-react";
import { useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import {
  Avatar,
  RoleBadge,
  StatusBadge,
  buttonClass,
} from "../design/primitives";
import { adminRequest, useAdminResource } from "./admin-client";
import {
  cleanRoles,
  RoleEditor,
  type RoleGrant,
  type Scopes,
} from "./role-editor";
import {
  buttonStyle,
  Field,
  inputStyle,
  Notice,
  Pager,
  secondaryStyle,
} from "./ui";
export type UserDTO = {
  id: string;
  loginCode: string;
  email: string;
  displayName: string;
  status: string;
  mustChangePassword: boolean;
  roles: RoleGrant[];
};
const statusLabels: Record<string, string> = {
  ACTIVE: "Đang hoạt động",
  DISABLED: "Đã khóa",
  PENDING_ACTIVATION: "Chờ kích hoạt",
};

const statusTones: Record<
  string,
  "success" | "danger" | "warning" | undefined
> = {
  ACTIVE: "success",
  DISABLED: "danger",
  PENDING_ACTIVATION: "warning",
};

function UserStatus({ status }: { status: string }) {
  return (
    <StatusBadge tone={statusTones[status]}>
      {statusLabels[status] ?? status}
    </StatusBadge>
  );
}

function UserIdentity({ user }: { user: UserDTO }) {
  return (
    <div className="flex min-w-0 items-start gap-3">
      <Avatar name={user.displayName} />
      <div className="min-w-0">
        <p className="wrap-anywhere font-semibold text-app-ink">
          {user.displayName}
        </p>
        <p className="mt-1 wrap-anywhere text-xs leading-5 text-app-muted">
          {user.loginCode}
        </p>
        <p className="wrap-anywhere text-xs leading-5 text-app-muted">
          {user.email}
        </p>
      </div>
    </div>
  );
}

function UserRoles({ roles }: { roles: RoleGrant[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {[...new Set(roles.map(({ role }) => role))].map((role) => (
        <RoleBadge key={role} role={role} />
      ))}
    </div>
  );
}

function EditUserLink({ user }: { user: UserDTO }) {
  return (
    <Link
      className="ui-focus inline-flex min-h-11 items-center rounded text-sm font-semibold text-app-primary underline"
      href={`/quan-tri/nguoi-dung/${user.id}`}
    >
      Xem / cập nhật<span className="sr-only"> {user.displayName}</span>
    </Link>
  );
}

export function UserList() {
  const [filter, setFilter] = useState({ search: "", status: "" });
  const [searchText, setSearchText] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const searchInput = useRef<HTMLInputElement>(null);
  const statusInput = useRef<HTMLSelectElement>(null);
  const query = new URLSearchParams({
    ...(filter.search ? { search: filter.search } : {}),
    ...(filter.status ? { status: filter.status } : {}),
    page: String(page),
    pageSize: "20",
  });
  const resource = useAdminResource<{ items: UserDTO[]; total: number }>(
    `/api/admin/users?${query}`,
  );
  function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFilter({ search: searchText.trim(), status });
    setPage(1);
  }
  function removeFilter(key: "search" | "status") {
    if (key === "search") setSearchText("");
    else setStatus("");
    setFilter({ ...filter, [key]: "" });
    setPage(1);
    (key === "search" ? searchInput : statusInput).current?.focus();
  }
  return (
    <div>
      <EditorialHeader
        title="Quản lý người dùng"
        description="Tạo tài khoản, quản lý trạng thái, vai trò và phạm vi."
        actions={
          <Link href="/quan-tri/nguoi-dung/tao" className={buttonStyle}>
            + Tạo tài khoản
          </Link>
        }
      />
      <form
        onSubmit={search}
        className="mt-6 grid items-end gap-4 rounded-app-card border border-app-line bg-app-surface p-4 sm:grid-cols-[minmax(0,1fr)_auto_auto] sm:p-5"
      >
        <div className="min-w-0 flex-1">
          <Field label="Tìm mã, email hoặc họ tên" id="user-search">
            <div className="relative">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-app-muted"
              />
              <input
                id="user-search"
                ref={searchInput}
                name="search"
                type="search"
                maxLength={100}
                value={searchText}
                onChange={(event) => setSearchText(event.target.value)}
                className={`${inputStyle} ps-9`}
              />
            </div>
          </Field>
        </div>
        <Field label="Trạng thái" id="user-status">
          <select
            id="user-status"
            ref={statusInput}
            name="status"
            value={status}
            onChange={(event) => setStatus(event.target.value)}
            className={inputStyle}
          >
            <option value="">Tất cả</option>
            {Object.entries(statusLabels).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </Field>
        <button className={secondaryStyle}>Tìm kiếm</button>
      </form>
      {(filter.search || filter.status) && (
        <ul
          aria-label="Bộ lọc đang áp dụng"
          className="mt-3 flex flex-wrap gap-2"
        >
          {(
            [
              ["search", filter.search],
              ["status", statusLabels[filter.status]],
            ] as const
          ).map(
            ([key, value]) =>
              value && (
                <li key={key} className="min-w-0 max-w-full">
                  <button
                    type="button"
                    className="ui-focus inline-flex min-h-11 max-w-full items-center gap-2 rounded-full border border-app-control bg-app-subtle px-3 text-start text-sm text-app-ink"
                    onClick={() => removeFilter(key)}
                    aria-label={`Bỏ bộ lọc ${key === "search" ? "tìm kiếm" : "trạng thái"} (${value})`}
                  >
                    <span className="wrap-anywhere">{value}</span>
                    <X className="size-4 shrink-0" aria-hidden="true" />
                  </button>
                </li>
              ),
          )}
        </ul>
      )}
      <Notice message={resource.error} error />
      {resource.loading && (
        <p role="status" className="py-8 text-sm text-app-muted">
          Đang tải danh sách…
        </p>
      )}
      {resource.data?.items.length === 0 && (
        <p
          role="status"
          className="mt-6 rounded-app-card border border-dashed border-app-control bg-app-surface p-5 text-sm text-app-muted"
        >
          Không có người dùng phù hợp. Thử dùng từ khóa khác hoặc bỏ bộ lọc.
        </p>
      )}
      {resource.data && resource.data.items.length > 0 && (
        <>
          <ul className="mt-6 space-y-3 md:hidden">
            {resource.data.items.map((user) => (
              <li
                key={user.id}
                className="rounded-app-card border border-app-line bg-app-surface p-4"
              >
                <UserIdentity user={user} />
                <div className="mt-3">
                  <UserRoles roles={user.roles} />
                </div>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <UserStatus status={user.status} />
                  <EditUserLink user={user} />
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-6 hidden overflow-x-auto rounded-app-card border border-app-line bg-app-surface md:block">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">Danh sách người dùng</caption>
              <thead className="bg-app-subtle text-xs text-app-muted">
                <tr>
                  <th scope="col" className="p-3">
                    Người dùng
                  </th>
                  <th scope="col" className="p-3">
                    Vai trò
                  </th>
                  <th scope="col" className="p-3">
                    Trạng thái
                  </th>
                  <th scope="col" className="p-3">
                    Thao tác
                  </th>
                </tr>
              </thead>
              <tbody>
                {resource.data.items.map((user) => (
                  <tr key={user.id} className="border-t border-app-line">
                    <td className="p-3">
                      <UserIdentity user={user} />
                    </td>
                    <td className="p-3">
                      <UserRoles roles={user.roles} />
                    </td>
                    <td className="p-3">
                      <UserStatus status={user.status} />
                    </td>
                    <td className="p-3">
                      <EditUserLink user={user} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Pager page={page} total={resource.data.total} change={setPage} />
        </>
      )}
    </div>
  );
}

function UserActionDialog({
  title,
  target,
  description,
  busy,
  danger = true,
  onConfirm,
  children,
}: {
  title: string;
  target: UserDTO;
  description: string;
  busy: boolean;
  danger?: boolean;
  onConfirm: (values: FormData) => void;
  children?: ReactNode;
}) {
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const cancel = useRef<HTMLButtonElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const actionStyle = danger ? buttonClass({ variant: "danger" }) : buttonStyle;

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        disabled={busy}
        className={danger ? actionStyle : secondaryStyle}
        onClick={() => {
          dialog.current?.showModal();
          cancel.current?.focus();
        }}
      >
        {title}
      </button>
      <dialog
        ref={dialog}
        aria-labelledby={`${id}-title`}
        aria-describedby={`${id}-effects`}
        onClose={() => form.current?.reset()}
        className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-md overflow-y-auto rounded-app-card border border-app-line bg-app-surface p-0 text-app-ink shadow-app-overlay backdrop:bg-slate-950/50"
      >
        <form
          ref={form}
          method="post"
          className="space-y-4 p-5 sm:p-6"
          onSubmit={(event) => {
            event.preventDefault();
            if (busy) return;
            onConfirm(new FormData(event.currentTarget));
            dialog.current?.close();
          }}
        >
          <div>
            <h2
              id={`${id}-title`}
              className={`text-lg font-bold ${danger ? "text-app-danger" : "text-app-ink"}`}
            >
              {title}
            </h2>
            <p className="mt-1 wrap-anywhere text-sm font-medium text-app-text">
              {target.displayName} · {target.loginCode}
            </p>
          </div>
          <p
            id={`${id}-effects`}
            className={`rounded-lg p-3 text-sm leading-6 ${danger ? "bg-app-danger-soft text-app-danger" : "bg-app-subtle text-app-text"}`}
          >
            {description}
          </p>
          {children}
          <div className="flex flex-wrap justify-end gap-2">
            <button
              ref={cancel}
              type="button"
              className={secondaryStyle}
              onClick={() => dialog.current?.close()}
            >
              Hủy
            </button>
            <button type="submit" disabled={busy} className={actionStyle}>
              {title}
            </button>
          </div>
        </form>
      </dialog>
    </>
  );
}

export function UserEditor({
  userId,
  currentUserId,
}: {
  userId?: string;
  currentUserId: string;
}) {
  const [notice, setNotice] = useState("");
  const scopes = useAdminResource<Scopes>("/api/admin/scopes");
  const resource = useAdminResource<{ user: UserDTO }>(
    userId ? `/api/admin/users/${userId}` : "/api/admin/scopes",
  );
  return (
    <div>
      <Link
        href="/quan-tri/nguoi-dung"
        className="ui-focus inline-flex min-h-11 items-center rounded text-sm font-semibold text-app-primary"
      >
        ← Danh sách người dùng
      </Link>
      <h1 className="mt-4 text-3xl font-bold text-app-ink">
        {userId ? "Chi tiết người dùng" : "Tạo tài khoản"}
      </h1>
      <Notice message={resource.error ?? scopes.error} error />
      <Notice message={notice} />
      {resource.loading || scopes.loading ? (
        <p role="status" className="py-7 text-sm text-app-muted">
          Đang tải thông tin…
        </p>
      ) : (
        !resource.error &&
        !scopes.error && (
          <UserEditorForm
            key={userId ?? "new"}
            user={userId ? resource.data?.user : undefined}
            scopes={scopes.data}
            currentUserId={currentUserId}
            reload={resource.reload}
            notify={setNotice}
          />
        )
      )}
    </div>
  );
}

function UserEditorForm({
  user,
  scopes,
  currentUserId,
  reload,
  notify,
}: {
  user?: UserDTO;
  scopes?: Scopes;
  currentUserId: string;
  reload: () => void;
  notify: (message: string) => void;
}) {
  const [roles, setRoles] = useState<RoleGrant[]>(
    user?.roles ?? [{ role: "SINH_VIEN", scopeType: "GLOBAL" }],
  );
  const needsReason = addsSensitiveGrant(user?.roles ?? [], cleanRoles(roles));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const locked = user?.status === "DISABLED";
  async function mutate(
    path: string,
    body: Record<string, unknown>,
    success: string,
  ) {
    if (busy) return;
    setBusy(true);
    setError("");
    notify("");
    try {
      const result = await adminRequest<{ user?: UserDTO }>(path, body);
      notify(success);
      if (!user && result.user)
        window.location.replace(`/quan-tri/nguoi-dung/${result.user.id}`);
      else reload();
    } catch (caught) {
      setError(
        caught instanceof Error ? caught.message : "Chưa cập nhật được.",
      );
    } finally {
      setBusy(false);
    }
  }
  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const body = {
      roles: cleanRoles(roles),
      ...(needsReason
        ? { reason: String(data.get("grantReason") ?? "").trim() }
        : {}),
      stepUpCode: String(data.get("stepUpCode") ?? ""),
    };
    if (user)
      void mutate(
        `/api/admin/users/${user.id}/roles`,
        body,
        "Đã cập nhật vai trò. Các phiên của người dùng đã được thu hồi.",
      );
    else
      void mutate(
        "/api/admin/users",
        {
          ...body,
          loginCode: String(data.get("loginCode") ?? "").trim(),
          email: String(data.get("email") ?? "").trim(),
          displayName: String(data.get("displayName") ?? "").trim(),
        },
        "Đã tạo tài khoản chờ kích hoạt.",
      );
    const input = form.elements.namedItem("stepUpCode") as HTMLInputElement;
    input.value = "";
  }
  return (
    <div className="mt-7 space-y-6">
      <Notice message={error} error />
      <form
        onSubmit={save}
        className="space-y-5 rounded-app-card border border-app-line bg-app-surface p-5 sm:p-7"
        aria-busy={busy}
      >
        {user ? (
          <div className="flex flex-wrap items-start justify-between gap-4 rounded-xl bg-app-subtle p-4 text-sm">
            <UserIdentity user={user} />
            <UserStatus status={user.status} />
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2">
            <Field id="loginCode" label="Tài khoản">
              <input
                id="loginCode"
                name="loginCode"
                required
                maxLength={32}
                disabled={busy}
                className={inputStyle}
              />
            </Field>
            <Field id="email" label="Email">
              <input
                id="email"
                name="email"
                type="email"
                required
                maxLength={254}
                disabled={busy}
                className={inputStyle}
              />
            </Field>
            <div className="sm:col-span-2">
              <Field id="displayName" label="Họ và tên">
                <input
                  id="displayName"
                  name="displayName"
                  required
                  maxLength={160}
                  disabled={busy}
                  className={inputStyle}
                />
              </Field>
            </div>
            <p className="text-xs leading-6 text-app-muted sm:col-span-2">
              Tài khoản mới ở trạng thái chờ kích hoạt. Người dùng yêu cầu liên
              kết ở trang Kích hoạt tài khoản để tự tạo mật khẩu.
            </p>
          </div>
        )}
        <RoleEditor
          roles={roles}
          change={setRoles}
          scopes={scopes}
          disabled={busy || user?.id === currentUserId}
        />
        {needsReason && (
          <Field
            id="grantReason"
            label="Lý do cấp quyền"
            hint="Ghi căn cứ phân công trong 10 đến 500 ký tự. Tránh nhập mật khẩu, mã xác thực hoặc thông tin riêng tư."
          >
            <textarea
              id="grantReason"
              name="grantReason"
              required
              minLength={10}
              maxLength={500}
              rows={2}
              disabled={busy || user?.id === currentUserId}
              className={inputStyle}
            />
          </Field>
        )}
        <Field
          id="stepUpCode"
          label="Mã TOTP của quản trị viên đang đăng nhập"
          hint="Nhập mã hiện tại từ ứng dụng xác thực của quản trị viên thực hiện thao tác."
        >
          <input
            id="stepUpCode"
            name="stepUpCode"
            inputMode="numeric"
            autoComplete="one-time-code"
            pattern="[0-9]{6}"
            maxLength={6}
            required
            disabled={busy || user?.id === currentUserId}
            className={inputStyle}
          />
        </Field>
        {user?.id === currentUserId && (
          <p className="text-sm leading-7 text-app-muted">
            Cần quản trị viên khác cập nhật vai trò hoặc phạm vi của tài khoản
            đang đăng nhập.
          </p>
        )}
        <button
          disabled={busy || user?.id === currentUserId}
          className={buttonStyle}
        >
          {busy
            ? "Đang lưu…"
            : user
              ? "Lưu vai trò và phạm vi"
              : "Tạo tài khoản"}
        </button>
      </form>
      {user && (
        <section className="space-y-3 rounded-app-card border border-app-line bg-app-surface p-5 sm:p-7">
          <h2 className="text-lg font-bold text-app-ink">
            Trạng thái tài khoản
          </h2>
          <p className="text-sm leading-7 text-app-muted">
            Khóa tài khoản sẽ thu hồi mọi phiên. Mở khóa một tài khoản chưa có
            mật khẩu sẽ đưa tài khoản trở lại trạng thái chờ kích hoạt.
          </p>
          {user.id !== currentUserId && (
            <UserActionDialog
              busy={busy}
              danger={!locked}
              target={user}
              title={locked ? "Mở khóa tài khoản" : "Khóa tài khoản"}
              description={
                locked
                  ? "Người dùng có thể đăng nhập lại. Tài khoản chưa có mật khẩu sẽ trở về trạng thái chờ kích hoạt."
                  : "Tất cả phiên đăng nhập hiện tại sẽ kết thúc. Người dùng chỉ có thể đăng nhập lại sau khi tài khoản được mở khóa."
              }
              onConfirm={() =>
                void mutate(
                  `/api/admin/users/${user.id}/status`,
                  { status: locked ? "ACTIVE" : "DISABLED" },
                  "Đã cập nhật trạng thái tài khoản.",
                )
              }
            />
          )}
        </section>
      )}
      {user &&
        user.id !== currentUserId &&
        user.roles.some((grant) => grant.role === "ADMIN") && (
          <section className="space-y-3 rounded-app-card border border-app-line bg-app-surface p-5 sm:p-7">
            <h2 className="text-lg font-bold text-app-ink">
              Đặt lại xác thực hai bước
            </h2>
            <p className="text-sm leading-7 text-app-muted">
              Chỉ đặt lại sau khi đã xác minh yêu cầu của người dùng.
            </p>
            <UserActionDialog
              busy={busy}
              target={user}
              title="Đặt lại xác thực hai bước"
              description="Khóa xác thực và mã khôi phục cũ sẽ mất hiệu lực. Mọi phiên đăng nhập sẽ kết thúc và người dùng phải thiết lập lại xác thực hai bước. Thao tác được ghi vào nhật ký."
              onConfirm={(data) =>
                void mutate(
                  `/api/admin/users/${user.id}/reset-mfa`,
                  {
                    reason: String(data.get("reason") ?? "").trim(),
                    stepUpCode: String(data.get("resetStepUpCode") ?? ""),
                  },
                  "Đã đặt lại xác thực hai bước. Người dùng cần đăng nhập và thiết lập lại.",
                )
              }
            >
              <Field id="reason" label="Lý do">
                <textarea
                  id="reason"
                  name="reason"
                  required
                  minLength={5}
                  maxLength={500}
                  disabled={busy}
                  className={inputStyle}
                />
              </Field>
              <Field id="resetStepUpCode" label="Mã TOTP hiện tại">
                <input
                  id="resetStepUpCode"
                  name="resetStepUpCode"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  pattern="[0-9]{6}"
                  maxLength={6}
                  required
                  disabled={busy}
                  className={inputStyle}
                />
              </Field>
            </UserActionDialog>
          </section>
        )}
    </div>
  );
}
