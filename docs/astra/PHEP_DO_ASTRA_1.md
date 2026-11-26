# Bằng chứng chạy ASTRA-1

Ngày 26/11/2026, mã ứng dụng `64fcb4b`, Windows 11, Intel Core i5-12500H, 16 luồng logic, RAM 16 GiB. Docker Compose riêng `astra1-6f9d682d`, MySQL 8, Mailpit riêng, Chromium cục bộ. Các số đo dùng dữ liệu giả. [Báo cáo G1](../KIEM_DINH_ASTRA.md) · [Số đo máy đọc được, kết quả axe và SHA-256 ảnh](so-lieu-g1.json).

## Cài đặt, chức năng và tính lặp

| Lệnh / phép thử | Kết quả quan sát |
| --- | --- |
| `npm ci`, `npm run db:prepare`, `npm run db:deploy`, `npm run db:seed` | Bản sao tạm cài theo lockfile, migrate từ rỗng và có seed medium. |
| `npm run check`, sau đó chạy riêng `vitest run` thêm 2 lần | Cả ba lượt 98 tệp, 2.252 đạt, 1 bỏ qua. Lượt check gồm kiểm schema, thiết kế, lint, TypeScript và coverage. Chưa thấy ca chập chờn trong ba lần này. |
| `npm run build` | Mã 0, bản Next production được dùng để kiểm header và đo HTTP. |
| `npm run test:e2e` | 6/6 ca Chromium, gồm UC-GOLD. Có ca đi qua UI và ca đi qua HTTP, chi tiết trong `tests/e2e/uc-gold.spec.ts` và `tests/e2e/accessibility.spec.ts`. |
| `scripts/verify-week11-inspection.ts` | 8/8 nhóm với MySQL. Ca F-03 trước vá nhận 1 thay vì 0. Sau sửa nhận 0. Lưu lịch sử gốc và kiểm bộ lọc, tổng, hai trang. |
| `npm run test:survey-locks` | 8/8 nhóm. Gồm 20 lượt cho cùng nhiệm vụ, rollback khi ghi đáp án lỗi, đồng thời giữa các nhiệm vụ, thu hồi phiên/quyền và đóng đợt khi hết hạn. |
| `npm run test:week7` | Lượt nguyên bản dừng sau nhóm 11 do script đọc danh sách thư từ cổng 8025 mặc định. Lượt hai chỉ đổi đích **đọc** Mailpit thành cổng 35825 của đúng stack, 19/19 nhóm đạt. Không sửa script dự án. Cổng 8025 đã nhận một lượt GET, phép kiểm so người nhận với địa chỉ fixture. Báo cáo không lưu danh sách thư. |
| `npm run test:week8` | 17/17 nhóm HTTP/MySQL, gồm nộp phiếu, giao dịch, giới hạn tần suất, kiểm đầu ra xác nhận và nhật ký. |
| `npm audit --omit=dev --json` | 0 critical, 3 high, 0 moderate. Ba mục thuộc cùng chuỗi phụ thuộc `prisma@7.10.1 → @prisma/config → effect@3.20.0`. Mức “high” là của npm. Nhà phát hành Effect ghi mức vừa và bản vá 3.22.1. [Thông báo của nhà phát hành](https://github.com/Effect-TS/effect/security/advisories/GHSA-7589-6fvf-x4pw). |
| `git rev-list --all` và quét mẫu khóa theo từng revision | 103 revision trước commit hồ sơ G1. Không có tệp khớp bốn nhóm mẫu khóa riêng, AWS, GitHub, OpenAI đã kiểm. Tên tệp môi trường đã theo dõi chỉ có hai bản `.env.example`. Không đọc giá trị trong tệp môi trường thật. Bundle `.next/static` cũng có 0 tệp khớp các mẫu trên. Các dạng bí mật khác vẫn nằm ngoài phép dò này. |

### Thử độ nhạy của bộ test

Bản sao tạm chỉ thay một quy tắc xử lý câu trả lời mỗi lượt, chạy `tests/student-survey-input.test.ts`, rồi hoàn lại mã. Bảng ghi số ca báo sai trên từng bản. Mười phép thử đều thuộc xử lý nghiệp vụ đầu vào. Các bất biến về quyền, phiên, Origin và giao dịch được đối chiếu bằng test phòng vệ sẵn có, chưa có số đo đột biến riêng trên mười quy tắc P0 độc lập.

| Thay đổi thử | Ca phát hiện | Chỗ phát hiện đầu tiên |
| --- | ---: | --- |
| Loại biên dưới Likert | 2 | Test nhận hai biên |
| Loại biên trên Likert | 2 | Test nhận hai biên |
| Đảo giá trị Boolean | 1 | Test năm loại câu trả lời |
| Bỏ lựa chọn cuối trước khi lưu | **0** | Cả bộ Vitest cũng vẫn 2.252 đạt, 1 bỏ qua. Đây là F-09. |
| Bỏ nội dung tự luận | 2 | Test năm loại câu trả lời |
| Từ chối “Không áp dụng” hợp lệ | 1 | Test lựa chọn NA |
| Chặn lựa chọn đơn hợp lệ | 6 | Test năm loại câu trả lời |
| Buộc trả lời mọi câu tùy chọn | 1 | Test câu bắt buộc và tùy chọn |
| Tăng điểm Likert thêm một | 2 | Test nhận hai biên |
| Bỏ câu trả lời cuối | 3 | Test năm loại câu trả lời |

## Cơ sở dữ liệu

`prisma migrate status` trả “Database schema is up to date!”. `prisma migrate diff --from-migrations prisma/migrations --to-schema prisma/schema.prisma --exit-code` trả “No difference detected.”. 11 migration áp được từ rỗng. Trong lịch sử Git hiện có, lần chỉnh tệp sẵn có trong thư mục migration ở `ed7ed60` là `migration_lock.toml`, không phải nội dung SQL.

Metadata trên DB kiểm cho **46 PRIMARY KEY, 76 FOREIGN KEY, 38 UNIQUE và 3 CHECK**, collation `utf8mb4_vi_0900_ai_ci`, 0 trigger và 0 view. Tài khoản ứng dụng khác root. Cổng DB trong cấu hình phát triển mặc định chỉ bind loopback (`docker-compose.yml:14`). Môi trường thử cấp quyền rộng theo từng schema cho tài khoản phục vụ fixture. Chưa kiểm quyền vận hành của một máy chủ triển khai thực tế.

`User.loginCode` và `User.email` là unique. `SurveyTask` có unique cho đợt, lớp, sinh viên. Khóa từ nhiệm vụ tới người học và lớp trong đợt, cùng khóa từ đáp án tới phiếu đều là RESTRICT. Phiếu không chứa mã sinh viên. Có cột ngày trên phiếu. Với seed medium có 200 task DONE, 200 phiếu, 17 nhóm trùng bộ khóa đợt/lớp/ngày và **0 nhóm có đúng một nhiệm vụ và một phiếu**. Không xuất danh tính hoặc nội dung câu trả lời. Kết quả có thể khác ở lớp ít người hoặc ngày chỉ có một sinh viên nộp.

| Bộ dữ liệu | User | CourseSection | SurveyTask | SurveyResponse | SurveyAnswer | Feedback | AuditLog |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| small, hai lượt | 82 | 41 | 275 | 142 | 351 | 26 | 8 |
| medium, lần đầu và lần lặp | 1.574 | 149 | 443 | 200 | 525 | 26 | 8 |
| large, hai lượt | 3.134 | 269 | 443 | 200 | 525 | 26 | 8 |
| medium sau phục hồi sang DB khác | 1.574 | 149 | 443 | 200 | 525 | 26 | 8 |

Đã dùng `mysqldump --single-transaction --set-gtid-purged=OFF --no-tablespaces` trong container thử, sau đó nạp qua `mysql` vào DB kiểm có tên mới. Đối chiếu `COUNT(*)` của từng bảng ở nguồn và đích. Phép thử này xác nhận số dòng, chưa so nội dung từng hàng hay toàn bộ tệp đính kèm. Lệnh `db:seed` gọi `scripts/seed-auth.ts` rồi `scripts/seed-demo.ts`. Bước tạo tài khoản demo chặn môi trường production và host ngoài loopback tại `scripts/seed-auth.ts:8–16`.

## Năm tuyến nghiệp vụ

Đo bản production trên loopback, seed large, một kết nối tuần tự, tài khoản giả đúng vai trò. Mỗi tuyến nhận đủ 40 phản hồi 2xx trong lượt autocannon, 0 lỗi. Cột p95 dùng 40 lần tải tiếp theo tính đến khi đọc xong body, lấy giá trị thứ 38 sau sắp xếp. Lần đo truy vấn riêng trên cùng dữ liệu sử dụng sự kiện Prisma trong tiến trình thử đã làm nóng, chỉ ghi loại lệnh. Số SELECT khớp với phép đối chiếu bộ đếm MySQL ở bản production. Các số này chỉ mô tả máy và dữ liệu đã đo.

| GET | p95 (ms) | Tổng sự kiện Prisma / SELECT trong một request | EXPLAIN câu SELECT đại diện · kiểu đọc · số dòng ước lượng |
| --- | ---: | ---: | --- |
| /api/survey-results | 40,8 | 20 / 18 | AggregateResult theo campaign, `ref` trên khóa campaign/section, 4 dòng |
| /api/student-surveys | 36,7 | 19 / 17 | SurveyTask theo student, `ref` trên student/status, 6 dòng |
| /api/notifications | 22,2 | 12 / 10 | Notification theo user, `ref` trên user/readAt/createdAt, 1 dòng, filesort |
| /api/feedback?view=queue | 187,6 | 75 / 58 | Feedback theo status, `ref` trên status/isOverdue, 12 dòng, filesort |
| /api/admin/audit | 22,5 | 11 / 10 | AuditLog với bộ lọc đối tượng, `ALL`, 10 dòng, filesort |

EXPLAIN dùng câu chọn đại diện cho mỗi màn hình. Số đo Prisma tính cả các lệnh khác trong request. Hàng đợi chạy `ensureDueFeedback` khi đọc. Dịch vụ thông báo còn kiểm quyền theo từng đối tượng trước khi chia trang. Với 10 hàng ước lượng ở AuditLog, lần quét cả bảng chưa đủ căn cứ để thêm index. Không suy p95 nhiều người dùng từ phép đo một kết nối.

## Giao diện và bảo mật HTTP

Trong 30 lượt trên dashboard `/bao-cao`, Playwright kiểm góc nhìn, thao tác bàn phím, focus, tràn ngang, cuộn bảng trên mobile khi bảng tồn tại và chạy axe. Mỗi lượt 0 vi phạm trong tập luật WCAG 2 A/AA và 2.1 A/AA đã chọn. Mỗi lượt còn một luật `color-contrast` mà axe yêu cầu người đọc kiểm thủ công. Unit test của token có ngưỡng tương phản riêng tại `tests/ui-design-tokens.test.ts:104,113`. Chưa xác nhận bằng iPhone thật hoặc chứng nhận toàn trang đạt WCAG 2.2 AA.

| Vai trò | Điện thoại | Máy tính bảng | Desktop |
| --- | --- | --- | --- |
| SINH_VIEN | [360 px](anh/sinh_vien-360.png) | [768 px](anh/sinh_vien-768.png) | [1280 px](anh/sinh_vien-1280.png) |
| GIANG_VIEN | [360 px](anh/giang_vien-360.png) | [768 px](anh/giang_vien-768.png) | [1280 px](anh/giang_vien-1280.png) |
| TRUONG_BO_MON | [360 px](anh/truong_bo_mon-360.png) | [768 px](anh/truong_bo_mon-768.png) | [1280 px](anh/truong_bo_mon-1280.png) |
| TRUONG_KHOA | [360 px](anh/truong_khoa-360.png) | [768 px](anh/truong_khoa-768.png) | [1280 px](anh/truong_khoa-1280.png) |
| CAN_BO_DBCL | [360 px](anh/can_bo_dbcl-360.png) | [768 px](anh/can_bo_dbcl-768.png) | [1280 px](anh/can_bo_dbcl-1280.png) |
| LANH_DAO | [360 px](anh/lanh_dao-360.png) | [768 px](anh/lanh_dao-768.png) | [1280 px](anh/lanh_dao-1280.png) |
| ADMIN | [360 px](anh/admin-360.png) | [768 px](anh/admin-768.png) | [1280 px](anh/admin-1280.png) |
| PHONG_DAO_TAO | [360 px](anh/phong_dao_tao-360.png) | [768 px](anh/phong_dao_tao-768.png) | [1280 px](anh/phong_dao_tao-1280.png) |
| PHONG_KHAO_THI | [360 px](anh/phong_khao_thi-360.png) | [768 px](anh/phong_khao_thi-768.png) | [1280 px](anh/phong_khao_thi-1280.png) |
| THANH_TRA | [360 px](anh/thanh_tra-360.png) | [768 px](anh/thanh_tra-768.png) | [1280 px](anh/thanh_tra-1280.png) |

Bảy phép GET trên bản production trả đúng mã dự kiến và qua bộ kiểm header. Trang chủ, đăng nhập và kích hoạt trả 200, trang không tồn tại trả 404, health trả 200, hai API cần đăng nhập trả 401. Các trang HTML kiểm cả CSP và nonce. Cookie và Origin có test ở `tests/auth-http-security.test.ts`. Quyền và CSRF của luồng ghi có kiểm tra HTTP với MySQL ở bộ Tuần 8. Quét tĩnh gặp một `dangerouslySetInnerHTML` dùng chuỗi script khởi tạo chủ đề tại `src/app/layout.tsx:75`.

| Trang công khai, 1280 px | Số tệp JS | Dung lượng truyền / sau giải nén (byte) | LCP mẫu (ms) | CLS mẫu |
| --- | ---: | ---: | ---: | ---: |
| Trang chủ | 8 | 141.873 / 473.505 | 1.300 | 0 |
| Đăng nhập | 8 | 149.082 / 495.395 | 64 | 0,00971 |
| Kích hoạt | 8 | 149.082 / 495.395 | 76 | 0 |
| Quên mật khẩu | 8 | 149.082 / 495.395 | 76 | 0,00010 |
| Đặt lại mật khẩu | 8 | 149.082 / 495.395 | 116 | 0,00010 |

Đây là một lượt Chromium mới cho mỗi trang, dùng JS thực sự được trình duyệt tải trong cửa sổ quan sát 1,8 giây sau DOMContentLoaded, không có mạng di động hay thiết bị thật. Lần đầu chờ `networkidle` dừng do timeout ở trang đăng nhập. Khi đo theo DOMContentLoaded, trang này phát sinh một lần điều hướng chính trong cửa sổ quan sát. Phép đo ngắn chưa đủ để kết luận về mọi nguyên nhân tải lại.

## Cấu trúc mã và phạm vi kết luận

- `madge --circular` cho ba chu trình giữa `demo-seed.ts` và các mô-đun seed UI-D, tuần 11, tuần 12. Các mô-đun có import hàm `demoId` thực sự. Cả ba cỡ seed vẫn chạy được.
- jscpd báo 160 cụm trùng chính xác, 1.765 dòng (3,54%) trên tập 311 tệp. knip đưa tín hiệu ở 53 đường dẫn do Git theo dõi, gồm 53 export và 29 type. Hai phụ thuộc được gợi ý là `@prisma/client` và `@prisma/generator-helper`. Phải đối chiếu với mã phát sinh và công cụ Prisma trước mọi quyết định bỏ gói.
- Kiểm kê mã nguồn và dò nhãn không thay thế nghiệm thu từng nhánh. Đã đọc tập trung các đường auth, quyền, nộp phiếu, hồ sơ và hồi quy được dẫn. Chưa có sổ xác nhận đã đọc từng dòng của toàn bộ vùng rủi ro, mọi nhánh catch-all, mọi chế độ hiển thị hay mọi gói phụ thuộc. Không đánh dấu các mục đó đạt toàn phần.
- Phép thử không gửi thư ra Internet. Lượt kiểm nhầm đích đọc Mailpit đã được ghi ở F-13. Không có thay đổi triển khai hoặc cập nhật mã đang phục vụ hằng ngày trong lượt kiểm định này.

Sau khi thu bằng chứng, Docker báo hai dịch vụ kiểm định DB và Mailpit ở trạng thái exited. Hai tệp mã được gắn bộ đếm truy vấn hoặc tạo đột biến trong bản sao tạm đã được so SHA-256 với bản dự án và trùng nhau.
