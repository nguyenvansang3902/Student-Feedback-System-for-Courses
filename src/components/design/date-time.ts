const dateTimeFormat = new Intl.DateTimeFormat("vi-VN", {
  timeZone: "Asia/Ho_Chi_Minh",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
});

export function formatVietnameseDateTime(value: string) {
  const time = Date.parse(value);
  return Number.isFinite(time) ? dateTimeFormat.format(time) : "—";
}
