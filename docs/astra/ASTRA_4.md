# ASTRA-4 · Xác minh tổng thể ngày 11/12/2026

**Mã ứng dụng đã kiểm:** `622334b` trên nhánh `chot/ban-cuoi`. Lượt chạy dùng clone mới, Node 24, lockfile đã vá, MySQL 8.4 và Mailpit trong project Docker riêng. Máy phát triển vẫn dùng DB và cổng riêng. Dữ liệu kiểm thử là dữ liệu giả.

| Kiểm tra | Baseline sau vá F-01 | Bản bàn giao |
|---|---:|---:|
| Cài từ lockfile | 678 gói, 41,9 giây | 667 gói, 32,4 giây |
| Migration | 11 | 16 trên schema mới, rồi seed medium thành công |
| Build production | Đạt, 50,7 giây | Đạt, 28,2 giây |
| Prisma, lint, TypeScript, Vitest qua `npm run check` | 2.252 đạt, 1 bỏ qua, 56,5 giây | 2.288 đạt, 1 bỏ qua, 40,7 giây |
| Playwright toàn bộ | 6/6 | 10/10, 236,1 giây gồm chuẩn bị DB |
| npm audit production | 3 cao | 0 cao, 0 nghiêm trọng, 5 vừa |

[Baseline chi tiết](BASELINE.md) · [Trước ASTRA-3U](anh/3u/truoc/tong-quan-1280.jpg) · [Hồ sơ so sánh ba trang và mười vai trò](so-sanh-giao-dien.html) · [Tổng quan sinh viên trước lần vá](anh/3u-cau-tai-khoan/tong-quan-sinh-vien.webp) · [Cùng màn hình trên bản production sau vá](anh/astra-4/tai-khoan-sinh-vien.webp)

### Luồng chạy và dữ liệu

- Cài sạch → tạo schema kiểm thử → migration → seed → build → start qua HTTPS cục bộ. UC-GOLD production đi từ lập đợt đến trả lời, tổng hợp và xuất báo cáo. Cả 3/3 ca production đạt trong 42,8 giây, gồm luồng lập đợt tới xuất báo cáo, dashboard mười vai trò và bố cục desktop/mobile. Bộ kiểm sử dụng tài khoản và phiếu giả trong schema fixture tách riêng.
- Đã build image Docker production từ Dockerfile và dùng Node bên trong image để ghi, đọc lại cùng một ô XLSX. Ứng dụng dùng ExcelJS trên máy chủ. Bản vá khóa `unzipper` ở 0.12.5 và cho Node nạp ExcelJS để bản build hoạt động với bộ đọc ZIP tùy chọn.
- Sao lưu schema đã seed rồi khôi phục vào một project MySQL mới. Công cụ xác nhận dữ liệu khớp ở 46 bảng. Bộ seed lần này có 0 tệp đính kèm. [Bằng chứng khôi phục cả tệp từ lần thử có tệp](../assets/tuan-14/fr-103-restore-guide.json)

### Bảng kiểm bảo mật

| Phạm vi | Bằng chứng và giới hạn |
|---|---|
| Xác thực, phiên, cookie | Đăng nhập qua HTTPS bằng tài khoản thử. Cookie access có Secure và HttpOnly. Có các ca kiểm auth, CSRF và proxy trong bộ kiểm dự án. |
| Quyền | TC-ALL-02 đối chiếu 62 điểm vào. Kiểm tra đầu cuối bao gồm mười vai trò, ngưỡng công bố và truy cập đối tượng ngoài phạm vi. |
| Ẩn danh | Trong dữ liệu seed, khi ghép theo đợt, lớp và ngày, 17 nhóm khớp chứa 200 phiếu và có 0 cặp duy nhất. Schema còn lưu ngày nộp. Kết quả này phụ thuộc bộ dữ liệu. UC-GOLD kiểm dấu định danh thử trong phản hồi và tệp xuất. |
| Tệp | Bộ kiểm bao gồm xác thực tệp nhập, quyền truy cập tệp đính kèm và xuất CSV/XLSX/PDF. |
| Header và nguồn yêu cầu | Phản hồi HTTPS đăng nhập có CSP, nosniff, X-Frame-Options và Referrer-Policy. Bộ kiểm dự án bao gồm CSRF cho các luồng ghi. |
| Bí mật | Quét theo mẫu khóa nhà cung cấp, khóa riêng, URL MySQL và khóa xác thực trong 2.237 blob văn bản trên các ref Git cục bộ tại thời điểm quét. Không thấy kết quả khớp. Cấu hình và khóa dùng để kiểm nằm ngoài Git. Đây là phép quét theo mẫu. |
| Phụ thuộc | Lần đo trước vá có 2 cảnh báo cao, 5 vừa. Sau vá hết mức cao, 5 mục vừa còn lại cùng liên quan đến `glob` qua chuỗi phụ thuộc Excel. `npm audit --omit=dev` vẫn trả mã 1. Cần đánh giá lại khi có bản tương thích. |

### Hiệu năng nhẹ

Bản production HTTPS, seed medium, một người dùng giả cho mỗi vai trò, 40 lượt GET tuần tự mỗi tuyến sau khi làm nóng. Cả 160 phản hồi đều thành công. p95 tính đến khi đọc xong nội dung.

| Tuyến | p95 (ms) |
|---|---:|
| Khảo sát của sinh viên | 58,4 |
| Thông báo | 34,1 |
| Hàng đợi phản hồi | 155,4 |
| Kết quả khảo sát | 41,0 |

Mốc ASTRA-1 dùng seed large. Các số trên chỉ mô tả tải nhẹ trên máy thử. F-12 và kết quả tải đồng thời trước đây vẫn được ghi riêng. [Phép đo trước](PHEP_DO_ASTRA_1.md)

### Phạm vi bàn giao

Nhóm tự thực hiện phần học thuật của ASTRA-5. G3 dành cho quyết định nhận bản đã kiểm, bao gồm năm cảnh báo vừa và các giới hạn nêu trên. Tag lịch sử `v1.0` trỏ tới `5c2a26c`. Nhóm chọn gộp vào `main` và tạo tag mới sau khi nghiệm thu. Gói mã nguồn tạo bằng `git archive`; khi cài ở máy mới, thực hiện mục “Chạy bản demo trên máy mới” trong [README](../../README.md).
