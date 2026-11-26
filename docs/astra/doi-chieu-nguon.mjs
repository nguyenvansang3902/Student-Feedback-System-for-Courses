// Chạy từ gốc repo. Chỉ đọc mã nguồn đã được Git theo dõi, xuất số liệu ra stdout.
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const files = execFileSync("git", ["ls-files", "-z"], { encoding: "utf8" }).split("\0").filter(Boolean);
const source = files.filter(file => file.startsWith("src/") && /\.tsx?$/.test(file) && !file.includes("/generated/"));
const cases = files.filter(file => /^(tests\/|scripts\/(verify|test)-)/.test(file) && /\.[mc]?tsx?$/.test(file));
const contents = new Map([...source, ...cases].map(file => [file, readFileSync(file, "utf8")]));
const specification = readFileSync("docs/DAC_TA_NGHIEP_VU.md", "utf8");
const priorities = new Map();
for (const [, id, priority] of specification.matchAll(/\b((?:BR|FR)-\d{2,3})\s*(?:\*\*)?\s*\\?\[(P[012])\]/g)) {
  if (!priorities.has(id)) priorities.set(id, priority);
}
const requirements = [];
for (const [id, priority] of priorities) {
  if (priority === "P2") continue;
  const pattern = new RegExp("\\b" + id + "(?![0-9])", "i");
  requirements.push({
    id, priority,
    sourceLabels: source.filter(file => pattern.test(contents.get(file))),
    testLabels: cases.filter(file => pattern.test(contents.get(file))),
  });
}
const routes = source.filter(file => file.endsWith("/route.ts")).map(file => ({
  file,
  methods: [...contents.get(file).matchAll(/export (?:async )?function (GET|POST|PATCH|PUT|DELETE)/g)].map(m => m[1]),
}));
const unlabelledTests = cases.filter(file => !/\b(BR|FR|TC)-/.test(contents.get(file)));
console.log(JSON.stringify({
  sourceFiles: source.length, testAndVerificationFiles: cases.length,
  pages: source.filter(file => file.endsWith("/page.tsx")), routes, requirements, unlabelledTests,
  p0WithoutLiteralTestLabel: requirements.filter(row => row.priority === "P0" && !row.testLabels.length).map(row => row.id),
}, null, 2));
