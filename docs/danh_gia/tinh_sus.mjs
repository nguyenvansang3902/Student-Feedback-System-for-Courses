import { readFile } from "node:fs/promises";

const header = "ma_nguoi_tham_gia,q1,q2,q3,q4,q5,q6,q7,q8,q9,q10";
const format = new Intl.NumberFormat("vi-VN", { maximumFractionDigits: 2 });

async function main(file) {
  if (!file) throw new Error("Cách chạy: node docs/danh_gia/tinh_sus.mjs du-lieu.csv");
  const csv = await readFile(file, "utf8");
  const [first, ...lines] = csv.replace(/^\uFEFF/, "").trim().split(/\r?\n/);
  if (first !== header) throw new Error("Dòng tiêu đề phải khớp với mẫu CSV.");

  const participants = new Map();
  for (const [index, line] of lines.entries()) {
    if (!line.trim()) continue;
    const [id, ...answers] = line.split(",").map((cell) => cell.trim());
    if (
      !/^[A-Za-z0-9_-]+$/.test(id) ||
      answers.length !== 10 ||
      answers.some((answer) => !/^[1-5]$/.test(answer))
    ) {
      throw new Error(`Dòng ${index + 2} cần mã và đúng 10 đáp án nguyên từ 1 đến 5.`);
    }
    if (participants.has(id)) throw new Error(`Mã trùng ở dòng ${index + 2}.`);
    const score = answers.reduce(
      (sum, value, question) =>
        sum + (question % 2 === 0 ? Number(value) - 1 : 5 - Number(value)),
      0,
    ) * 2.5;
    participants.set(id, score);
  }
  if (!participants.size) {
    console.log("Chưa thu thập phiếu SUS.");
    return;
  }
  for (const [id, score] of participants) {
    console.log(`${id}\t${format.format(score)}`);
  }
  const scores = [...participants.values()];
  const mean = scores.reduce((sum, value) => sum + value, 0) / scores.length;
  const varianceSum = scores.reduce((sum, value) => sum + (value - mean) ** 2, 0);
  const deviation =
    scores.length > 1
      ? format.format(Math.sqrt(varianceSum / (scores.length - 1)))
      : "cần ít nhất hai phiếu";
  console.log(`Số phiếu: ${scores.length}\nTrung bình: ${format.format(mean)}\nĐộ lệch chuẩn mẫu: ${deviation}`);
}

try {
  await main(process.argv[2]);
} catch (error) {
  console.error(error.code === "ENOENT" ? "Không tìm thấy tệp CSV." : error.message);
  process.exitCode = 1;
}
