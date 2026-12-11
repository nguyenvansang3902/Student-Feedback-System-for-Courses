import "dotenv/config";
import { getDb } from "../src/lib/db";
import { seedDemo, type DemoSize } from "../src/server/services/demo-seed";

try {
  const size = process.env.DEMO_SIZE ?? "medium";
  const result = await seedDemo(
    { kind: "SERVER_CONSOLE", reason: "Tạo dữ liệu giả cho kịch bản demo UI-D" },
    size as DemoSize,
  );
  console.log(
    "Seed dữ liệu demo hoàn tất:",
    JSON.stringify(result),
  );
} catch {
  console.error(
    "Seed chưa hoàn tất; kiểm tra size, dữ liệu trùng hoặc học kỳ demo đã khóa. Không reset dữ liệu.",
  );
  process.exitCode = 1;
} finally {
  await getDb().$disconnect();
}
