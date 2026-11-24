# Báo cáo ASTRA-0 ngày 24/11/2026

**G0 đang chờ quyết định.** Bản dựng đầu tiên từ bản cài sạch tại `d59c392` kết thúc với mã 1. Next.js 16.4.3 đã biên dịch, kiểm tra TypeScript và sinh trang xong rồi dừng vì cảnh báo bảo mật của chính công cụ. Bộ kiểm tự động của dự án đã qua. Theo mục 4.2, dừng ở đây trước E2E và trước khi sửa.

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
- Trong [thư mục gốc](../goc/) có prompt chính, bản bổ sung đúng tên `01_3_tac_nhan` và prompt giao diện. Cả ba bản sao khớp SHA-256 với tệp cùng tên trong Downloads. **Thiếu** `prompt_toi_thuong_chot_ban_cuoi.md`. Khi chưa có, dùng Phụ lục A–C theo mục 11. Chỉ đối chiếu tiêu chí chi tiết lấy từ tệp đó sau khi nhận bản gốc.
- Để đo lại, dùng một bản clone sạch của tag, theo thứ tự cài, chuẩn bị DB, migrate, check, build và audit ở bảng trên. DB thử trên IPv6 loopback, DB dùng hằng ngày trên IPv4. Kiểm tra UUID bằng `db:prepare` trước khi migrate. Tên dự án Compose thử là `astra0-c597d6da`. E2E dùng cổng 3007 và cần DB tuần 12 do script tạo.
- Sau phép đo, đã dừng hai container thử bằng Compose của riêng đợt kiểm định. Volume thử `astra0-c597d6da_mysql_data` được giữ để tiếp tục. `docker ps` vẫn ghi nhận MySQL và Mailpit của website chính ở các cổng thường dùng.

## Phiếu đối chiếu G0

1. Thành viên phụ trách dự án mở terminal trong thư mục website và chạy `git show -s --oneline truoc-chot`. Kết quả mong đợi bắt đầu bằng `d59c392`.
2. Mở báo cáo này, đối chiếu kết quả build và check ở hai hàng riêng. Trạng thái G0 là **chờ duyệt sửa baseline**. Bước thử các màn hình nghiệp vụ sẽ có phiếu riêng sau khi chạy được E2E.
3. Quyết định có cho phép áp dụng bản vá Next.js ở F-01 và chạy lại đường cơ sở hay không. Câu trả lời đề xuất là **DUYỆT SỬA BASELINE F-01**. Việc thẩm định sâu F-02 và mọi thay đổi ở Prisma cần quyết định theo phạm vi riêng.

Hạn nộp, hạn bảo vệ, phần GVHD yêu cầu giữ nguyên và lịch model theo tuần hiện chưa được cung cấp cho đợt kiểm định. Lệnh `BẮT ĐẦU GIAI ĐOẠN ASTRA-1` dành cho sau khi khép lại G0.
