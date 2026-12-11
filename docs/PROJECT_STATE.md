# Trạng thái dự án

11/12/2026 · Nhóm duyệt nghiệm thu và chốt phiên bản `v1.0.0` trên main. [Hướng dẫn bàn giao](../HUONG_DAN_CHAY_VA_10_VAI_TRO.txt)

11/12/2026 · ASTRA-4 hoàn tất trên bản cài từ đầu. [Kết quả và điều kiện bàn giao](astra/ASTRA_4.md)

Tuần 15 · Thanh đầu trang dùng màu giấy, nút tài khoản ghép tranh và tên đầy đủ của vai trò. [Tổng quan sinh viên](astra/anh/3u-cau-tai-khoan/tong-quan-sinh-vien.webp)

10/12/2026 · Tuần 15. Hoàn tất ASTRA-3U với nền sáng trắng, điểm nhấn cam đất và chân trang đuốc – bình ô liu. [Phiếu nghiệm thu](astra/UI_TINH_CHINH.md#nghiệm-thu-ngày-10122026)

Tuần 15 · Chân trang căn giữa tên hệ thống, với đuốc bên trái và bình có nhành lá bên phải.

Tuần 15 · Giao diện sáng dùng nền trắng. Cuối menu có hình cuộn giấy và bút lông.

- Tuần 15 · Đã khôi phục chấm vàng trên logo, cân lại tranh đăng nhập và mở rộng video trên trang tổng quan mười vai trò. [Đăng nhập](astra/anh/3u-bo-cuc/dang-nhap-light-1440.webp) · [Tổng quan](astra/anh/3u-bo-cuc/tong-quan-light-1440.webp)

- Tổng kết tuần 15 · Giao diện học thuật màu cam đất đã áp dụng trên mười vai trò. [Ảnh màn hình](astra/so-sanh-giao-dien.html)

- Tuần hiện tại: Tuần 15. Tổng kết kỹ thuật cập nhật đến 01/12/2026.
- Đã kiểm CH-06 trên tệp nhập và xuất trong môi trường thử. Sau đó nhóm duyệt F-18 và cập nhật `cross-spawn` lên 7.1.2 trên Windows. [Kết quả F-18](KIEM_DINH_ASTRA.md#kết-quả-f-18)
- Đã kiểm nguồn sự kiện tự động và người thao tác trong nhật ký. ASTRA-2 đang chờ nhóm nghiệm thu G2. [Kết quả F-16](KIEM_DINH_ASTRA.md#kết-quả-f-16)
- Đã kiểm ngưỡng công bố 3 phiếu trên các đợt cũ và mới. [Kết quả F-08](KIEM_DINH_ASTRA.md#kết-quả-f-08-về-ngưỡng-công-bố)
- Đã kiểm luồng cấp quyền nhạy cảm khi tạo và sửa tài khoản, gồm lý do, mã TOTP, nhật ký và thông báo. [Kết quả F-07](KIEM_DINH_ASTRA.md#kết-quả-f-07)
- Ngày 27/11 đã kiểm xong quy tắc tách người xét duyệt ở ba luồng và cách lưu câu trả lời nhiều lựa chọn. [Kiểm định F-06, F-09](KIEM_DINH_ASTRA.md#kết-quả-f-06-và-f-09)
- [Tuần 14 · Docker và khôi phục dữ liệu](bao-cao-tien-do/tuan-14.md) · [Tuần 15 · Khảo sát, giao diện và phân quyền](bao-cao-tien-do/tuan-15.md)

- Tiến độ **213/219 điểm (97,3%), 79/84 FR**. Kế hoạch lũy kế 215/219. FR-145 và bốn FR P2 còn mở. [Ma trận FR](PROGRESS.md)

## Chạy và kiểm tra

- Bản demo dùng Docker Linux containers và Node.js 24. Chạy `node scripts/start-demo-compose.mjs`. Website ở `http://127.0.0.1:3014`, Mailpit ở `http://127.0.0.1:8034`. [README](../README.md)
- Thư mục dự án trên máy hiện tại là `C:\Users\nguye\Documents\20-10-2026\website-khao-sat-phan-hoi`. [Mở lại dự án](../README.md#mở-lại-dự-án-hằng-ngày-trên-windows)
- Dữ liệu dự án trên máy hiện tại dùng launcher `KHOI_DONG_DU_AN.cmd` và cổng 3000. Kho Docker WSL trên máy ở `D:\DockerData\DockerDesktopWSL`. [Hồ sơ Docker](DOCKER_MOT_KHO_DU_LIEU.md)
- Ngày 24/11/2026 đổi mã 10 tài khoản mẫu sang đuôi `KS` trên dữ liệu cục bộ. Bản chạy cổng 3000 đăng nhập thành công cả 10, với `ADMINKS` vào bước TOTP đã thiết lập. Nhóm container chính là `website-khao-sat-phan-hoi`. [Danh sách tài khoản](../README.md#tài-khoản-demo-dev)
- Ngày 24/11/2026 sửa chữ đại diện của “Quản trị dự án” thành `QD` trong menu tài khoản và các màn hình dùng cùng thành phần.
- Trang kích hoạt chỉ dẫn đến Mailpit trong các cấu hình chạy cục bộ của dự án. [Tạo và kích hoạt quản trị viên để trình diễn](HUONG_DAN_SU_DUNG.md#tạo-quản-trị-viên-để-trình-diễn)
- Mỗi QR mới ở màn thiết lập 2FA có hiệu lực 60 giây. Cuối phiên, màn hình yêu cầu đăng nhập lại nếu thời gian còn lại dưới 60 giây và cần cấp QR mới. [Hướng dẫn xác thực](../README.md)
- Check Windows trên gói 1.0.0 qua 93 tệp, 2.155 passed và 1 skipped do quyền symlink. [Kết quả](assets/tuan-15/check.json)
- CI trên commit ứng dụng `e53d083` qua cả check, smoke và e2e. [GitHub Actions](https://github.com/nguyenvansang3902/Student-Feedback-System-for-Courses/actions/runs/42982583192) · [Kết quả](assets/tuan-15/ci-e53d083.json)
- Hồi quy UC-GOLD qua 6/6 ca ngày 11/11 trên mã ứng dụng nền `d39d4cc`. Lượt kiểm tay trọn chuỗi ngày 04–05/11 lưu riêng. [UC-GOLD Tuần 15](UC_GOLD_TUAN_15.md)

## Việc nhóm cần xác nhận

- Lượt đo Tuần 13 có p95 3.595,91 ms, cao hơn mục tiêu 3.000 ms. Ẩn danh áp dụng ở mức ứng dụng. Các giới hạn kiểm thử, quét nguồn, khả năng tiếp cận và vận hành được ghi trong hồ sơ. [Giới hạn Tuần 13](LOI_CON_TON_TUAN_13.md)
- Nâng cấp giao diện **chế độ A**, đã triển khai bảy giai đoạn. Biểu tượng B và luồng sinh viên được đưa vào UI-3. UI-4 hoàn thiện màn quản lý, kết quả và Thanh tra. UI-5 hoàn thiện quản trị, chế độ tối, in và hồ sơ đánh giá. Công việc ngày 23/11/2026 thực hiện theo yêu cầu tiếp tục đến hết nâng cấp. Nhóm sẽ kiểm trên iPhone thật sau và chưa thu thập SUS. [UI-3](UI_BAO_CAO_UI_3.md) · [UI-4](UI_BAO_CAO_UI_4.md) · [UI-5](UI_BAO_CAO_UI_5.md)

## Kiểm định cuối ngày 24/11/2026

ASTRA-0 dừng ở G0. Bản dựng sạch tại tag `truoc-chot` kết thúc với lỗi cảnh báo phiên bản Next.js. [Kết quả và quyết định cần duyệt](astra/BASELINE.md).

Sau khi duyệt F-01, bản sửa `e850c97` dùng Next.js 16.4.6 đã qua build, check và 6/6 ca E2E. G0 đang chờ lệnh tiếp theo. F-02 còn mở. [So sánh trước và sau](astra/BASELINE.md#kết-quả-sau-khi-duyệt-f-01-ngày-24112026).

Hồ sơ G0 đã đủ bốn tài liệu tham chiếu. [Tệp tiêu chí chốt bản cuối](goc/prompt_toi_thuong_chot_ban_cuoi.md).

Kiểm định cuối trên nhánh `chot/ban-cuoi`. F-03 đã sửa tại `64fcb4b`. Các quyết định sửa tiếp theo xem [trạng thái ASTRA](ASTRA_TRANG_THAI.md).

26/11/2026 · **Chờ duyệt G1.** Đã có [báo cáo kiểm định](KIEM_DINH_ASTRA.md). F-03 đã vá và kiểm lại. F-04 về phạm vi đọc phản hồi là việc cần xử lý trước. ASTRA-2 chờ quyết định của nhóm.

27/11/2026 · Đã sửa F-04. Danh sách, tổng và chi tiết phản hồi của Trưởng khoa cùng xét trạng thái khoa và bộ môn. [Kiểm định](KIEM_DINH_ASTRA.md)

27/11/2026 · Nhánh chính đã nhận F-03 và bản sửa phụ thuộc npm của F-02. Cài sạch giữ Prisma 7.10.1. Phần CLI nhúng theo dõi tại [hạn chế](HAN_CHE.md).

27/11/2026 · Nhóm chốt chính sách đăng nhập ở [G1, câu 4](KIEM_DINH_ASTRA.md#quyết-định-g1). Chính sách trên máy hiện chỉ bắt buộc xác thực hai bước với Quản trị viên.
