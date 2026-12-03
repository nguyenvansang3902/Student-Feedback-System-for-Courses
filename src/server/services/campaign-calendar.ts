const vietnamYear = new Intl.DateTimeFormat("en", {
  timeZone: "Asia/Ho_Chi_Minh",
  year: "numeric",
});

export function campaignAcademicYears(now: Date) {
  const currentYear = Number(vietnamYear.format(now));
  const years = Array.from(
    { length: 6 },
    (_, index) => currentYear - 3 + index,
  );
  return { currentYear, years };
}

export function standardSemesters(year: number) {
  const next = year + 1;
  return [
    { roman: "I", start: `${year}-09-01`, end: `${next}-01-31` },
    { roman: "II", start: `${next}-02-01`, end: `${next}-06-30` },
    { roman: "III", start: `${next}-07-01`, end: `${next}-08-31` },
  ].map(({ roman, start, end }, index) => ({
    code: `HK${roman}-${year}`,
    name: `Học kỳ ${index + 1} (HK${roman}) · ${year}–${next}`,
    startsOn: new Date(start),
    endsOn: new Date(end),
  }));
}
