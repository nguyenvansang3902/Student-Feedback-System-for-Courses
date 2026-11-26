# Nghiệm thu kỹ thuật Tuần 15

Ngày 11/11/2026, bản 1.0 đã chạy qua các luồng khảo sát và xuất kết quả. [Các lần cập nhật tiếp theo](bao-cao-tien-do/tuan-15.md)

## Kiểm tra và giới hạn

`npm run check` tại Windows đã qua schema, ERD, lint, TypeScript và **93/93 tệp Vitest**. Có **2.155 passed, 1 skipped / 2.156**. Ca skipped cần quyền tạo symlink. [Bằng chứng](assets/tuan-15/check.json)

GitHub Actions đã qua cả ba job **check, smoke và e2e** trên commit ứng dụng `e53d083` (metadata 1.0.0). [Run GitHub Actions](https://github.com/nguyenvansang3902/Student-Feedback-System-for-Courses/actions/runs/42982583192) · [Kết quả](assets/tuan-15/ci-e53d083.json)

Playwright ngày 11/11 đã qua **6/6 ca** trên mã ứng dụng `d39d4cc`, nền cho bản 1.0. Ca chính UC-GOLD qua tám chặng trong **87,31 giây**, có tải CSV, Excel và PDF. Bộ này kết hợp trình duyệt và HTTP trên MySQL thử. Lượt kiểm tay trọn luồng ngày 04–05/11/2026 được ghi riêng. [Lượt kiểm Tuần 15](UC_GOLD_TUAN_15.md) · [Kiểm tay Tuần 13](assets/tuan-13/manual-uc-gold.json)

Bản Docker demo báo phiên bản `1.0.0`. Lượt kiểm tra đăng nhập qua biểu mẫu với năm vai trò, mở phiếu còn hạn, đợt khảo sát, kết quả đúng lớp, báo cáo Lãnh đạo và hàng đợi Thanh tra. Đã lọc và tải CSV **6.311 byte** trên màn hình. Các cảnh dùng dữ liệu mẫu đã chuẩn bị. [Kết quả rà demo](assets/tuan-15/demo-rehearsal.json)

- Chỉ số p95 **3.595,91 ms** trong lượt đo 200 nhiệm vụ nộp phiếu cao hơn mục tiêu 3.000 ms. Dữ liệu kiểm khả năng tiếp cận còn các mục cần đánh giá thủ công. [Hiệu năng](HIEU_NANG_TUAN_13.md) · [Giới hạn kiểm thử](LOI_CON_TON_TUAN_13.md)
- Mô hình bảo vệ danh tính ở tầng ứng dụng. Quyền hạ tầng, log ngoài ứng dụng và nội dung tự tiết lộ có thể tạo khả năng suy đoán. Thanh tra dùng hệ thống để quản lý hồ sơ. Phản hồi thi của Khảo thí và thủ tục phúc khảo có phạm vi riêng. [Đặc tả](DAC_TA_NGHIEP_VU.md) · [Điều chỉnh số 01](BO_SUNG_01_TAC_NHAN.md)
- FR-145 (P1) còn mở phần theo dõi lô nhập và hoàn tác khi dữ liệu chưa được chốt vào đợt. Đây là phần chênh 2 điểm so với mốc kế hoạch 215/219.
- Bốn yêu cầu P2 còn mở gồm quản lý phiên theo thiết bị (FR-09), gợi ý chủ đề và cảm xúc cho góp ý (FR-110), API trạng thái hoàn thành (FR-111) và đánh giá riêng từng giảng viên (FR-112). [Ma trận yêu cầu](PROGRESS.md)
