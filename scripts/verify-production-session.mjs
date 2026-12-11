// TC-CH-13. Chỉ dùng tài khoản thử tạm thời trên loopback.
import assert from "node:assert/strict";
import { chromium } from "@playwright/test";
import { readFileSync } from "node:fs";
import { createHash, X509Certificate } from "node:crypto";
import { execFileSync } from "node:child_process";

const base = new URL(process.env.APP_URL);
assert(
  base.protocol === "https:" &&
    base.hostname === "127.0.0.1" &&
    base.href === base.origin + "/",
);
const certFile = process.env.NODE_EXTRA_CA_CERTS;
assert(
  certFile &&
    /^ASTRA3-[a-f0-9]{12}$/.test(process.env.ASTRA_TEST_LOGIN ?? "") &&
    process.env.ASTRA_TEST_PASSWORD,
);
const head = execFileSync(
  "curl",
  [
    "--fail",
    "--silent",
    "--show-error",
    "--noproxy",
    "*",
    "--cacert",
    certFile,
    "-I",
    new URL("/dang-nhap", base).href,
  ],
  { encoding: "utf8" },
);
for (const header of [
  "content-security-policy",
  "strict-transport-security",
  "x-content-type-options",
  "referrer-policy",
  "permissions-policy",
]) {
  assert(new RegExp("^" + header + ":", "im").test(head), header);
}
const csp = head
  .split(/\r?\n/)
  .find((line) => line.toLowerCase().startsWith("content-security-policy:"));
for (const directive of [
  "frame-ancestors 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
])
  assert(csp.includes(directive), directive);
assert(!csp.includes("'unsafe-eval'"));
for (const directive of csp
  .split(";")
  .filter((d) => d.includes("'unsafe-inline'")))
  assert(directive.trim().startsWith("style-src "));
const key = new X509Certificate(readFileSync(certFile)).publicKey.export({
  format: "der",
  type: "spki",
});
const pin = createHash("sha256").update(key).digest("base64");
const browser = await chromium.launch({
  args: ["--ignore-certificate-errors-spki-list=" + pin],
});
try {
  const page = await browser.newPage();
  await page.goto(new URL("/dang-nhap", base).href);
  await page
    .locator("input:not([type=password]):visible")
    .first()
    .fill(process.env.ASTRA_TEST_LOGIN);
  await page
    .locator("input[type=password]")
    .fill(process.env.ASTRA_TEST_PASSWORD);
  const login = page.waitForResponse(
    (r) => new URL(r.url()).pathname === "/api/auth/login",
  );
  await page.getByRole("button", { name: "Đăng nhập", exact: true }).click();
  assert.equal((await login).status(), 200);
  const context = page.context();
  const cookies = await context.cookies();
  for (const [name, path] of [
    ["sfs_access", "/"],
    ["sfs_refresh", "/api/auth"],
  ]) {
    const cookie = cookies.find((item) => item.name === name);
    assert(
      cookie &&
        cookie.httpOnly &&
        cookie.secure &&
        cookie.sameSite === "Lax" &&
        cookie.path === path,
      name,
    );
  }
  const me = new URL("/api/auth/me", base).href;
  assert.equal((await context.request.get(me)).status(), 200);
  const logout = new URL("/api/auth/logout", base).href;
  const denied = await context.request.post(logout, { data: {} });
  assert.equal(denied.status(), 403);
  assert.equal((await context.request.get(me)).status(), 200);
  assert.equal(
    (
      await context.request.post(logout, {
        data: {},
        headers: { origin: base.origin },
      })
    ).status(),
    200,
  );
  assert.equal((await context.request.get(me)).status(), 401);
  console.log(
    "TC-CH-13: HTTPS, curl -I, cookie phiên trong Chromium, từ chối ghi thiếu Origin và đăng xuất đúng Origin đều đạt.",
  );
} finally {
  await browser.close();
}
