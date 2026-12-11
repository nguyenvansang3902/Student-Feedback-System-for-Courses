"use client";

import { ChevronLeft, CircleAlert, Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type InputHTMLAttributes,
} from "react";
import { Button, buttonClass } from "../design/primitives";
import { authRequest, restoreSession } from "./auth-client";
import { AuthNotice } from "./auth-notice";
import { authDestination } from "./destination";
import { focusRing } from "./auth-shell";
import { useClientReady } from "./use-client-ready";

type Mode =
  "login" | "forgot" | "request-activation" | "reset" | "activate" | "change";
type Errors = Record<string, string>;

function Field({
  label,
  error,
  hint,
  ...input
}: InputHTMLAttributes<HTMLInputElement> & {
  name: string;
  label: string;
  error?: string;
  hint?: string;
}) {
  const [visible, setVisible] = useState(false);
  const password = input.type === "password";
  const hintId = hint ? `${input.name}-hint` : "";
  const errorId = error ? `${input.name}-error` : "";
  return (
    <div>
      <label
        htmlFor={input.name}
        className="mb-2 block text-sm font-semibold text-app-ink"
      >
        {label}
      </label>
      <div className="relative">
        <input
          {...input}
          id={input.name}
          type={password && visible ? "text" : input.type}
          aria-invalid={error ? true : undefined}
          aria-describedby={
            [hintId, errorId].filter(Boolean).join(" ") || undefined
          }
          className={`ui-control ui-focus ui-interactive min-h-12 text-base ${password ? "pr-24" : ""}`}
        />
        {password && (
          <button
            type="button"
            disabled={input.disabled}
            onClick={() => setVisible(!visible)}
            aria-label={
              visible
                ? `Ẩn ${label.toLowerCase()}`
                : `Hiện ${label.toLowerCase()}`
            }
            aria-pressed={visible}
            className={`absolute top-1/2 right-1.5 inline-flex min-h-9 -translate-y-1/2 items-center gap-1.5 rounded-app-control px-2.5 text-xs font-semibold text-app-primary hover:bg-app-primary-50 disabled:cursor-wait ${focusRing}`}
          >
            {visible ? (
              <EyeOff aria-hidden="true" className="size-4 shrink-0" />
            ) : (
              <Eye aria-hidden="true" className="size-4 shrink-0" />
            )}
            {visible ? "Ẩn" : "Hiện"}
          </button>
        )}
      </div>
      {hint && (
        <p
          id={hintId}
          className="ui-wrap mt-2 text-xs leading-5 text-app-muted"
        >
          {hint}
        </p>
      )}
      {error && (
        <p
          id={errorId}
          className="ui-wrap mt-2 flex items-start gap-1.5 text-sm leading-6 text-app-danger"
        >
          <CircleAlert aria-hidden="true" className="mt-1 size-4 shrink-0" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}

const buttonLabels: Record<Mode, string> = {
  login: "Đăng nhập",
  forgot: "Gửi liên kết đặt lại mật khẩu",
  "request-activation": "Gửi liên kết kích hoạt",
  reset: "Đặt lại mật khẩu",
  activate: "Kích hoạt tài khoản",
  change: "Lưu mật khẩu mới",
};
const endpoints: Record<Mode, string> = {
  login: "/api/auth/login",
  forgot: "/api/auth/forgot-password",
  "request-activation": "/api/auth/request-activation",
  reset: "/api/auth/reset-password",
  activate: "/api/auth/activate",
  change: "/api/auth/change-password",
};

export function AuthForm({
  mode,
  token,
  mailpitUrl,
}: {
  mode: Mode;
  token?: string;
  mailpitUrl?: string;
}) {
  const clientReady = useClientReady();
  const [busy, setBusy] = useState(false);
  const [restoring, setRestoring] = useState(mode === "login");
  const [errors, setErrors] = useState<Errors>({});
  const [message, setMessage] = useState("");
  const [complete, setComplete] = useState(false);
  const submitting = useRef(false);
  const messageRef = useRef<HTMLDivElement>(null);
  const activationRequest = mode === "request-activation";
  const emailRequest = mode === "forgot" || activationRequest;
  const newPassword =
    mode === "reset" || mode === "activate" || mode === "change";

  useEffect(() => {
    if (mode !== "login") return;
    let active = true;
    void restoreSession().then((user) => {
      if (!active) return;
      if (user) window.location.replace(authDestination(user));
      else setRestoring(false);
    });
    return () => {
      active = false;
    };
  }, [mode]);

  function clearFieldError(event: FormEvent<HTMLFormElement>) {
    if (!(event.target instanceof HTMLInputElement)) return;
    const name = event.target.name;
    setErrors((previous) => {
      const next = { ...previous };
      delete next[name];
      return next;
    });
    setMessage("");
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!clientReady || submitting.current || restoring) return;
    const form = event.currentTarget;
    const values = new FormData(form);
    const get = (name: string) => String(values.get(name) ?? "");
    const nextErrors: Errors = {};
    const body: Record<string, string> = {};
    if (mode === "login") {
      body.identifier = get("identifier").trim();
      body.password = get("password");
      if (!body.identifier)
        nextErrors.identifier = "Nhập tài khoản hoặc email.";
      if (!body.password) nextErrors.password = "Nhập mật khẩu.";
      else if (new TextEncoder().encode(body.password).length > 72)
        nextErrors.password =
          "Mật khẩu vượt quá giới hạn 72 byte. Ký tự có dấu có thể chiếm nhiều byte.";
    }
    if (emailRequest) {
      body.email = get("email").trim();
      if (!body.email)
        nextErrors.email = "Nhập email đã được cấp cho tài khoản.";
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email))
        nextErrors.email = "Email chưa đúng định dạng.";
    }
    if (mode === "change") {
      body.currentPassword = get("currentPassword");
      if (!body.currentPassword)
        nextErrors.currentPassword = "Nhập mật khẩu hiện tại.";
      else if (new TextEncoder().encode(body.currentPassword).length > 72)
        nextErrors.currentPassword = "Mật khẩu vượt quá giới hạn 72 byte.";
    }
    if (newPassword) {
      body.newPassword = get("newPassword");
      if (body.newPassword.length < 10)
        nextErrors.newPassword = "Mật khẩu mới cần có ít nhất 10 ký tự.";
      else if (new TextEncoder().encode(body.newPassword).length > 72)
        nextErrors.newPassword =
          "Mật khẩu vượt quá giới hạn 72 byte. Hãy dùng mật khẩu ngắn hơn.";
      if (get("confirmation") !== body.newPassword)
        nextErrors.confirmation = "Mật khẩu xác nhận chưa trùng khớp.";
    }
    if (mode === "activate" || mode === "reset") {
      if (!token) {
        setMessage("Liên kết chưa hợp lệ. Hãy yêu cầu một liên kết mới.");
        return;
      }
      body.token = token;
    }
    setErrors(nextErrors);
    setMessage("");
    if (Object.keys(nextErrors).length) {
      form
        .querySelector<HTMLInputElement>(
          `[name="${Object.keys(nextErrors)[0]}"]`,
        )
        ?.focus();
      return;
    }
    submitting.current = true;
    setBusy(true);
    try {
      const { response, result } = await authRequest(
        endpoints[mode],
        body,
        mode === "change",
      );
      if (!response.ok) {
        setMessage(
          result.message || "Yêu cầu chưa thực hiện được. Vui lòng thử lại.",
        );
        requestAnimationFrame(() => messageRef.current?.focus());
        return;
      }
      if (mode === "login") {
        form.reset();
        window.location.replace(authDestination(result));
        return;
      }
      form.reset();
      setComplete(true);
      setMessage(
        activationRequest
          ? `Nếu email thuộc tài khoản đang chờ kích hoạt, liên kết sẽ được gửi.${mailpitUrl ? "" : " Hãy kiểm tra hộp thư và thư rác."}`
          : emailRequest
            ? "Nếu email phù hợp với một tài khoản đủ điều kiện, liên kết hướng dẫn sẽ được gửi. Vui lòng kiểm tra hộp thư và thư rác."
            : mode === "activate"
              ? "Tài khoản đã được kích hoạt. Vui lòng đăng nhập bằng mật khẩu vừa tạo."
              : "Mật khẩu đã được cập nhật. Vui lòng đăng nhập lại bằng mật khẩu mới.",
      );
      requestAnimationFrame(() => messageRef.current?.focus());
    } catch {
      setMessage(
        "Chưa kết nối được với máy chủ. Hãy kiểm tra kết nối và thử lại.",
      );
      requestAnimationFrame(() => messageRef.current?.focus());
    } finally {
      submitting.current = false;
      setBusy(false);
    }
  }

  return (
    <div>
      {restoring && (
        <AuthNotice tone="info" className="mb-5">
          Đang kiểm tra phiên đăng nhập…
        </AuthNotice>
      )}
      {message && (
        <AuthNotice
          ref={messageRef}
          tabIndex={-1}
          tone={complete ? (activationRequest ? "info" : "success") : "danger"}
          className="mb-5"
        >
          {message}
        </AuthNotice>
      )}
      {!complete && (
        <form
          method="post"
          onSubmit={submit}
          onChange={clearFieldError}
          noValidate
          aria-busy={!clientReady || busy || restoring}
          className="space-y-4"
        >
          {mode === "login" && (
            <>
              <Field
                name="identifier"
                label="Tài khoản hoặc email"
                autoComplete="username"
                autoCapitalize="none"
                spellCheck={false}
                required
                disabled={!clientReady || busy || restoring}
                error={errors.identifier}
              />
              <Field
                name="password"
                label="Mật khẩu"
                type="password"
                autoComplete="current-password"
                required
                disabled={!clientReady || busy || restoring}
                error={errors.password}
              />
            </>
          )}
          {emailRequest && (
            <Field
              name="email"
              label="Email tài khoản"
              type="email"
              autoComplete="email"
              autoCapitalize="none"
              spellCheck={false}
              required
              disabled={!clientReady || busy}
              error={errors.email}
            />
          )}
          {mode === "change" && (
            <Field
              name="currentPassword"
              label="Mật khẩu hiện tại"
              type="password"
              autoComplete="current-password"
              required
              disabled={!clientReady || busy}
              error={errors.currentPassword}
            />
          )}
          {newPassword && (
            <>
              <Field
                name="newPassword"
                label="Mật khẩu mới"
                type="password"
                autoComplete="new-password"
                required
                minLength={10}
                disabled={!clientReady || busy}
                error={errors.newPassword}
                hint="Ít nhất 10 ký tự, tối đa 72 byte. Ký tự có dấu có thể chiếm nhiều byte."
              />
              <Field
                name="confirmation"
                label="Nhập lại mật khẩu mới"
                type="password"
                autoComplete="new-password"
                required
                disabled={!clientReady || busy}
                error={errors.confirmation}
              />
            </>
          )}
          {mode === "login" && (
            <div className="text-right">
              <Link
                href="/quen-mat-khau"
                className={`inline-flex min-h-7 items-center rounded-app-control text-sm font-semibold text-app-primary hover:underline ${focusRing}`}
              >
                Quên mật khẩu?
              </Link>
            </div>
          )}
          <Button
            type="submit"
            disabled={!clientReady || busy || restoring}
            pending={busy}
            size="lg"
            className="w-full"
          >
            {busy ? "Đang xử lý…" : buttonLabels[mode]}
          </Button>
        </form>
      )}
      {activationRequest && mailpitUrl && (
        <p className="mt-4 text-sm leading-6 text-app-muted">
          Thư kích hoạt của bản chạy cục bộ đến{" "}
          <a
            href={mailpitUrl}
            target="_blank"
            rel="noreferrer"
            className={`inline-flex min-h-7 items-center rounded-app-control font-semibold text-app-primary underline underline-offset-4 ${focusRing}`}
          >
            hộp thư Mailpit
          </a>
          .
        </p>
      )}
      <div className="mt-5 border-t border-app-line pt-4 text-sm leading-7 text-app-muted">
        {mode === "login" ? (
          <>
            Lần đầu sử dụng?{" "}
            <Link
              href="/kich-hoat"
              className={`inline-flex min-h-7 items-center rounded-app-control font-semibold text-app-primary hover:underline ${focusRing}`}
            >
              Kích hoạt tài khoản
            </Link>
          </>
        ) : (
          <Link
            href="/dang-nhap"
            className={`inline-flex min-h-7 items-center gap-2 rounded-app-control font-semibold text-app-primary hover:underline ${focusRing}`}
          >
            <ChevronLeft aria-hidden="true" className="size-4 shrink-0" />
            Trở về đăng nhập
          </Link>
        )}
        {(mode === "reset" || mode === "activate") && !complete && (
          <p className="mt-2">
            <Link
              href={mode === "reset" ? "/quen-mat-khau" : "/kich-hoat"}
              className={`inline-flex min-h-7 items-center rounded-app-control text-app-primary underline underline-offset-4 ${focusRing}`}
            >
              Yêu cầu liên kết mới
            </Link>
          </p>
        )}
      </div>
    </div>
  );
}

export function TokenForm({
  purpose,
  mailpitUrl,
}: {
  purpose: "activate" | "reset";
  mailpitUrl?: string;
}) {
  const [token, setToken] = useState<string | null>(null);
  const read = useRef(false);
  const fragmentToken = useRef("");
  useEffect(() => {
    if (!read.current) {
      const raw = new URLSearchParams(window.location.hash.slice(1)).get(
        "token",
      );
      fragmentToken.current = raw && raw.length <= 1024 ? raw : "";
      read.current = true;
      window.history.replaceState(
        window.history.state,
        "",
        window.location.pathname,
      );
    }
    let active = true;
    void Promise.resolve().then(() => {
      if (active) setToken(fragmentToken.current);
    });
    return () => {
      active = false;
    };
  }, []);
  if (token === null)
    return <AuthNotice tone="info">Đang kiểm tra liên kết…</AuthNotice>;
  if (token) return <AuthForm mode={purpose} token={token} />;
  if (purpose === "activate")
    return <AuthForm mode="request-activation" mailpitUrl={mailpitUrl} />;
  return (
    <div>
      <AuthNotice tone="info">
        Hãy mở liên kết nhận qua email. Nếu liên kết bị thiếu hoặc hết hạn, hãy
        yêu cầu một liên kết mới.
      </AuthNotice>
      <Link href="/quen-mat-khau" className={`mt-5 ${buttonClass()}`}>
        Yêu cầu liên kết mới
      </Link>
    </div>
  );
}
