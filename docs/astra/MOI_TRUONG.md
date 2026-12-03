# Môi trường ASTRA-0

Ngày 24/11/2026 (UTC+7). Chế độ **Đầy đủ**. Mốc mã nguồn là tag cục bộ `truoc-chot`, commit `d59c392`. Hồ sơ nằm trên nhánh `chot/ban-cuoi`. Bản chạy thử là bản clone từ Git bundle của tag, tách khỏi website đang dùng.

| Kiểm tra | Lệnh hoặc bằng chứng | Quan sát |
| --- | --- | --- |
| Quyền ghi và shell | `node -e "require('fs').accessSync('.',2)"` và tạo hồ sơ trong docs | Đọc/ghi được trên Windows 11 10.0.26200 |
| Node và npm | `node -v`, `npm -v` | v24.21.0 và 11.19.0 |
| Docker | `docker context show`, `docker version`, `docker compose version --short` | desktop-linux, Engine 29.9.2, Compose 5.6.1 |
| Trình duyệt tự động | Khởi chạy `chromium.launch()` của Playwright và đọc phiên bản | Chromium headless 156.0.8078.4. Chrome cài trên máy cũng mở được, phiên bản 157.0.8103.79 |
| Máy chủ thử | `docker compose -p astra0-c597d6da -f compose.astra.local.yml port db 3306` | `[::1]:3306` thuộc MySQL 8.4.11 của dự án Compose thử. MySQL sử dụng hằng ngày ở địa chỉ IPv4 riêng. Script db:prepare đã đối chiếu UUID trước khi tạo shadow. |
| Dữ liệu thử | Tên DB `astra0_c597d6da`. Script E2E dùng DB riêng có hậu tố ngẫu nhiên. | Cấu hình giả từ .env.example nằm trong thư mục tạm. Script gốc yêu cầu tên .env nên tên này trỏ tới cùng tệp thử .env.test. Mailpit thử ở cổng 35125/35825. |
| Mạng | `npm ci --no-audit --no-fund`, `npm audit --omit=dev --json` | Cài theo lockfile và nhận kết quả kiểm thư viện từ npm. |

Cách chạy lại được mô tả trong [báo cáo đường cơ sở](BASELINE.md). Mỗi phiên cần kiểm tra lại môi trường và dùng dữ liệu giả trước khi đo.

## ASTRA-1

24/11/2026 23:58 +07:00 · Nhánh chot/ban-cuoi, mốc ac53de8. Đã xác minh Node 24.21.0, Docker 29.9.2 và Chromium 156.0.8078.4. Bản clone và Compose astra1-6f9d682d dành riêng cho kiểm định.

25/11/2026 00:03 +07:00 · Cài sạch và triển khai 11 migration thành công. Seed medium tạo 1.500 sinh viên giả và 120 lớp học phần. Sau khi dừng tại F-03, db và mailpit thuộc Compose astra1-6f9d682d đều ở trạng thái exited.

26/11/2026 · ASTRA-1 dùng chế độ **Đầy đủ**. Dùng checkout kiểm định, Compose, DB và Mailpit riêng, phiên Chromium với dữ liệu giả. Đã dừng hai container thử khi kết thúc. [Cấu hình, phép đo và các giới hạn](PHEP_DO_ASTRA_1.md).

27/11/2026 · Chế độ Đầy đủ. Cài sạch từ Git bundle trong thư mục tạm, dùng MySQL và Mailpit riêng, Chromium và HTTPS trên loopback. Đã dỡ các container của lượt kiểm này. [Kết quả](XAC_MINH_SAU_F02.md).

## ASTRA-2

01/12/2026 · CH-06 chạy ở chế độ Đầy đủ trên cùng MySQL/Mailpit thử và Chromium. Bản sao script kiểm Tuần 5 dùng cổng Mailpit 38025, đúng stack cô lập.

01/12/2026 · Chế độ **Đầy đủ**. Dùng MySQL, Mailpit, Chromium và tài khoản thử riêng cho F-16. Phép kiểm chuyển đổi dữ liệu cũ chạy trên sáu bảng tạm trong một kết nối MySQL. [Kết quả](../KIEM_DINH_ASTRA.md#kết-quả-f-16)

30/11/2026 · Chế độ **Đầy đủ**. F-07 được kiểm trong bản sao riêng trên Windows bằng MySQL, Mailpit và Chromium. Các ca cấp quyền dùng tài khoản giả. GitHub Actions chạy độc lập trên bản công khai. [Kết quả F-07](../KIEM_DINH_ASTRA.md#kết-quả-f-07)

30/11/2026 · F-08 được kiểm trên cùng môi trường cách ly. Bộ kiểm cấu hình Tuần 7 trên máy dùng đúng hai cổng Mailpit của stack thử. GitHub chạy script gốc với cổng mặc định. Python dùng để đọc lại PDF có pypdf 6.10.0. [Kết quả F-08](../KIEM_DINH_ASTRA.md#kết-quả-f-08-về-ngưỡng-công-bố)

## ASTRA-3 · 03/12/2026

Chế độ **Đầy đủ**. Windows, Node 24, Chromium, MySQL và Mailpit riêng. Script kiểm thư phân giải cổng từ đúng dịch vụ Compose. Bản production dùng HTTPS loopback với chứng chỉ thử. Đã kiểm phiên đăng nhập bằng tài khoản tạm thời. [Bằng chứng HTTP](../BAO_MAT_KIEM_TRA.md)

03/12/2026 · ASTRA-3U, chế độ Đầy đủ. Ba trang thí điểm chạy bằng bản build production qua HTTPS loopback trên Windows, Chromium và MySQL riêng. Kiểm E2E dùng database thử riêng. [Phạm vi đo](UI_TINH_CHINH.md)
