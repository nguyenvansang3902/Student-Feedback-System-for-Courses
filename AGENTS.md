# AGENTS.md: Website quản lý khảo sát và phản hồi SV (Next.js + MySQL)

## Mục tiêu

Tiểu luận chuyên ngành HK1 2026-2027, 15 tuần, nhóm tối đa 3 sinh viên, GVHD chấm. Trọng tâm: NGHIỆP VỤ rõ ràng, bảo mật (bcrypt, JWT, 2FA cho ADMIN, phân quyền), tiến độ báo cáo trung thực mỗi tuần.

Khi cập nhật GitHub, ghi ngắn gọn việc đã làm và kết quả kiểm tra. Gộp phần hoàn thiện vào tổng kết 15 tuần và ghi đúng ngày thực hiện.

## Đầu mỗi phiên

1. Đọc docs/PROJECT\_STATE.md và tuần hiện tại trong docs/KE\_HOACH\_15\_TUAN.md; đọc docs/DAC\_TA\_NGHIEP\_VU.md khi đụng nghiệp vụ.
2. Nêu kế hoạch tối đa 10 dòng, rồi làm.
3. Chạy `npm run check` trước khi báo xong.
4. Cập nhật docs/PROJECT\_STATE.md, docs/PROGRESS.md, docs/AI\_USAGE.md, docs/TRUY\_VET.md.
5. Kết thúc bằng BÁO CÁO PHIÊN (đã làm, cách kiểm tra, kết quả chạy thật, tồn tại, việc tiếp theo).

## Lệnh người dùng

BẮT ĐẦU TUẦN N · NGHIỆM THU · BÁO CÁO TUẦN N · THAY ĐỔI: ... · GIẢI THÍCH: ... · AUDIT · TRẠNG THÁI

## Quy tắc cứng

* Chỉ làm đúng phạm vi tuần hiện tại; không làm trước.
* Không bịa kết quả, tỉ lệ, ảnh chụp, đóng góp thành viên. Việc không chạy được thì nói rõ.
* Hỏi trước khi: chi tiền, deploy công khai, dùng dữ liệu thật, xóa dữ liệu/DB, force push, đổi công nghệ, bỏ hoặc đổi tính năng P0, thêm thư viện nặng.
* Không commit bí mật; chỉ commit .env.example. Chỉ dữ liệu giả.
* Logic nghiệp vụ nằm trong src/server/services; mọi service nhận actor và gọi policy trước khi truy cập dữ liệu; từ chối mặc định.
* Không dùng middleware làm lớp phân quyền duy nhất.
* Mật khẩu bcrypt (cost >= 12, tối đa 72 byte); phiên JWT access ngắn + refresh xoay vòng lưu băm; cookie httpOnly; không dùng localStorage cho token.
* ADMIN bắt buộc TOTP; route quản trị kiểm role = ADMIN và mfa = true.
* Phiếu trả lời ẩn danh: SurveyResponse/SurveyAnswer không có liên kết tới người dùng; không log nội dung phiếu.
* Mọi quy tắc nghiệp vụ (BR-xx) có test gắn mã.
* Giao diện, thông báo, tài liệu bằng tiếng Việt; tên biến/hàm bằng tiếng Anh; commit theo conventional commits và nhắc mã FR/BR.

## Công nghệ

Next.js (App Router) + TypeScript strict, Prisma + MySQL 8 (utf8mb4), Zod, Tailwind + shadcn/ui, jose, bcrypt/bcryptjs, otplib, nodemailer, exceljs, Vitest, Playwright. Docker Compose: db + mailpit.

## Lệnh npm

dev · build · start · lint · typecheck · test · test:e2e · check · db:migrate · db:seed · db:reset · demo · scheduler · progress · admin:create · admin:reset-2fa
- Vai trò: SINH_VIEN, GIANG_VIEN, TRUONG_BO_MON, TRUONG_KHOA, CAN_BO_DBCL, LANH_DAO, ADMIN, PHONG_DAO_TAO, PHONG_KHAO_THI, THANH_TRA.
- Điều chỉnh số01 và phạm vi việc bù G1: [docs/BO_SUNG_01_TAC_NHAN.md](docs/BO_SUNG_01_TAC_NHAN.md); chưa làm Tuần7 khi chưa có lệnh BẮT ĐẦU TUẦN 7.
- ADMIN không xem dữ liệu nghiệp vụ nhạy cảm/hồ sơ Thanh tra.

## Docker trong môi trường Windows này

- Kho Docker WSL dùng chung trên máy này là `D:\DockerData\DockerDesktopWSL`, ngoài AppData/MSIX. Đã đối chiếu bốn cách mở trực tiếp từ Codex, CLI, CUA và shortcut Explorer; cả bốn dùng cùng backend, engine/volume/MySQL và checkpoint dữ liệu. [Hướng dẫn và phạm vi đã kiểm](docs/DOCKER_MOT_KHO_DU_LIEU.md).
- Sau cập nhật Docker Desktop hoặc Codex, kiểm lại hai cấu hình vật lý cùng trỏ tới kho D: và backend thực đang dùng đúng kho trước khi ghi. Nếu identity, schema hoặc dữ liệu khác checkpoint phù hợp thời điểm, dừng để đối chiếu ngữ cảnh/bản sao; không migrate, seed hay reset để che chênh lệch chưa rõ nguyên nhân.
- Giữ quyền thư mục đích cho tài khoản hiện tại, SYSTEM và Administrators; SQL/VHDX/bản cấu hình riêng không đưa vào Git. [Bằng chứng vận hành mới](docs/assets/van-hanh/docker-single-store-20261105.json) tách khỏi [số liệu Tuần 13 lịch sử](docs/assets/tuan-13/main-data-verification.json).

## Giai đoạn nâng cấp giao diện

- Trạng thái UI: **chế độ A, biểu tượng B, đã triển khai UI-0 đến UI-5, chờ nghiệm thu của người dùng**. Mốc trước nâng cấp là `v1.0`. [Báo cáo UI-4](docs/UI_BAO_CAO_UI_4.md) · [Báo cáo UI-5](docs/UI_BAO_CAO_UI_5.md) · [Prompt](docs/UI_NANG_CAP_PROMPT.md)
- Ngày 11/11/2026, người dùng gửi lại prompt và yêu cầu UI-0 sau Tuần 15. Ngày 23/11/2026, yêu cầu tiếp tục đến hết nâng cấp cho phép thực hiện UI-4 và UI-5 theo thứ tự. Kiểm tra iPhone thật được để sau và các bước nghiệm thu do người dùng thực hiện. Với yêu cầu mới, `BẮT ĐẦU GIAI ĐOẠN UI-n` áp dụng quy trình UI. `BẮT ĐẦU TUẦN n` tiếp tục nghiệp vụ theo prompt chính và Điều chỉnh số 01.
- Phạm vi là CSS, bố cục, thành phần và tài nguyên hiển thị. Giữ route, form ID, test selector, quyền, xác thực, ẩn danh, schema và nghiệp vụ. Lỗi do hành vi thì hoàn tác phần gây lỗi. Trang bổ sung giới hạn ở trạng thái hệ thống và style guide dev. Đề xuất đổi hành vi ghi ở `docs/UI_DE_XUAT.md`.
- E1 chỉ áp dụng seed giả ở UI-D theo prompt. E2 ưu tiên hàm đọc sẵn, hàm mới cần người dùng đồng ý, đi qua `can()`, chỉ trả dữ liệu trong phạm vi và có test. E3 chỉ thêm thuộc tính HTML hỗ trợ trình duyệt và trợ năng. Ở chế độ B, P0 nghiệp vụ của tuần luôn được ưu tiên.
- Dùng nền trắng, màu cam đất #D97757 và nền nâu than cho chế độ tối đã được duyệt ở ASTRA-3U, dùng token chung, AppShell và điều hướng thật cho các vai trò. Đưa việc cần làm lên trang chủ vai trò, ưu tiên luồng sinh viên trên điện thoại. Biểu đồ cần nhãn và bảng thay thế. Số liệu bị khóa ngưỡng chỉ hiện thông báo. Phiếu giữ ẩn danh ở mức ứng dụng, hồ sơ Thanh tra dùng thiết kế kín đáo và giữ bí mật.
- Tự vẽ SVG, dùng một bộ icon có giấy phép mở, ghi nguồn. Tự lưu trữ font và tài nguyên, giữ CSP và header bảo mật. Thư viện mới theo danh sách prompt. Văn bản ngắn, giữ thuật ngữ và ngữ cảnh từng vai trò, ghi thay đổi câu chữ. Tránh hiệu ứng phô trương, số liệu và lời chứng thực giả, thay đổi dữ liệu thật, bí mật hoặc cấu hình triển khai.
- Mỗi giai đoạn chạy check, E2E và axe theo phạm vi, đo tương phản và hiệu năng, lưu ảnh trước/sau nén, tự chấm rubric với dẫn chứng. WCAG 2.2 AA là mục tiêu, viền ô nhập đạt ít nhất 3:1. SUS do nhóm tự thu thập. Commit `ui:` và tag `ui-n-xong` trên nhánh riêng, chờ nghiệm thu. Push cần người dùng đồng ý.

## Quy tắc giao diện

- Dùng AppShell, PageHeader và thành phần dùng chung cho màn hình mới. Lấy màu từ token. Khung của phiếu và trang xác nhận nộp không thêm thông tin định danh.
- Thiết kế trạng thái tải, rỗng, lỗi và không đủ quyền. Câu chữ chỉ rõ thao tác tiếp theo. Nhãn nút là động từ và đối tượng. Liên kết nội bộ dùng mũi tên phải hoặc chevron nếu cần.
- Dùng quy tắc xuống dòng hoặc dấu ba chấm kèm tên đầy đủ cho chuỗi dài. Định dạng số và ngày bằng `vi-VN`.
- Kiểm ở 360 px, dùng bàn phím, giữ focus hiển thị và chạy axe. Màn hình mới đạt các quy tắc này trước khi nghiệm thu. [Báo cáo UI-1](docs/UI_BAO_CAO_UI_1.md)
