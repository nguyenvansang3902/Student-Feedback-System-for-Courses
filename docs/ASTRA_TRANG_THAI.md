# Trạng thái kiểm định cuối

**11/12/2026 · ASTRA-6.** Nhóm duyệt G3 cho bản `7182269`. Commit gộp `2095019` trên main có cùng cây tệp với bản được duyệt. Mốc bàn giao là `v1.0.0`. [Hướng dẫn trên máy mới và thực hành 10 vai trò](../HUONG_DAN_CHAY_VA_10_VAI_TRO.txt)

**11/12/2026 · ASTRA-4.** Hoàn tất xác minh trên bản cài mới. ASTRA-5 giao cho nhóm. Nhóm đã duyệt G3 sau khi nhận phiếu nghiệm thu. [Phiếu nghiệm thu](astra/ASTRA_4.md)

**10/12/2026 · Hoàn tất ASTRA-3U.** Đã nghiệm thu ba trang thí điểm và tổng quan mười vai trò sau khi nhóm chọn giao diện học thuật. Bản production build thành công. 2.288 kiểm thử đạt, một ca bỏ qua. Playwright đạt 11/11. [So sánh giao diện](astra/so-sanh-giao-dien.html) · [Phiếu nghiệm thu](astra/UI_TINH_CHINH.md#nghiệm-thu-ngày-10122026)

**04/12/2026 · ASTRA-3U.** Đã thay chủ đề theo bộ minh họa học thuật nhóm chọn. Kiểm tra đủ mười vai trò ở hai chế độ. [Giao diện](astra/so-sanh-giao-dien.html) · [Kết quả kiểm tra](astra/UI_TINH_CHINH.md#bản-học-thuật-ngày-04122026)

**03/12/2026 · ASTRA-3U đã mở theo Q5.** Ba trang thí điểm đã có ảnh trước và sau ở 360, 768, 1280 px. Đang ở G-UI, chờ nhóm duyệt hướng tinh chỉnh. [Xem so sánh](astra/so-sanh-giao-dien.html) · [Phiếu duyệt](astra/UI_TINH_CHINH.md)

**03/12/2026 07:25 (UTC+7) · ASTRA-3 đã hoàn tất.** 2.284 kiểm thử đạt, 1 bỏ qua trên Windows. Playwright đạt 8/8 ở lượt cuối. Bản production chạy được qua HTTPS và npm audit báo 0 cảnh báo. Giai đoạn kế tiếp chỉ bắt đầu theo yêu cầu mới của nhóm. ASTRA-3U đang chờ cho phép. [Báo cáo ASTRA-3](KIEM_DINH_ASTRA.md#báo-cáo-astra-3--03122026)

**02/12/2026 · ASTRA-2 đã hoàn tất.** Đã nghiệm thu 15/15 tình huống G2 trên dữ liệu thử theo yêu cầu của nhóm. Dừng tại G2. ASTRA-3 chờ yêu cầu mới. [Kết quả nghiệm thu](KIEM_DINH_ASTRA.md#nghiệm-thu-g2-ngày-02122026)

**01/12/2026 · ASTRA-0 và ASTRA-1 đã hoàn thành. ASTRA-2 chờ nhóm nghiệm thu G2.** Nhóm đã duyệt F-18. Bản trên Windows dùng `cross-spawn@7.1.2`, cài sạch và build thành công, 2.282 kiểm thử đạt, 1 bỏ qua, Playwright 7/7 và audit production 0 cảnh báo. [Kết quả F-18](KIEM_DINH_ASTRA.md#kết-quả-f-18) · [Phiếu G2](KIEM_DINH_ASTRA.md#phiếu-nghiệm-thu-thủ-công-sau-khi-sửa)

Nhóm cho biết tiểu luận kết thúc vào cuối tháng 12. Sau G2, gom các mục P1 đã có bằng chứng thành một danh sách để nhóm chọn theo ảnh hưởng tới buổi demo. Ưu tiên xác minh luồng chính ở ASTRA-4, bàn giao ở ASTRA-6 và chừa 5–7 ngày cho nhóm tự chạy, tập bảo vệ. ASTRA-3U tùy nhóm quyết định.

01/12/2026 · Nhóm duyệt và đã kiểm xong CH-06. Trên Windows, `npm run check` đạt 2.282 ca, 1 bỏ qua. Build đạt, Playwright đạt 7/7, luồng nhập liệu HTTP đạt 23/23. CI trên `main` tại `d455f6d` đạt cả ba job. Phiếu G2 hiện có 15 tình huống. Đã gửi nhóm lựa chọn về F-18, cảnh báo thư viện mới phát hiện trong lần kiểm này. [Kết quả và phạm vi](KIEM_DINH_ASTRA.md#kết-quả-ch-06)

01/12/2026 13:06 (UTC+7) · Đã chốt phần kỹ thuật trong phạm vi duyệt tại G1. CI của `66894ac` đạt 3/3. Nhóm còn tự kiểm G2. CH-06 được ghi riêng là đạt một phần theo đối chiếu tài liệu tham chiếu. [Báo cáo đợt sửa](KIEM_DINH_ASTRA.md#báo-cáo-astra-2--01122026)

**01/12/2026 · ASTRA-2, chờ nhóm nghiệm thu G2.** Đã hoàn thành ASTRA-0 (đo đường cơ sở) và ASTRA-1 (kiểm định và lập danh sách phát hiện). Đã xử lý F-01, F-03, F-04, F-05, F-06, F-07 và F-16. F-08 đã áp dụng ngưỡng công bố. Nhóm giữ ngày nộp để xét riêng. [Kết quả F-16](KIEM_DINH_ASTRA.md#kết-quả-f-16)

Tiến độ kiểm định ước tính **42%** theo bảy giai đoạn bắt buộc. Cách tính là (2 + 7,5/8) / 7. ASTRA-3U là giai đoạn tùy chọn. Bước tiếp theo của nhóm là chạy [phiếu nghiệm thu G2](KIEM_DINH_ASTRA.md#phiếu-nghiệm-thu-thủ-công-sau-khi-sửa). Khi đạt, nhóm xác nhận `NGHIỆM THU ASTRA-2`.

30/11/2026 18:31 (UTC+7) · Bản F-07 trên GitHub `main` tại `f8727c4` đạt cả ba nhóm check, e2e và smoke. Nhóm đã duyệt sàn 3 phiếu cho F-08, bao gồm đợt cũ. Giữ mặc định 5 phiếu và giữ ngày nộp để xét riêng. [GitHub Actions](https://github.com/nguyenvansang3902/Student-Feedback-System-for-Courses/actions/runs/46408355465)

Ngày 27/11, bản F-06 và F-09 trên GitHub `main` tại `cdb577b` đã qua cả ba nhóm check, e2e và smoke. [GitHub Actions](https://github.com/nguyenvansang3902/Student-Feedback-System-for-Courses/actions/runs/46029894068)

| Bước ngày 24/11/2026 (UTC+7) | Kết quả |
| --- | --- |
| Kiểm tra đầu vào | Node, Docker, Playwright chạy được. Nhánh UI có 17 tệp chưa lưu thành commit. |
| Lập mốc | Lưu 17 tệp tại `d59c392`, đặt tag cục bộ `truoc-chot`, tạo nhánh `chot/ban-cuoi`. Bản đo là bản clone sạch từ tag. |
| Chuẩn bị tài liệu | Lúc đo baseline đã có 3/4 tài liệu tham chiếu. Sau G0 đã nhận [tệp thứ tư](goc/prompt_toi_thuong_chot_ban_cuoi.md) và đối chiếu SHA-256. Hồ sơ hiện đủ 4/4. |
| Đo | Cài sạch, hai schema hợp lệ, 11 migration đồng bộ. Check 2.252 đạt và 1 bỏ qua. Audit báo 3 gói mức cao, 1 mức vừa. |
| Dừng | F-01 build mã 1. F-02 chuỗi phụ thuộc Prisma có cảnh báo cao. Hai container thử đã dừng. |

Ở thời điểm kết thúc ASTRA-0, nhóm chờ lệnh bắt đầu ASTRA-1. Bảng so sánh hai lượt đo và phiếu G0 sau vá nằm ở cuối báo cáo.

[Báo cáo và phiếu G0](astra/BASELINE.md) · [Môi trường](astra/MOI_TRUONG.md) · [Prompt](ASTRA_PROMPT.md)
Cập nhật lúc 24/11/2026 18:57 +07:00.

24/11/2026 22:06 +07:00 · Người dùng duyệt sửa baseline F-01. Đã đổi Next.js thành 16.4.6 trong manifest và lockfile. Đang kiểm tra trên bản cài sạch với DB giả riêng.

24/11/2026 22:56 +07:00 · Đã kiểm tra xong. Build mã 0, check 2.252 đạt và 1 bỏ qua, E2E 6/6 đạt, smoke production 2/2 URL trả 200. Đã dừng container thử. Đã kết thúc lượt đo sau vá.

G0 đã nhận đủ ba câu trả lời. Nhóm chưa xác định ngày nộp và bảo vệ, GVHD chưa yêu cầu giữ nguyên phần nào, nhóm chưa rõ thời điểm chuyển model. Lần tiếp tục chỉ đối chiếu mốc Git khi chưa có xác nhận bổ sung.

24/11/2026 23:51 +07:00 · Đã bổ sung tài liệu tham chiếu cuối cùng. Lệnh bắt đầu ASTRA-1 vẫn chờ người dùng.

24/11/2026 23:58 +07:00 · Người dùng đã bắt đầu ASTRA-1. Mã kiểm định ac53de8, chế độ Đầy đủ. Đang kiểm tra ẩn danh, phân quyền và chuẩn bị dữ liệu giả riêng.

25/11/2026 00:03 +07:00 · Đã báo F-03 P0 và dừng hai container thử. Chờ lựa chọn **DUYỆT SỬA KHẨN F-03** hoặc **TIẾP TỤC ASTRA-1, ĐỂ F-03 ĐẾN G1**.

26/11/2026 · Tiếp tục ASTRA-1 theo lệnh của nhóm. F-03 đạt 8/8 ca Thanh tra, check 2.252 đạt và 1 bỏ qua, E2E 6/6. F-04 chờ G1. Đang đối chiếu cơ sở dữ liệu, route, quy ước và truy vết bằng bản sao thử.

26/11/2026 · G1 đã có báo cáo, bảng 130 BR/FR, hồ sơ các giả thuyết, số đo và 30 ảnh giả lập. F-04 chưa sửa. Nhóm chọn phạm vi và trả lời Q1–Q5 trước ASTRA-2. [Cổng quyết định](KIEM_DINH_ASTRA.md#quyết-định-g1).

27/11/2026 · F-04 đủ điều kiện nghiệm thu kỹ thuật. HTTP 20/20, check 2.252 đạt và 1 bỏ qua, Playwright 6/6. Audit vẫn ghi nhận ba cảnh báo mức cao thuộc F-02. [Kết quả](astra/F04_KET_QUA.json) · [Phiếu kiểm tay](KIEM_DINH_ASTRA.md#phiếu-nghiệm-thu-thủ-công-sau-khi-sửa).

GitHub `main` tại `c8baccd` đã nhận F-04, bản cập nhật Next.js 16.4.6 và tổng kết 15 tuần. Cả ba job check, e2e và smoke đều đạt. [GitHub Actions](https://github.com/nguyenvansang3902/Student-Feedback-System-for-Courses/actions/runs/45874189380).

27/11/2026 · F-03 đã lên main tại ac794d0. F-02 đã lên main tại 1e341bf. Đã dựng và chạy bản sạch qua HTTPS, nộp phiếu đến xuất kết quả, sao lưu và khôi phục 46 bảng. [Đối chiếu](astra/XAC_MINH_SAU_F02.md). Bước tiếp theo là đối chiếu các mục còn mở ở G1 với quyết định của nhóm trước khi sửa tiếp hoặc chốt G3.

27/11/2026 12:36 (UTC+7) · Ba nhóm CI đều đạt trên `main`. G1 còn chờ quyết định F-05 về yêu cầu xác thực hai bước của vai trò Thanh tra. [GitHub Actions](https://github.com/nguyenvansang3902/Student-Feedback-System-for-Courses/actions/runs/45945459468)

27/11/2026 · G1 đã nhận quyết định F-05. MySQL dùng danh sách vai trò mặc định của ứng dụng, gồm duy nhất ADMIN. Lần đầu Vitest gặp lỗi nạp thư viện Rolldown trên Windows. Chạy lại `npm run check` đạt 2.252 ca, một ca bỏ qua. Các mục F-06–F-08 và F-16 còn chờ quyết định.

30/11/2026 · F-08 về ngưỡng công bố đạt cả ba nhóm check, e2e và smoke trên GitHub main tại 23f67ef. [GitHub Actions](https://github.com/nguyenvansang3902/Student-Feedback-System-for-Courses/actions/runs/46463548153)
