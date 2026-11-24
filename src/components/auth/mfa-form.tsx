"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";
import { Clock3, KeyRound, Shield, ShieldCheck } from "lucide-react";
import { buttonClass } from "../design/primitives";
import { authDestination } from "./destination";
import { AuthNotice } from "./auth-notice";
import { LogoutButton } from "./logout-button";
import { useClientReady } from "./use-client-ready";
import {
  formatMfaSessionTime,
  mfaSetupClock,
  MfaSetupClockError,
  readMfaSetupTicket,
  type MfaSetupTicket,
} from "./mfa-setup-clock";

const primary = buttonClass();
const textAction =
  "ui-focus inline-flex min-h-11 items-center rounded-app-control text-sm font-semibold text-app-primary underline underline-offset-4 disabled:cursor-not-allowed disabled:opacity-55";
const codeField = "ui-control ui-focus font-mono tabular-nums";
const numericCode =
  "text-center tracking-[0.34em] [font-size:1.375rem] [padding-inline-start:calc(0.875rem_+_0.34em)]";

class MfaRequestError extends Error {
  constructor(
    message: string,
    public readonly status: number,
    public readonly code: string,
  ) {
    super(message);
  }
}

async function requestMfa(
  action: string,
  body: Record<string, string>,
  signal: AbortSignal,
) {
  const response = await fetch(`/api/auth/${action}`, {
    method: "POST",
    credentials: "same-origin",
    cache: "no-store",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal,
  });
  const value: unknown = await response.json().catch(() => ({}));
  const result =
    value && typeof value === "object"
      ? (value as Record<string, unknown>)
      : {};
  if (!response.ok) {
    throw new MfaRequestError(
      response.status === 401
        ? "Phiên xác thực đã hết hạn. Hãy đăng nhập lại."
        : typeof result.message === "string"
          ? result.message
          : "Chưa xác thực được. Hãy kiểm tra mã và thử lại.",
      response.status,
      typeof result.code === "string" ? result.code : "MFA_REQUEST_FAILED",
    );
  }
  return result;
}

export function MfaForm({
  mode,
  destination = "/tai-khoan",
  periodSeconds = mode === "verify" ? 30 : 60,
}: {
  mode: "setup" | "verify" | "period-change";
  destination?: string;
  periodSeconds?: 30 | 60;
}) {
  const clientReady = useClientReady();
  const changingPeriod = mode === "period-change";
  const hasSetup = mode !== "verify";
  const [setup, setSetup] = useState<MfaSetupTicket | null>(null);
  const [now, setNow] = useState(0);
  const [started, setStarted] = useState(false);
  const [setupEnded, setSetupEnded] = useState(false);
  const [setupNotice, setSetupNotice] = useState("");
  const [canRetrySetup, setCanRetrySetup] = useState(false);
  const [codes, setCodes] = useState<string[]>([]);
  const [saved, setSaved] = useState(false);
  const [recovery, setRecovery] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [periodChanged, setPeriodChanged] = useState(false);
  const [needsLogin, setNeedsLogin] = useState(false);
  const pending = useRef(false);
  const pendingAction = useRef("");
  const alertRef = useRef<HTMLDivElement>(null);
  const codeRef = useRef<HTMLInputElement>(null);
  const currentSetup = useRef<MfaSetupTicket | null>(null);
  const mounted = useRef(true);
  const stopped = useRef(false);
  const renewalBlocked = useRef(false);
  const activeRequest = useRef<AbortController | null>(null);
  const clock = setup ? mfaSetupClock(setup, now) : null;
  const usableSetup =
    !!setup &&
    !!clock &&
    !clock.qrExpired &&
    !clock.sessionExpired &&
    !setupEnded;
  const currentPeriod = setup?.periodSeconds ?? periodSeconds;

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      activeRequest.current?.abort();
    };
  }, []);

  const endSetup = useCallback((message?: string) => {
    stopped.current = true;
    currentSetup.current = null;
    setSetup(null);
    setSetupEnded(true);
    setSetupNotice("");
    setError(
      message ??
        (changingPeriod
          ? "Thời gian chuyển đổi đã hết. Về Tài khoản để kiểm tra chu kỳ đang dùng, hoặc nhập mã hiện tại để bắt đầu lại."
          : "Phiên thiết lập đã hết hạn. Đăng nhập lại để tiếp tục."),
    );
    if (codeRef.current) codeRef.current.value = "";
  }, [changingPeriod]);

  const requestSetup = useCallback(
    async (oldCode?: string) => {
      if (
        !clientReady ||
        pending.current ||
        stopped.current ||
        !mounted.current
      )
        return;
      const previous = currentSetup.current;
      if (changingPeriod && !previous && !oldCode) return;
      if (previous && mfaSetupClock(previous).sessionExpired) {
        endSetup();
        return;
      }
      if (previous && !mfaSetupClock(previous).renewDue) return;
      const renewing = !!previous;
      pending.current = true;
      pendingAction.current = changingPeriod ? "mfa-period-setup" : "mfa-setup";
      renewalBlocked.current = false;
      setCanRetrySetup(false);
      setStarted(true);
      setBusy(true);
      setError("");
      if (codeRef.current) codeRef.current.value = "";
      const controller = new AbortController();
      activeRequest.current = controller;
      const timeout = setTimeout(() => controller.abort(), 20_000);
      const requestedAt = Date.now();
      try {
        const result = await requestMfa(
          changingPeriod ? "mfa-period-setup" : "mfa-setup",
          oldCode ? { code: oldCode } : {},
          controller.signal,
        );
        if (!mounted.current || stopped.current) return;
        const ticket = readMfaSetupTicket(result, requestedAt);
        currentSetup.current = ticket;
        setSetup(ticket);
        setNow(Date.now());
        setSetupNotice(
          renewing
            ? "QR đã đổi. Quét lại QR mới trong ứng dụng trước khi nhập mã xác thực."
            : "QR tự cấp lại sau 60 giây. Khi QR đổi, cần quét lại trong ứng dụng.",
        );
      } catch (caught) {
        if (!mounted.current || stopped.current) return;
        if (
          caught instanceof MfaRequestError &&
          caught.code === "MFA_SETUP_WINDOW_TOO_SHORT"
        ) {
          endSetup(caught.message);
          requestAnimationFrame(() => alertRef.current?.focus());
          return;
        }
        renewalBlocked.current = true;
        setCanRetrySetup(true);
        if (
          changingPeriod &&
          caught instanceof MfaRequestError &&
          caught.code === "MFA_PERIOD_ALREADY_60"
        ) {
          stopped.current = true;
          currentSetup.current = null;
          setSetup(null);
          setError("");
          setPeriodChanged(true);
          return;
        }
        if (caught instanceof MfaRequestError && caught.status === 401)
          setNeedsLogin(true);
        if (
          (caught instanceof MfaRequestError &&
            (caught.status === 401 ||
              [
                "MFA_PERIOD_CHANGE_EXPIRED",
                "MFA_PERIOD_CHANGE_SESSION",
                "MFA_PERIOD_CODE_REQUIRED",
              ].includes(caught.code))) ||
          (caught instanceof MfaSetupClockError &&
            caught.code === "MFA_SESSION_EXPIRED")
        ) {
          endSetup();
        } else {
          setError(
            caught instanceof Error && caught.name !== "AbortError"
              ? caught.message
              : "Chưa tải được QR mới. Kiểm tra kết nối rồi bấm thử lại.",
          );
        }
      } finally {
        clearTimeout(timeout);
        pending.current = false;
        pendingAction.current = "";
        activeRequest.current = null;
        if (mounted.current) setBusy(false);
      }
    },
    [clientReady, changingPeriod, endSetup],
  );

  useEffect(() => {
    if (!hasSetup) return;
    const tick = () => {
      const ticket = currentSetup.current;
      if (!mounted.current || stopped.current || !ticket) return;
      const time = Date.now();
      setNow(time);
      const remaining = mfaSetupClock(ticket, time);
      if (remaining.qrExpired && codeRef.current) codeRef.current.value = "";
      // Để phản hồi xác nhận đang gửi hoàn tất, tránh làm mất mã khôi phục nếu server vừa bật MFA.
      if (
        remaining.sessionExpired &&
        !["mfa-confirm", "mfa-period-confirm"].includes(pendingAction.current)
      ) {
        endSetup();
      } else if (
        remaining.renewDue &&
        !pending.current &&
        !renewalBlocked.current
      ) {
        void requestSetup();
      }
    };
    const timer = setInterval(tick, 250);
    const onVisibility = () => {
      if (document.visibilityState === "visible") tick();
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [hasSetup, endSetup, requestSetup]);

  async function send(
    action: "mfa-confirm" | "mfa-verify" | "mfa-period-confirm",
    body: Record<string, string>,
  ) {
    if (!clientReady || pending.current || stopped.current || !mounted.current)
      return;
    pending.current = true;
    pendingAction.current = action;
    setBusy(true);
    setError("");
    const controller = new AbortController();
    activeRequest.current = controller;
    try {
      const result = await requestMfa(action, body, controller.signal);
      if (!mounted.current) return;
      if (action === "mfa-period-confirm") {
        if (result.periodSeconds !== 60)
          throw new Error(
            "Chưa nhận được xác nhận chu kỳ 60 giây. Hãy kiểm tra lại tài khoản.",
          );
        stopped.current = true;
        currentSetup.current = null;
        setSetup(null);
        setError("");
        setPeriodChanged(true);
      } else if (action === "mfa-confirm") {
        if (
          !Array.isArray(result.recoveryCodes) ||
          result.recoveryCodes.length !== 10 ||
          !result.recoveryCodes.every(
            (code: unknown) => typeof code === "string",
          )
        )
          throw new Error(
            "Không nhận đủ mã khôi phục. Liên hệ quản trị viên để kiểm tra.",
          );
        stopped.current = true;
        currentSetup.current = null;
        setSetup(null);
        setError("");
        setCodes(result.recoveryCodes);
      } else {
        window.location.replace(
          typeof result.purpose === "string" && result.purpose !== "FULL"
            ? authDestination({ purpose: result.purpose })
            : destination,
        );
      }
    } catch (caught) {
      if (!mounted.current) return;
      if (
        changingPeriod &&
        caught instanceof MfaRequestError &&
        caught.code === "MFA_PERIOD_ALREADY_60"
      ) {
        stopped.current = true;
        currentSetup.current = null;
        setSetup(null);
        setError("");
        setPeriodChanged(true);
        return;
      }
      if (caught instanceof MfaRequestError && caught.status === 401)
        setNeedsLogin(true);
      if (
        hasSetup &&
        caught instanceof MfaRequestError &&
        (caught.status === 401 ||
          ["MFA_PERIOD_CHANGE_EXPIRED", "MFA_PERIOD_CHANGE_SESSION"].includes(
            caught.code,
          ))
      ) {
        endSetup();
        return;
      }
      if (
        hasSetup &&
        caught instanceof MfaRequestError &&
        caught.code === "MFA_SETUP_EXPIRED"
      ) {
        const previous = currentSetup.current;
        if (previous) {
          const time = Date.now();
          const expired = { ...previous, qrDeadline: time, qrRenewAt: time };
          currentSetup.current = expired;
          renewalBlocked.current = false;
          setSetup(expired);
          setNow(time);
        }
        setError(
          "QR vừa hết hạn. Đang cấp QR mới; cần quét lại trước khi nhập mã.",
        );
        return;
      }
      setError(
        caught instanceof Error
          ? caught.message
          : "Chưa kết nối được máy chủ. Hãy thử lại.",
      );
      requestAnimationFrame(() => alertRef.current?.focus());
    } finally {
      pending.current = false;
      pendingAction.current = "";
      activeRequest.current = null;
      if (mounted.current) setBusy(false);
    }
  }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!clientReady) return;
    const form = event.currentTarget;
    const input = form.elements.namedItem("code") as HTMLInputElement;
    const code = input.value.trim();
    if (
      hasSetup &&
      (!currentSetup.current ||
        mfaSetupClock(currentSetup.current).qrExpired ||
        setupEnded)
    ) {
      input.value = "";
      if (!setupEnded) void requestSetup();
      return;
    }
    if (!code || (!recovery && !/^\d{6}$/.test(code))) {
      setError(
        recovery
          ? "Nhập một mã khôi phục chưa sử dụng."
          : "Nhập đủ 6 chữ số từ ứng dụng xác thực.",
      );
      input.focus();
      return;
    }
    void send(
      changingPeriod
        ? "mfa-period-confirm"
        : mode === "setup"
          ? "mfa-confirm"
          : "mfa-verify",
      { code },
    );
    input.value = "";
  }
  const HeadingIcon = periodChanged
    ? ShieldCheck
    : codes.length
      ? KeyRound
      : Shield;
  const restartSetup = mode === "setup" && setupEnded;
  return (
    <div className="min-w-0">
      <div className="flex items-center gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-app-control bg-app-primary-100 text-app-primary">
          <HeadingIcon aria-hidden="true" className="size-5" />
        </span>
        <h2 className="ui-wrap text-lg leading-tight font-bold text-app-ink">
          {periodChanged
            ? "Đã chuyển sang chu kỳ 60 giây"
            : changingPeriod
              ? "Chuyển mã xác minh sang 60 giây"
              : codes.length
                ? "Lưu mã khôi phục"
                : mode === "setup"
                  ? "Kết nối ứng dụng xác thực"
                  : "Xác minh bước thứ hai"}
        </h2>
      </div>
      {error && (
        <AuthNotice ref={alertRef} tabIndex={-1} className="mt-5">
          <p id="mfa-error-message">{error}</p>
          {!restartSetup && (!changingPeriod || needsLogin) && (
            <a
              href="/dang-nhap"
              className="ui-focus mt-1 inline-block rounded font-semibold underline underline-offset-4"
            >
              Đăng nhập lại
            </a>
          )}
        </AuthNotice>
      )}
      {periodChanged ? (
        <div className="mt-5 space-y-5">
          <p role="status" className="text-sm leading-7 text-app-muted">
            Từ lần đăng nhập tiếp theo, dùng mục mới có chu kỳ 60 giây trong ứng
            dụng xác thực. Có thể xóa mục 30 giây cũ. Các mã khôi phục hiện có
            vẫn dùng được.
          </p>
          <a href="/tai-khoan" className={primary}>
            Về tài khoản
          </a>
        </div>
      ) : changingPeriod && !setup ? (
        <form
          method="post"
          className="mt-5 space-y-5"
          aria-busy={!clientReady || busy}
          onSubmit={(event) => {
            event.preventDefault();
            if (!clientReady || pending.current) return;
            const input = event.currentTarget.elements.namedItem(
              "old-code",
            ) as HTMLInputElement;
            const code = input.value.trim();
            if (!/^\d{6}$/.test(code)) {
              setError("Nhập đủ 6 chữ số từ mục 30 giây hiện tại.");
              input.focus();
              return;
            }
            stopped.current = false;
            setSetupEnded(false);
            currentSetup.current = null;
            void requestSetup(code);
            input.value = "";
          }}
        >
          <p
            id="old-mfa-code-hint"
            className="text-sm leading-7 text-app-muted"
          >
            Xác nhận bằng mã hiện tại trước khi tạo QR mới. Nếu mã vừa dùng để
            đăng nhập, đợi mã mới xuất hiện.
          </p>
          <label
            htmlFor="old-mfa-code"
            className="block text-sm font-semibold text-app-ink"
          >
            Mã xác thực 30 giây hiện tại
          </label>
          <input
            id="old-mfa-code"
            name="old-code"
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={6}
            disabled={!clientReady || busy}
            aria-invalid={error ? true : undefined}
            aria-describedby={
              error
                ? "mfa-error-message old-mfa-code-hint"
                : "old-mfa-code-hint"
            }
            className={`${codeField} ${numericCode}`}
          />
          <button
            className={`${primary} w-full`}
            disabled={!clientReady || busy || needsLogin}
          >
            {busy ? "Đang xác nhận…" : "Tạo QR cho chu kỳ 60 giây"}
          </button>
          <a href="/tai-khoan" className={textAction}>
            Về tài khoản
          </a>
        </form>
      ) : codes.length > 0 ? (
        <div className="mt-5 space-y-5">
          <AuthNotice tone="success">
            <p>
              Xác thực hai bước đã bật. 10 mã dưới đây chỉ xuất hiện lần này.
              Lưu ở nơi riêng tư để dùng khi không mở được ứng dụng xác thực.
              Mỗi mã dùng được một lần.
            </p>
          </AuthNotice>
          <ul
            aria-label="Mười mã khôi phục"
            className="grid grid-cols-2 gap-2 rounded-app-control bg-app-subtle p-3 font-mono text-sm tabular-nums"
          >
            {codes.map((code) => (
              <li
                key={code}
                className="ui-wrap min-w-0 rounded-app-control border border-app-line bg-app-surface px-2 py-2.5 text-center text-app-ink"
              >
                {code}
              </li>
            ))}
          </ul>
          <label className="flex min-h-11 items-start gap-3 rounded-app-control border border-app-line p-3 text-sm leading-6 text-app-text">
            <input
              type="checkbox"
              checked={saved}
              disabled={!clientReady}
              onChange={(event) => setSaved(event.target.checked)}
              className="ui-focus mt-0.5 size-5 shrink-0 rounded accent-app-primary ring-1 ring-app-control"
            />
            Tôi đã lưu an toàn các mã khôi phục.
          </label>
          <button
            className={`${primary} w-full`}
            disabled={!clientReady || !saved}
            onClick={() => {
              setCodes([]);
              window.location.replace(destination);
            }}
          >
            Tiếp tục vào tài khoản
          </button>
        </div>
      ) : (
        <>
          <p className="mt-3 text-sm leading-7 text-app-muted">
            {changingPeriod
              ? "Thêm mục mới trong ứng dụng Mật Khẩu và giữ mục 30 giây đến khi xác nhận thành công. Quét QR mới vào mục có tên riêng để tránh ghi đè cấu hình đang dùng."
              : mode === "setup"
                ? `Quét QR bằng ứng dụng Mật Khẩu trên iPhone hoặc ứng dụng TOTP hỗ trợ chu kỳ ${currentPeriod} giây. Không chia sẻ QR hay khóa thiết lập.`
                : `Mở ứng dụng xác thực, lấy mã gồm 6 chữ số. Mã đổi mỗi ${currentPeriod} giây và chỉ được dùng một lần.`}
          </p>
          {hasSetup && !setup && !setupEnded && (
            <button
              className={`${primary} mt-6 w-full`}
              disabled={!clientReady || busy}
              onClick={() => void requestSetup()}
            >
              {busy
                ? "Đang tạo thiết lập…"
                : started
                  ? "Thử cấp QR mới"
                  : "Bắt đầu thiết lập"}
            </button>
          )}
          {setup && !setupEnded && (
            <div className="mt-5 rounded-app-card border border-app-line bg-app-subtle p-3 sm:p-4">
              <div className="mb-4 grid gap-2 text-xs text-app-text tabular-nums sm:grid-cols-2">
                <p
                  role="timer"
                  aria-label="Thời gian còn lại của mã QR"
                  className="flex flex-wrap items-center gap-x-1.5 gap-y-1 rounded-app-control bg-app-primary-100 px-3 py-2 text-app-primary-dark"
                >
                  <Clock3 aria-hidden="true" className="size-4 shrink-0" />
                  QR còn hiệu lực: <strong>{clock?.qrSeconds ?? 0} giây</strong>
                </p>
                <p
                  role="timer"
                  aria-label="Thời gian còn lại của phiên thiết lập"
                  className="rounded-app-control border border-app-line bg-app-surface px-3 py-2"
                >
                  Phiên thiết lập còn{" "}
                  <strong>
                    {formatMfaSessionTime(clock?.sessionSeconds ?? 0)}
                  </strong>
                </p>
              </div>
              {usableSetup ? (
                <>
                  <div className="mx-auto w-fit max-w-full rounded-app-control border border-app-line bg-app-surface p-3">
                    {/* QR tạo từ máy chủ cho riêng phiên thiết lập. */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={setup.qrDataUrl}
                      alt="Mã QR kết nối tài khoản với ứng dụng xác thực"
                      width={240}
                      height={240}
                      className="block h-auto max-w-full"
                    />
                  </div>
                  <p className="mt-4 text-sm font-semibold text-app-ink">
                    Hoặc nhập khóa này vào ứng dụng:
                  </p>
                  <p className="mt-2 break-all rounded-app-control border border-app-line bg-app-surface p-3 font-mono text-sm text-app-ink">
                    {setup.secret}
                  </p>
                  <p className="mt-3 text-xs leading-6 text-app-muted">
                    Ưu tiên quét QR để nhập đúng cấu hình. Nếu nhập khóa thủ
                    công, chọn mã theo thời gian, 6 chữ số, SHA-1 và chu kỳ{" "}
                    {currentPeriod} giây. Ứng dụng không cho chọn chu kỳ này cần
                    được thay bằng ứng dụng tương thích.
                  </p>
                </>
              ) : (
                <div
                  className="flex min-h-60 items-center justify-center rounded-app-control bg-app-surface px-4 text-center text-sm leading-7 text-app-muted"
                  role="status"
                >
                  {busy
                    ? "QR đã hết hạn. Đang cấp QR mới…"
                    : "QR đã hết hạn và không còn dùng được."}
                </div>
              )}
              <p
                className="mt-4 text-sm leading-6 text-app-muted"
                role="status"
              >
                {setupNotice}
              </p>
              {!usableSetup && !busy && canRetrySetup && (
                <button
                  type="button"
                  disabled={!clientReady}
                  className={`${primary} mt-4`}
                  onClick={() => void requestSetup()}
                >
                  Thử cấp QR mới
                </button>
              )}
            </div>
          )}
          {(mode === "verify" || setup) && (
            <form
              method="post"
              onSubmit={submit}
              className="mt-6 space-y-5"
              aria-busy={!clientReady || busy}
            >
              <label
                className="block text-sm font-semibold text-app-ink"
                htmlFor="mfa-code"
              >
                {recovery
                  ? "Mã khôi phục chưa dùng"
                  : changingPeriod
                    ? "Mã xác thực từ mục 60 giây mới"
                    : "Mã xác thực 6 chữ số"}
              </label>
              <input
                id="mfa-code"
                name="code"
                type="text"
                inputMode={recovery ? "text" : "numeric"}
                autoComplete={recovery ? "off" : "one-time-code"}
                maxLength={recovery ? 64 : 6}
                ref={codeRef}
                disabled={!clientReady || busy || (hasSetup && !usableSetup)}
                className={`${codeField} ${recovery ? "" : numericCode}`}
                aria-invalid={error ? true : undefined}
                aria-describedby={
                  error ? "mfa-error-message mfa-code-hint" : "mfa-code-hint"
                }
              />
              <p
                id="mfa-code-hint"
                className="text-xs leading-6 text-app-muted"
              >
                {recovery
                  ? "Dùng một trong các mã đã lưu khi thiết lập xác thực hai bước."
                  : `Nếu mã vừa được dùng, đợi mã mới ở chu kỳ ${currentPeriod} giây tiếp theo. Sai nhiều lần sẽ bị khóa tạm.`}
              </p>
              <button
                className={`${primary} w-full`}
                disabled={!clientReady || busy || (hasSetup && !usableSetup)}
              >
                {busy
                  ? "Đang xác thực…"
                  : changingPeriod
                    ? "Xác nhận chuyển sang 60 giây"
                    : "Xác nhận"}
              </button>
            </form>
          )}
          {mode === "verify" && (
            <button
              type="button"
              disabled={!clientReady || busy}
              onClick={() => {
                setRecovery(!recovery);
                setError("");
              }}
              className={`${textAction} mt-3 text-left`}
            >
              {recovery
                ? "Dùng mã từ ứng dụng xác thực"
                : "Tôi cần dùng mã khôi phục"}
            </button>
          )}
          {changingPeriod && (
            <button
              type="button"
              disabled={!clientReady || busy}
              className={`${textAction} mt-3 text-left`}
              onClick={async () => {
                if (pending.current) return;
                pending.current = true;
                setBusy(true);
                const controller = new AbortController();
                activeRequest.current = controller;
                const timeout = setTimeout(() => controller.abort(), 20_000);
                try {
                  await requestMfa("mfa-period-cancel", {}, controller.signal);
                  stopped.current = true;
                  currentSetup.current = null;
                  setSetup(null);
                  window.location.replace("/tai-khoan");
                } catch (caught) {
                  if (mounted.current)
                    setError(
                      caught instanceof Error
                        ? caught.message
                        : "Chưa hủy được chuyển đổi. Hãy thử lại.",
                    );
                } finally {
                  clearTimeout(timeout);
                  pending.current = false;
                  activeRequest.current = null;
                  if (mounted.current) setBusy(false);
                }
              }}
            >
              Hủy chuyển đổi, giữ cấu hình 30 giây
            </button>
          )}
        </>
      )}
      <div className="mt-6 border-t border-app-line pt-4">
        <LogoutButton label={restartSetup ? "Đăng nhập lại" : undefined} />
      </div>
    </div>
  );
}
