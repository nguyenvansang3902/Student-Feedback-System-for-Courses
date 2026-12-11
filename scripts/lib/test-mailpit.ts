import { execFileSync } from "node:child_process";

function loopbackPort(containerPort: number): number {
  const output = execFileSync(
    "docker",
    ["compose", "port", "mailpit", String(containerPort)],
    {
      encoding: "utf8",
      timeout: 15000,
      windowsHide: true,
    },
  ).trim();
  const match = /^127\.0\.0\.1:(\d+)$/.exec(output);
  if (!match)
    throw new Error("Cổng Mailpit của Compose thử phải gắn với 127.0.0.1.");
  return Number(match[1]);
}

export function testMailpitOrigin(): string {
  if (
    !["127.0.0.1", "localhost"].includes(
      process.env.SMTP_HOST ?? "127.0.0.1",
    ) ||
    loopbackPort(1025) !== Number(process.env.SMTP_PORT ?? 1025)
  )
    throw new Error("SMTP thử không khớp Mailpit của dự án Compose đang chạy.");
  return "http://127.0.0.1:" + loopbackPort(8025);
}
