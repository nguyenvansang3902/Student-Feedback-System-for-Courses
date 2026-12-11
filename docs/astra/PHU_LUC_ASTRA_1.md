# Đối chiếu các giả thuyết tại G1

Ngày 26/11/2026, mốc `64fcb4b`. CH/HN dùng để đề xuất quyết định cho tương lai. Nhóm chưa xác nhận đã dùng prompt tối thượng lúc xây 15 tuần. Vì vậy một tiêu chí mới “Chưa có” không tự động biến thành lỗi của bản đã nghiệm thu trước đây. [Báo cáo G1](../KIEM_DINH_ASTRA.md) · [Phép đo](PHEP_DO_ASTRA_1.md).

## A. Quy tắc bổ sung

| Mã | Kết quả | Bằng chứng và phần còn thiếu |
| --- | --- | --- |
| CH-01 | Một phần | Tác vụ mở/đóng ghi `actorId: null` ở `src/server/services/campaign-lifecycle.ts:122,135`. Kiểm kê 44 route không thấy endpoint chạy tùy ý tên job. Schema `AuditLog` chưa có `actorType`. Xem F-16. |
| CH-02 | Một phần | Phê duyệt kiểm trạng thái và đúng bản xác nhận tại `campaigns.ts:825–884`. Xung đột của người bị phản ánh có policy riêng trong `src/server/policies/feedback.ts`. Chưa có hàm dùng chung để chặn tự duyệt bởi tài khoản kiêm nhiệm. Giải trình quá hạn báo GV và TBM ở `improvements.ts:515–552`, cần Q2 để thêm Trưởng khoa. |
| CH-03 | Một phần | `users.ts:48,139` bảo vệ ADMIN cuối và cấm tự sửa vai trò. Route quản trị có step-up. Payload sửa vai trò chưa bắt buộc lý do. Cần kiểm đủ thay đổi quyền và tạo tài khoản với quyền cao theo BR-71. |
| CH-04 | Một phần | Đọc chính sách cùng phiên trên máy chủ. `src/server/auth/mfa-policy.ts:7–20` bắt buộc ADMIN nhưng chỉ thêm các vai trò khác qua cấu hình. Chưa bắt buộc THANH_TRA trong cấu hình tối thiểu. |
| CH-05 | Một phần | Crypto UUID, giao dịch và dọn nháp có trong `student-surveys.ts:447–469` và `survey-form.tsx:426`. Ca tuần 8 bảo vệ DTO và log, 8/8 ca khóa MySQL. Phiếu còn ngày, sàn cấu hình còn 1. Xem F-08 và Q3. |
| CH-06 | Một phần | `import-file.ts:6–8,126` giới hạn 2 MiB, 500 dòng tài khoản hoặc 2.000 dòng loại khác. Có kiểm theo loại tệp, nội dung XLSX và kích thước giải nén. `reports-export.ts:99,106,139` trung hòa văn bản bảng tính. Các giới hạn hiện hành chặt hơn mức trần đề xuất. Chưa đối chiếu mọi định dạng tệp và mọi điểm xuất với toàn bộ BR-74. |
| CH-07 | Đã đạt trong phạm vi kiểm | `src/server/services/access.ts:24–84` đọc phiên và quyền từ DB. Tuần 7 nhóm 18 nhận kết quả thu hồi ngay với access JWT cũ, bộ khóa nhóm 4/5 xác nhận khi đồng thời. |
| CH-08 | Một phần | Kết quả gửi cho sinh viên chỉ đưa kết luận/tóm tắt ở trạng thái tương ứng. DTO còn trả `row.status` từ hồ sơ ở `inspection-workflow.ts:1197`. F-17. |
| CH-09 | Một phần | Luồng hồ sơ và hiển thị người gửi có ràng buộc danh tính ở service Thanh tra và service phản hồi. F-03 bảo vệ thêm bề mặt nhật ký. Đặc tả còn đoạn P2 cũ ở BR-24. Chưa nghiệm thu chính sách thống nhất xuyên suốt mọi bề mặt. |
| CH-10 | Một phần | F-03 có hồi quy cho việc che nhật ký nhạy cảm. Trong thử nghiệm, tài khoản DB có grant theo schema vượt quyền INSERT. Chưa chứng minh nhật ký chỉ-thêm ở cấp MySQL. F-14. |
| CH-11 | Một phần | Tuần 7 nhóm 8, 15, 16 kiểm mở đồng thời và bù cửa sổ lịch đã qua. Nhánh quá hạn theo ngày làm việc dùng UTC+7 ở `feedback-deadlines.ts:1–8`. Chưa tạo tình huống mất nguồn máy thật hoặc kiểm đổi timezone cho mọi job. |
| CH-12 | Chưa có trong check | `package.json:17` và workflow có test thật. [Script đối chiếu hồ sơ](doi-chieu-nguon.mjs) kiểm kê điểm vào và nhãn nhưng chưa xác nhận quyền ở mọi nhánh. F-11. |
| CH-13 | Một phần | Bảy URL production qua bộ kiểm header. Unit kiểm thuộc tính Set-Cookie, hồi quy HTTP Tuần 8 kiểm thao tác ghi. Chưa xác minh ghi và đọc cookie qua một máy chủ HTTPS triển khai thật. |
| CH-14 | Một phần | UI có ngữ cảnh riêng cho phản hồi và khiếu nại. `feedback-create.tsx:350` vẫn dùng “Ẩn danh hoàn toàn với người xử lý”. F-10. |
| CH-15 | Chưa có | `feedback-deadlines.ts:1–8` loại thứ bảy và chủ nhật. Chưa có lịch nghỉ lễ trong phép cộng SLA này. P2. |
| CH-16 | Chưa có | Chưa có `docs/DU_LIEU_CA_NHAN.md` ở commit kiểm định. Nhóm cần tự xác minh nội dung pháp lý trước khi sử dụng ở báo cáo. |

### Đặc tả và hồ sơ

| Mã | Kết quả | Bằng chứng |
| --- | --- | --- |
| HN-01 | Một phần | Có thứ tự ưu tiên tại `docs/ASTRA_PROMPT.md` mục 3, chưa hợp nhất đầy đủ vào `AGENTS.md`. |
| HN-02 | Đã đạt | `DAC_TA_NGHIEP_VU.md:141,196` thống nhất về thời điểm chốt. Bộ Tuần 7 nhóm 8/9 xác nhận dữ liệu lệch vẫn mở đúng giờ và không đổi nhiệm vụ sau mở. |
| HN-03 | Chưa có | Dòng 166 của đặc tả vẫn ghi phương án P2 cũ cho ĐBCL. Nhóm cần quyết định xem có bãi bỏ bằng văn bản. |
| HN-04 | Một phần | `AGENTS.md` có quy tắc dự án, UI, vận hành và bảo vệ dữ liệu. Bản hợp nhất, đối chiếu các quy tắc được bảo toàn và lưu trữ bản cũ thuộc ASTRA-5. |
| HN-05 | Đã đạt cho ba cỡ seed | Seed small, medium, large từ DB riêng và lặp lại cho cùng số dòng ở bảy bảng. Không dùng phép đếm này thay cho việc chạy lại mọi kịch bản S1–S8. |
| HN-06 | Một phần | Đặc tả chuyển từ BR-18 sang BR-20, BR-28 sang BR-30 và BR-35 sang BR-50. Danh sách mã FR cũng có khoảng trống. Chưa có một bảng giải thích đầy đủ các mã dành trống ở tài liệu nghiệp vụ. |
| HN-07 | Một phần | `docs/TRUY_VET.md:487,512` đang dùng TC-UI-18 cho seed UI-D và còn ghi lệnh rút gọn. `package.json` có alias `seed` gọi `db:seed`. Chuẩn hóa cách dẫn trong hồ sơ. |
| HN-08 | Một phần | `DAC_TA_NGHIEP_VU.md:9–14` đã gắn nhãn ví dụ tham khảo. Nhóm yêu cầu bỏ phần quy trình thực tế của trường. Chưa xác minh nguồn cho các ví dụ. Đề xuất loại khỏi phần trình bày thực trạng. |
| HN-09 | Chưa có | `KE_HOACH_15_TUAN.md` trình bày việc theo từng tuần. Lịch sử nghiệm thu nằm ở tài liệu khác. Chưa có cột đối chiếu thực tế đã làm như HN-09 yêu cầu. |

## B. Dấu vết bộ vai trò cũ

**Đã đạt trên phạm vi quét.** `prisma/schema.prisma:22–33` khai báo đúng mười role. Dò sáu mẫu của Phụ lục B trong `prisma`, `src`, `tests`, `docs` ở mốc kiểm: chỉ prompt kiểm định chứa chúng để mô tả phép dò. Không thấy biến thể cũ trong ba thư mục chạy/kiểm thử. Các mã BR-40–49 và FR-120–135 của bản bổ sung cũ không có mục hiệu lực trong danh sách BR/FR nghiệp vụ đã kiểm. Các ảnh dashboard có đủ mười vai trò.

## C. Mười hai giả thuyết kỹ thuật

“Đã đạt” bên dưới áp dụng cho hành vi nêu rõ ở từng dòng. “Một phần” nghĩa là có ngoại lệ hoặc chưa có bằng chứng bao quát toàn bộ bề mặt.

| STT | Kiểm soát đã xem | Kết quả | Bằng chứng hoặc ngoại lệ |
| ---: | --- | --- | --- |
| 1 | Quyền dưới lớp middleware/proxy | Một phần | `src/proxy.ts` đặt header, `access.ts:24` và `policies/can.ts` kiểm quyền bên dưới, 0 dấu hiệu Server Action trong mã được đo. F-04 còn khác biệt trong phạm vi danh sách. |
| 2 | Dữ liệu cá nhân và cache | Một phần | Dò trực tiếp không thấy `unstable_cache` hay chỉ thị `use cache` trong src đã theo dõi. `auth/http.ts:14` đặt no-store. Chưa thử cách ly từng trang sau CDN triển khai. [Tài liệu cache Next.js 16](https://nextjs.org/docs/app/guides/caching-without-cache-components) |
| 3 | DTO bỏ trường nhạy cảm | Một phần | Dịch vụ người dùng có select tường minh. Ca F-03 và Tuần 8 nhóm 17 cho bằng chứng trên audit/phiếu. Chưa kiểm mọi trường ở mọi nhánh. |
| 4 | Kiểm phạm vi tài nguyên | Một phần | Ma trận vai trò và luồng thật có test. F-04 chứng minh điều kiện đọc danh sách chưa đồng nhất với chi tiết. |
| 5 | Truy vấn SQL và giới hạn | Một phần | Không thấy hai API raw unsafe trong 333 tệp đã đếm. Có Zod, giới hạn kích thước ở các lối nhập đã xem. Phép dò tên API chưa chứng minh an toàn mọi phép dựng truy vấn. |
| 6 | Bí mật công khai và vị trí lưu tệp | Một phần | Dò mẫu ở 103 revision và bundle không thấy khớp, tên tệp môi trường lịch sử đều là ví dụ. Tệp đính kèm có service phân quyền và test tải. Không xác nhận mọi chuỗi giá trị có thể là bí mật. |
| 7 | Ngày, giờ và hydration | Một phần | Có 214 dòng `new Date(` và 6 dòng `Intl.DateTimeFormat`. Ngày của phiếu là DATE. Kiểm lifecycle và UTC+7 ở SLA. Chưa thử tất cả trang với múi giờ trình duyệt khác. |
| 8 | Sinh token và so sánh | Đã đạt trên hàm được kiểm | `auth/session.ts:23` lấy 32 byte ngẫu nhiên bằng crypto. `auth/csrf.ts:163` dùng so sánh hằng thời gian. TOTP mã hóa AES-256-GCM ở `auth/mfa-crypto.ts:35,62`. |
| 9 | Điều hướng và tác dụng khi GET | Một phần | `components/auth/destination.ts` chọn đích nội bộ theo trạng thái phiên. GET phản hồi chạy cập nhật hạn (`src/app/api/feedback/route.ts:21`), GET đợt có xử lý bù vòng đời có kiểm thử. Đây là hành vi có chủ ý và có chi phí, xem F-12. |
| 10 | Giao dịch và cạnh tranh | Đã đạt ở luồng khảo sát | 20 lượt nộp cùng nhiệm vụ tạo đúng một phiếu. 20 ensure mở cùng đợt một lần. Kiểm cả rollback. Các nghiệp vụ khác cần dẫn test riêng. |
| 11 | Lưu giới hạn tần suất | Đã đạt ở luồng kiểm | `prisma/schema.prisma:388` định nghĩa RateLimitBucket, `auth/rate-limit.ts` thực hiện trong DB. HTTP Tuần 8 nhóm 16 kiểm giới hạn dưới tải thử. |
| 12 | Rủi ro test xanh giả | Một phần | 122 dòng có `vi.mock` trong tập kiểm. MySQL và Playwright có fixture và nhiều vai trò thật trong ứng dụng. Đột biến làm mất lựa chọn cuối vẫn qua toàn bộ Vitest, xem F-09. |

**Các nghi ngờ đã bác bỏ trong phạm vi kiểm.** Quyền không chỉ nằm ở middleware, giới hạn tần suất của luồng đã kiểm được lưu trong DB, nộp đồng thời không tạo hai phiếu, và chênh lệch dữ liệu đào tạo không làm trễ việc mở đợt. Các kết quả này có ca MySQL hoặc HTTP tương ứng. Với ẩn danh, kết quả 0 nhóm ghép duy nhất chỉ áp dụng cho bộ medium.

## Các FR P0 thiếu nhãn trực tiếp

Đây là nơi đối chiếu nghiệp vụ, mã và ca liên quan cho 16 FR vắng nhãn đầy đủ trong phép dò. Các tệp trong cột cuối giúp kiểm lại một phần hoặc toàn bộ hành vi tương ứng. Không coi việc sửa tên test là nghiệm thu chức năng.

| Mã | Nơi cài đặt | Bằng chứng hành vi |
| --- | --- | --- |
| FR-31, 32, 148 | `template-input.ts`, `templates.ts`, `student-survey-input.ts` | `tests/templates.test.ts`, `tests/student-survey-input.test.ts`, UC-GOLD dựng nhóm đánh giá rồi khóa mẫu. F-09 nêu giới hạn. |
| FR-41, 142, 143, 144 | `campaigns.ts`, `campaign-readiness.ts`, `campaign-lifecycle.ts` | `tests/campaign-readiness.test.ts`, Tuần 7 nhóm 5–9. |
| FR-51, 53 | `src/components/student-surveys/survey-form.tsx`, `student-surveys.ts` | UC-GOLD và Tuần 8 HTTP/MySQL 17 nhóm. Bộ khóa nhóm 6–7 kiểm đồng thời, rollback. |
| FR-61, 63, 150 | `survey-results.ts`, `survey-score.ts`, `reports.ts` | `tests/survey-score.test.ts`, `tests/e2e/uc-gold.spec.ts` và bộ ma trận vai trò. Cần phân biệt ngưỡng lớp với ngưỡng gộp của Khảo thí. |
| FR-73, 76 | `feedback.ts`, `src/app/api/feedback/[id]/messages/route.ts`, nhánh transition | `tests/feedback-core-access.test.ts`, `scripts/verify-week10.ts`. |
| FR-102 | `src/app/api/health/route.ts` | `tests/health.test.ts` và HTTP production trả 200. |
| FR-140 | `catalog.ts`, `imports.ts`, `src/server/policies/can.ts` | `tests/catalog-services.test.ts`, `tests/rbac-policy.test.ts`, ma trận vai trò và phạm vi. |

**Giới hạn truy vết.** Bảng cơ sở ghi 12/124 tệp không chứa nhãn BR/FR/TC, trong đó có helper và fixture. Chạy `node docs/astra/doi-chieu-nguon.mjs` ở gốc repo để xuất danh sách, từng route và các khớp mã yêu cầu. Ví dụ `tests/health.test.ts` kiểm health nhưng không viết nhãn FR-102. Những ô thiếu trong bảng mã nguồn không đủ căn cứ kết luận chức năng hoặc test chưa tồn tại.
