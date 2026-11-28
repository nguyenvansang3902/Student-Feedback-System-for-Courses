# Xác minh sau F-02 · 27/11/2026

Nhóm duyệt sửa F-02 với điều kiện giữ Prisma 7. Bản `b9a93c2` cố định Effect 3.22.1 riêng cho `@prisma/config@7.10.1`. Giao diện, API và schema MySQL giữ cùng hành vi trong các ca đã chạy. Nhánh `main` nhận bản sửa tại `1e341bf`. [Commit trên GitHub](https://github.com/nguyenvansang3902/Student-Feedback-System-for-Courses/commit/1e341bfb13271797c93c34f2f3e93eef8024b0a1)

## So sánh với đường cơ sở

| Phép kiểm | Sau F-01, ngày 24/11 | Sau F-02, ngày 27/11 |
| --- | --- | --- |
| `npm audit --omit=dev` | 3 cảnh báo mức cao | 0 ở tất cả các mức. Chạy ở cả hai bộ lockfile của nhánh phát triển và `main`. |
| `npm run check` | 2.252 đạt, 1 bỏ qua, 56,5 giây | 2.252 đạt, 1 bỏ qua, 45 giây. 98 tệp, độ phủ dòng 80,06%. |
| `npm run build` | Mã 0, 50,7 giây | Mã 0 trong 29 giây với thư mục đầu ra mới. |
| `npm run test:e2e` | 6/6, 222,3 giây | 6/6, 164 giây kể cả chuẩn bị DB. |
| Khởi động bản production | Hai URL trả 200 | Khởi động bản build sạch, thử HTTPS cục bộ. Cả 7 URL trả đúng mã HTTP và các header mong đợi. |

Cùng dùng Windows và Chromium. Thời gian trên là từng lượt chạy. [Số liệu sau F-02](F02_KET_QUA.json) · [Đường cơ sở](BASELINE.md) · [Phiếu kiểm F-04](F04_KET_QUA.json)

GitHub đã chạy xong bản `1e341bf` lúc 12:36 ngày 27/11 (giờ Việt Nam). Cả ba nhóm `check`, `smoke` và `e2e` đều đạt. Trong nhóm `check`, bộ kiểm Tuần 11 chạy nguyên bản với cổng Mailpit mặc định cũng đạt. [Kết quả CI](https://github.com/nguyenvansang3902/Student-Feedback-System-for-Courses/actions/runs/45945459468)

## Bản cài sạch và dữ liệu

- `npm ci` cài được từ lockfile. `npm ls effect prisma --all` cho chuỗi Prisma 7.10.1 → @prisma/config 7.10.1 → Effect 3.22.1. SHA-512 của gói Effect khớp npm. Lockfile trên nhánh kiểm định có SHA-256 `ED53603741FF9DF4A9BCD84ED447FAFFB391541E78170E1A23120A92C850997F`. Bộ thư viện tại thư mục làm việc hằng ngày cũng đã được cài lại và kiểm đúng hai phiên bản.
- `npm run db:prepare`, `npm run db:deploy` và `npm run db:seed` chạy trên MySQL mới. Áp dụng đủ 11 migration. Seed cỡ nhỏ có 60 sinh viên và 12 lớp học phần.
- `node scripts/database-backup.mjs` sao lưu và phục hồi sang một MySQL riêng. Đối chiếu đủ 46 bảng và số dòng ở từng bảng, tổng cộng 1.717 dòng. Bộ dữ liệu lần này có 0 tệp đính kèm. [Lượt từng kiểm 1 tệp](../assets/tuan-14/fr-103-restored-web.json)
- Bộ HTTP phản hồi đạt 20/20. Bộ Tuần 11 đạt 14 nhóm phản hồi, 8 nhóm Thanh tra, 12 nhóm quy trình và 10 nhóm thông báo. Lần chạy nguyên bản trên máy dừng ở ca đọc thư vì script cố định cổng 8025. Trong bản thử đã trỏ đúng hai URL về cổng Mailpit được Compose cấp rồi chạy lại cả bộ. Đã trả script thử về nguyên trạng. Trên GitHub, CI chạy script nguyên bản với cổng mặc định. [Ca kiểm thông báo](../../scripts/verify-week11-notifications.ts)
- Với proxy HTTPS trên loopback, 20 lượt đọc liên tiếp mỗi URL cho p95 là 11,09 ms ở trang chủ, 9,27 ms ở đăng nhập và 3,98 ms ở API tình trạng. Phép đo chỉ dùng một máy và một người gọi. [Ảnh đăng nhập bản vừa dựng](anh/dang-nhap-f02.png)

Bản production từ chối cấu hình thử dùng origin HTTP ở lần đầu. Lượt đạt dùng origin HTTPS và chứng chỉ thử cục bộ. Trình kiểm proxy thử cũng được sửa để xử lý kết nối bị đóng. Các điều kiện kiểm trả lời HTTP, header và nội dung giữ nguyên.

## Phạm vi xử lý cảnh báo

Prisma 7.10.1 kéo đúng Effect 3.20.0 ở cấu hình gốc. Trước sửa, npm ghi ba tên gói trong cùng chuỗi. Sau sửa, bản cài sạch dùng Effect 3.22.1 cho nhánh phụ thuộc này. Khi tính cả thư viện phát triển, npm còn 7 cảnh báo mức vừa. [Thông báo của Effect](https://github.com/Effect-TS/effect/security/advisories/GHSA-7589-6fvf-x4pw)

Tệp `prisma/build/cli.js` do Prisma đóng gói sẵn vẫn chứa mã Effect 3.20.0. Đã đối chiếu tệp với tarball chính thức và nhận diện đoạn giải mã bị ảnh hưởng. SHA-256 của tệp là `4ab8a95f0072dfa7c3db869a5ff8f775499f22c346a4556991c0ae28eb1220fd`. Chưa xác định đường đi từ đầu vào HTTP của website đến đoạn này. Prisma 7.10.1 là bản 7 ổn định mới nhất tìm thấy trong lần kiểm. **Phần phụ thuộc npm đã vá. Phần nhúng trong CLI còn mở**, cần kiểm lại khi Prisma phát hành gói công cụ mới. [Gói Prisma đã đối chiếu](https://registry.npmjs.org/prisma/-/prisma-7.10.1.tgz)

## Phần kiểm định còn lại

Đây là tình trạng ngay sau F-02. Nhóm đã duyệt F-06 trong lượt sau và đã có [kết quả kiểm F-06, F-09](../KIEM_DINH_ASTRA.md#kết-quả-f-06-và-f-09).

Kiểm kê lại được 44 route, 58 trang và 130 yêu cầu P0/P1. Có 16 yêu cầu P0 chưa thấy mã yêu cầu ghi trực tiếp trong test. Kiểm kê nhãn chưa đủ để nghiệm thu đầy đủ quyền của từng route. Nhóm đã bỏ đề xuất F-05. Các mục F-06–F-08 và F-16 vẫn chờ quyết định ở G1. Lượt kiểm tay của nhóm, hợp nhất tài liệu kỹ thuật và nghiệm thu bản cuối ở G3 còn mở. [Quyết định G1](../KIEM_DINH_ASTRA.md#quyết-định-g1)
