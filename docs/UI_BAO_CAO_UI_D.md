# Báo cáo UI-D · Dữ liệu và kịch bản trình diễn

Người dùng nghiệm thu UI-1 và yêu cầu bắt đầu UI-D ngày 17/11/2026. UI-D bổ sung dữ liệu giả qua seed trên nhánh `ui/nang-cap-giao-dien`. [Cách mở môi trường demo và thứ tự trình bày](DEMO_KICH_BAN.md)

## Dữ liệu đã kiểm

| Mã | Kết quả trên MySQL thử |
| --- | --- |
| S1 | Đợt mở có 48/80 lượt hoàn thành (60%). Bốn lớp đạt 90%, 65%, 60% và 25%. |
| S2 | Đợt đã công bố có ba lớp đủ ngưỡng với điểm 4,67, 3,69 và 3,17. Lớp điểm 3,17 có yêu cầu giải trình. |
| S3 | Lớp DEMO-UI-D-LHP04 có 4/20 phiếu. Giao diện giảng viên hiện “Chưa đủ mẫu để công bố” và ẩn số liệu của lớp. |
| S4 | Đợt chờ xác nhận có một lớp với bốn sinh viên, một cảnh báo RS-05 và không có lỗi chặn. |
| S5 | Có đủ tám loại, sáu trạng thái và ba ví dụ về thời hạn xử lý. Phản hồi đã chuyển cấp có lịch sử và người tiếp nhận. |
| S6 | Có dữ liệu cho bảy trạng thái hồ sơ. Quy tắc BR-61 loại tài khoản Thanh tra đồng thời dạy lớp liên quan khỏi phạm vi hồ sơ đó. |
| S7 | Dùng lại đợt DEMO Tuần 12 có cảnh báo đồng nhất phiếu ở trạng thái chờ xem xét. |
| S8 | Khớp mười vai trò đang hoạt động, gồm ADMIN được tạo riêng bằng CLI và đã hoàn tất TOTP khi kiểm giao diện. Bản medium có 1.500 sinh viên, 60 giảng viên và 40 môn thuộc danh mục seed gốc. Bản small được cấu hình 60 sinh viên, 8 giảng viên và 12 môn. |

Seed dùng tên hiển thị, khoa, bộ môn và học phần giả để dễ phân biệt tài khoản và lớp trên giao diện. Các tiêu đề khảo sát, nội dung phản hồi và nhận xét mẫu có ngữ cảnh học phần. Bản ghi theo kịch bản có mã hoặc tiêu đề DEMO. Seed giữ các mã, địa chỉ `.invalid`, mật khẩu và trạng thái tài khoản hiện có. CLI vẫn là cách cấp ADMIN demo.

## Kiểm thử

- `npm run check` qua 97 tệp, **2.209 ca đạt** và 1 ca bỏ qua vì quyền tạo symlink trên Windows.
- Playwright đạt **6/6** trên Chromium, máy chủ development và cơ sở dữ liệu hồi quy riêng. Bộ xác minh seed hiện có đạt **19/19 nhóm** sau khi giới hạn phép đếm mẫu cũ theo đúng phạm vi, loại riêng ID mẫu UI-D.
- Hai lần `npm run seed` cho cùng kết quả và mã SHA-256 trên ảnh chụp 34 bảng dữ liệu seed. Kiểm tra Prisma và khóa ngoại MySQL xác nhận `SurveyTask` và `SurveyResponse` không tham chiếu nhau.
- Chín mẫu Chromium có HTTP 200, không tràn ngang ở kích thước đã chụp và không có vi phạm trong lượt chạy axe. Ảnh sử dụng môi trường development nên có thể hiện chỉ báo của Next.js. Các phiên ADMIN thử đã được thu hồi.
- Viền ô tài khoản đạt **3,76:1** trên nền trắng. Ba lượt đo trang chủ ở 390 px trên máy chủ development loopback đã làm nóng có LCP trung vị 84 ms và CLS 0,0002. Lượt đo này không mô phỏng mạng chậm. [Lighthouse production gần nhất ở UI-1](UI_BAO_CAO_UI_1.md#hiệu-năng-production)

[Kết quả các lệnh](ui/sau/UI-D/checks.json) · [TC-UI-18 và mã SHA-256](ui/sau/UI-D/seed-verification.json) · [Axe và kích thước](ui/sau/UI-D/browser.json) · [Tương phản và thời gian hiển thị](ui/sau/UI-D/browser-metrics.json)

## Ảnh và tự rà

Ảnh trước giai đoạn ở [hồ sơ UI-1](UI_BAO_CAO_UI_1.md#kiểm-thử-và-ảnh). Các lớp và đợt UI-D là dữ liệu mới. Ba ảnh dưới đây ghi nhận cách dữ liệu xuất hiện ở những màn hình có sẵn.

| Mẫu sau UI-D | Quan sát trong 5 giây | Phần đã rà |
| --- | --- | --- |
| [Tiến độ đợt đang mở](ui/sau/UI-D/s1-tien-do-1440.jpg) | Thấy 60% và so sánh được lớp 90% với 25%. | Thứ bậc và câu chữ 5/5. Khoảng cách, nhất quán, tương phản và tốc độ cảm nhận 4/5. |
| [Lớp chưa đủ mẫu](ui/sau/UI-D/s3-thieu-mau-1440.jpg) | Đọc được thông báo chưa đủ mẫu ngay dưới bốn chỉ số đã ẩn. | Trạng thái và câu chữ 5/5. Thứ bậc, khoảng cách, tương phản và nhất quán 4/5. |
| [Cảnh báo sẵn sàng](ui/sau/UI-D/s4-xac-nhan-1440.jpg) | Thấy một cảnh báo RS-05 và bước xác nhận dữ liệu. | Thứ bậc và trạng thái 5/5. Phản hồi thao tác, câu chữ và nhất quán 4/5. |
| [Sinh viên 360 px](ui/sau/UI-D/s1-sinh-vien-360.jpg) và [Quản trị 360 px](ui/sau/UI-D/s8-quan-tri-360.jpg) | Sinh viên thấy nhiệm vụ đang mở. Quản trị thấy lối vào người dùng và nhật ký. | Responsive, thị giác và câu chữ 4/5 trên Chromium. |

Phần điểm là tự rà trên các ảnh được chụp, không phải kết quả người dùng đánh giá. Chưa thử UI-D trên điện thoại thật. Để nghiệm thu, xem mục S1 và S3 trước. Nếu cần trình bày các trạng thái theo hạn, tạo một môi trường demo mới trước buổi trình bày vì scheduler tiếp tục xử lý theo thời gian thực. UI-2 bắt đầu sau khi nghiệm thu UI-D.
