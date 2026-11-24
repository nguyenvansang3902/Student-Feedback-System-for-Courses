# Báo cáo ASTRA-0 ngày 24/11/2026

**Lượt đo ban đầu, trước khi duyệt F-01.** Bản dựng đầu tiên từ bản cài sạch tại `d59c392` kết thúc với mã 1. Next.js 16.4.3 đã biên dịch, kiểm tra TypeScript và sinh trang xong rồi dừng vì cảnh báo bảo mật của chính công cụ. Bộ kiểm tự động của dự án đã qua. Theo mục 4.2, dừng ở đây trước E2E và trước khi sửa.

## Phiên bản được đo

- Khi bắt đầu, `git status --short --branch` cho thấy nhánh `ui/nang-cap-giao-dien` tại `b4617f2`, 16 tệp đã sửa và 1 tệp test mới. Commit riêng `d59c392` lưu nguyên 17 tệp của các phiên trước. Mọi phép đo dưới đây dùng bản clone sạch từ tag cục bộ `truoc-chot` trên commit đó.
- Nhánh kiểm định `chot/ban-cuoi` được tạo từ tag. `git rev-list --left-right --count main...truoc-chot` trả `0 34`. Bản UI đang dùng đi trước main 34 commit, gồm commit lưu 17 tệp. `main` và tag cũ `v1.0` cùng trỏ tới `5c2a26c`. Cần một quyết định riêng về tên bản phát hành ở G3. Chưa gộp main hay đẩy lên remote.
- Điều kiện đầu vào còn mở. [AGENTS.md](../../AGENTS.md) dòng 52 ghi UI chờ nghiệm thu. [PROGRESS.md](../PROGRESS.md) dòng 25 liệt kê 5 FR còn mở, trong đó FR-145 được ghi là P1 có điều kiện ở dòng 199. Đây là trạng thái tài liệu. Giai đoạn này chưa thẩm định từng FR hay nghiệm thu trên iPhone.

## Kết quả chạy thật

Thời gian là số giây đo trên máy Windows của dự án, gồm cả thời gian khởi chạy lệnh. Lint và build có khoảng chạy đồng thời. Môi trường và cách tách DB ở [MOI_TRUONG.md](MOI_TRUONG.md).

| Lệnh trong bản clone của tag | Mã thoát | Giây | Đầu ra rút gọn |
| --- | ---: | ---: | --- |
| `npm ci --no-audit --no-fund` | 0 | 36,7 | `added 678 packages in 36s` |
| `npm run db:prepare` | 0 | 4,0 | Chuẩn bị shadow riêng sau kiểm tra UUID |
| `npm run db:deploy` | 0 | 19,6 | `All migrations have been successfully applied.` |
| `npx --no-install prisma migrate status` | 0 | 2,2 | `11 migrations found in prisma/migrations` · `Database schema is up to date!` |
| `npx --no-install prisma validate` | 0 | 2,3 | `The schema at prisma\schema.prisma is valid` |
| `npm run lint` | 0 | 14,5 | `eslint .` |
| `tsc --noEmit` | 0 | Trong check | Chạy trong chuỗi `&&` trước Vitest. Next build cũng báo `Finished TypeScript in 12.4s`. |
| `npm run check` | 0 | 45,1 | `Test Files 98 passed (98)` · `Tests 2252 passed \| 1 skipped (2253)` |
| `npm run build` | **1** | 36,4 | `Compiled successfully in 13.6s`, đã sinh 4/4 trang tĩnh. Sau đó Next trả `SecurityFatalError`. |
| `npm audit --omit=dev --json` | **1** | 5,4 | 0 thấp, 1 vừa, 3 cao, 0 nghiêm trọng |
| `npm run test:e2e` | Chưa chạy | — | Dừng theo mục 4.2 khi build đỏ. Kho có 2 tệp kịch bản E2E. Chưa có kết quả đạt/tổng cho mốc này. |

Đoạn kết của lệnh build:

```text
> Build error occurred
Error [SecurityFatalError]: Your version of Next.js is affected by a known security vulnerability.
```

CLI cho biết lần gọi đã dừng để hiển thị khuyến nghị nâng phiên bản. Chưa đo liệu lần gọi thứ hai trên cùng phiên bản có cho kết quả khác. Lệnh check bao gồm sinh Prisma client, so ERD, ESLint, TypeScript và Vitest. Độ phủ theo V8 là 78,85% câu lệnh, 73,90% nhánh, 82,47% hàm và 80,06% dòng. Một ca bị bỏ qua ở lần chạy Windows này.

## Những điểm cần xử lý ở đường cơ sở

| Mã | Bằng chứng | Tác động và bước đề nghị |
| --- | --- | --- |
| F-01 | [package.json](../../package.json) dòng 91 khóa `next` ở `16.4.3`. Build sạch trả mã 1. Npm liệt kê `next` mức vừa và đề xuất `16.4.6`. | Mốc này chưa chứng minh được bản production xây dựng thành công. Xin duyệt bản vá Next.js, cập nhật lockfile rồi đo lại bằng cùng lệnh. Nâng thư viện thuộc bậc B. |
| F-02 | Kết quả npm audit ghi chuỗi `prisma → @prisma/config → effect`. Ba gói được đánh dấu cao cùng dẫn về GHSA-7589-6fvf-x4pw của `effect`. | Cần đối chiếu cách dùng và bản tương thích. Npm gợi ý chuyển Prisma xuống major 6. Phương án đổi major cần duyệt riêng. Chưa xác minh tác động thực tế trên ứng dụng. |

Chưa ghi nhận lỗi hồi quy do sửa mã trong đợt kiểm định. ASTRA-0 chỉ đo mã có sẵn. Chưa có kết quả E2E mới, phép thử thủ công, đánh giá phân quyền hay kết luận ẩn danh ở giai đoạn này.

## Kiểm kê ở tag truoc-chot

Đếm trên đường dẫn Git theo dõi trong bản clone, bằng `git ls-files`. Một tệp route dạng catch-all có thể nhận nhiều thao tác HTTP.

| Đối tượng | Quy tắc đếm | Số lượng |
| --- | --- | ---: |
| Tệp trong Git | Mọi đường dẫn | 1.455 |
| Route handler API | `src/app/api/**/route.ts` | 44 |
| Trang App Router | `src/app/**/page.tsx` | 58 |
| Tệp component TSX | Dưới `src/components/` | 81 |
| Model Prisma | Dòng bắt đầu bằng `model ` trong từng schema | 45 runtime, 47 thiết kế |
| Migration | `prisma/migrations/*/migration.sql` | 11 |
| Tệp test | Tệp `*.test.ts(x)` và riêng `tests/e2e/*.spec.ts` | 98 và 2 |
| Gói khai báo trực tiếp | Khóa trong `dependencies` và `devDependencies` | 16 và 21 |
| Mã và test | Tệp TS, TSX, JS, MJS, CJS, CSS, Prisma, SQL trong bốn thư mục bên dưới | 506 tệp, 103.847 dòng |
| Dòng theo thư mục | Đếm dòng vật lý, gồm cả chú thích và dòng trống | src 50.465, scripts 24.364, tests 25.910, prisma 3.108 |

`rg -A12 '^enum Role ' prisma/schema.prisma` cho **10 vai trò**. `git rev-list --count truoc-chot` cho **96 commit**. Phân bố theo ngày tác giả, tính cả commit hợp nhất, lấy bằng `git log --format=%ad --date=short truoc-chot`:

| Tháng năm 2026 | Ngày (số commit) |
| --- | --- |
| Tháng 10 | 02 (15), 21 (3), 22 (8), 28 (2), 29 (4), 30 (8), 31 (3) |
| Tháng 11 | 01 (3), 02 (3), 03 (5), 05 (4), 11 (4), 12 (5), 17 (8), 18 (1), 23 (16), 24 (4) |

Git cung cấp thời điểm và phạm vi thay đổi. Chưa có căn cứ gán mỗi tuần cho một phiên bản model cụ thể.

## Hồ sơ nguồn và cách chạy lại

- Đã đối chiếu SHA-256 giữa tệp nhận và [ASTRA_PROMPT.md](../ASTRA_PROMPT.md). Hai giá trị cùng là `FDCC39221A6F601E913E23879912BCD9B893C7F6A4C7C6F550FC2CC691611FB7`. Mục “Cách dùng” trong tệp là hướng dẫn chuẩn bị của người gửi.
- Khi đo lần đầu, [thư mục gốc](../goc/) có 3/4 tài liệu: prompt chính, bản bổ sung `01_3_tac_nhan` và prompt giao diện. Cả ba bản sao khớp SHA-256 với tệp cùng tên trong Downloads.
- Sau G0, người dùng đã gửi [tệp tiêu chí chốt bản cuối](../goc/prompt_toi_thuong_chot_ban_cuoi.md). Hồ sơ đủ **4/4**. Đã đối chiếu nội dung bản lưu với tệp đính kèm bằng SHA-256 (`E4E9258276EDA757D5C77AB3D7DBA2A15F84BAC03D75B4B0D7AC81F409E53CFB`) và xác nhận mục 3 có CH-01 đến CH-16, HN-01 đến HN-09. Việc kiểm chứng từng tiêu chí thuộc các giai đoạn ASTRA tương ứng.
- Để đo lại, dùng một bản clone sạch của tag, theo thứ tự cài, chuẩn bị DB, migrate, check, build và audit ở bảng trên. DB thử trên IPv6 loopback, DB dùng hằng ngày trên IPv4. Kiểm tra UUID bằng `db:prepare` trước khi migrate. Tên dự án Compose thử là `astra0-c597d6da`. E2E dùng cổng 3007 và cần DB tuần 12 do script tạo.
- Sau phép đo, đã dừng hai container thử bằng Compose của riêng đợt kiểm định. Volume thử `astra0-c597d6da_mysql_data` được giữ để tiếp tục. `docker ps` vẫn ghi nhận MySQL và Mailpit của website chính ở các cổng thường dùng.

## Phiếu đối chiếu G0 trước khi vá

1. Thành viên phụ trách dự án mở terminal trong thư mục website và chạy `git show -s --oneline truoc-chot`. Kết quả mong đợi bắt đầu bằng `d59c392`.
2. Mở báo cáo này, đối chiếu kết quả build và check ở hai hàng riêng. Trạng thái G0 là **chờ duyệt sửa baseline**. Bước thử các màn hình nghiệp vụ sẽ có phiếu riêng sau khi chạy được E2E.
3. Quyết định có cho phép áp dụng bản vá Next.js ở F-01 và chạy lại đường cơ sở hay không. Câu trả lời đề xuất là **DUYỆT SỬA BASELINE F-01**. Việc thẩm định sâu F-02 và mọi thay đổi ở Prisma cần quyết định theo phạm vi riêng.

Tại lượt đo trước vá, nhóm chưa trả lời ba câu ở G0. Lệnh `BẮT ĐẦU GIAI ĐOẠN ASTRA-1` dành cho sau khi khép lại G0.

## Kết quả sau khi duyệt F-01 ngày 24/11/2026

**F-01 đã sửa và kiểm tra tại commit `e850c97`.** Người dùng đã trả lời `DUYỆT SỬA BASELINE F-01`. Bản vá đổi phụ thuộc trực tiếp Next.js từ 16.4.3 lên 16.4.6. Lockfile đồng bộ gói đọc cấu hình môi trường và tám gói biên dịch SWC theo nền tảng. Mã ứng dụng và các bài test có cùng nội dung với mốc trước khi vá.

| Phép đo | Mốc ban đầu | Sau F-01 |
| --- | --- | --- |
| `npm ci --no-audit --no-fund` | 678 gói, mã 0 | 678 gói, mã 0 trong 41,9 giây. `npm ls next --all` cho một bản `next@16.4.6`. |
| `npm run db:prepare`, `npm run db:deploy`, `prisma migrate status` | 11 migration đồng bộ | 11 migration đồng bộ trên MySQL mới, cả ba lệnh trả mã 0. |
| `npm run check` | 2.252 đạt, 1 bỏ qua | 98/98 tệp đạt, 2.252 ca đạt, 1 bỏ qua. Mã 0 trong 56,5 giây, độ phủ dòng 80,06%. Lệnh gồm Prisma validate, ESLint và TypeScript. |
| `npm run build` | Mã 1, `SecurityFatalError` | **Mã 0** trong 50,7 giây. Next.js 16.4.6 biên dịch, qua TypeScript, sinh 4/4 trang tĩnh. |
| `npm run test:e2e`, Chromium | Chưa chạy | **6/6 đạt** trong 222,3 giây tính cả chuẩn bị. Playwright báo `6 passed (3.2m)`, 0 bỏ qua và 0 flaky. |
| `npm audit --omit=dev --json` | 1 vừa và 3 cao | **0 vừa, 3 cao, 0 nghiêm trọng**. Danh sách còn `@prisma/config`, `effect`, `prisma` thuộc F-02 nên audit tổng thể vẫn trả mã 1. |

**Kiểm tra bằng bản dựng.** Đã khởi chạy `next start` trên cổng loopback riêng. Với `APP_URL` dùng HTTPS theo cấu hình production, `GET /api/health` trả 200 và `status=ok`, `GET /dang-nhap` trả 200 cùng nội dung biểu mẫu. Lần thử đầu với origin HTTP chưa lấy được phản hồi health hợp lệ. Phép thử thành công dùng cấu hình production được quy định tại [src/lib/env.ts](../../src/lib/env.ts) dòng 54. Sáu ca Playwright chạy qua script E2E của kho, gồm luồng từ lập đợt đến báo cáo, dashboard mười vai trò, luồng sinh viên và kiểm tra bàn phím, độ rộng nhỏ, axe.

**Dấu vết phiên bản.** Cặp tệp được đo là [package.json](../../package.json) và [package-lock.json](../../package-lock.json) ở commit `e850c97`. Git blob của lockfile trước/sau lần lượt là `758dc14fdfc505706eb95f63d97b8657236fcf18` và `698e5bb14215e60cb7c488d61b201f12edacb567`. SHA-256 của lockfile đã dùng để cài sạch và của tệp bản vá trong thư mục dự án cùng là `AC162C26F09077478B60216CA0B1623939278F96B736772D948C768FAE60B887`. Trong báo cáo npm ban đầu, gói Next trực tiếp mang mức vừa. Kết quả npm sau vá đã bỏ mục `next`. Phát hiện còn mở là F-02.

**Phạm vi vận hành.** Bản kiểm riêng dùng dự án Compose `astra-f01-52d00975` và DB `astra_f01_52d00975`. Script E2E tạo DB riêng cho các ca thử. Đã dừng 2 container kiểm định và giữ volume thử theo quy ước của đợt. Bản đang phục vụ cổng 3000 thuộc môi trường dùng hằng ngày. Khi kiểm, thư mục cài thư viện ở đó còn `next@16.4.3`. Lần cập nhật môi trường này cần dừng tiến trình website, chạy `npm ci` trong thư mục dự án rồi mở lại bằng launcher.

**Phiếu đối chiếu G0 sau vá.**

1. Trong thư mục dự án, chạy `git show e850c97 --stat` để đối chiếu commit thay đổi hai tệp khai báo và khóa thư viện.
2. Trong bản đã cài theo lockfile mới, chạy `npm ls next --all`. Kết quả mong đợi có một dòng `next@16.4.6`.
3. Khi sẵn sàng cho kiểm định sâu, gửi `BẮT ĐẦU GIAI ĐOẠN ASTRA-1`. Đã ghi nhận đủ ba câu trả lời của nhóm bên dưới.

**Trả lời G0 của nhóm.** Hạn nộp và ngày bảo vệ: “Chưa xác định”. Phạm vi GVHD yêu cầu giữ nguyên: “Chưa có phần nào cần giữ nguyên”. Lịch model theo tuần: “Chưa rõ mốc chuyển model”. Khi phân tích lịch sử ở giai đoạn sau, dùng ngày và commit làm bằng chứng, để trống tên model nếu chưa có xác nhận.
