# Báo cáo UI-5 · Quản trị và hoàn thiện

Người dùng yêu cầu tiếp tục đến hết phần nâng cấp ngày 23/11/2026. UI-4 rồi UI-5 được triển khai tuần tự trên nhánh `ui/nang-cap-giao-dien`. Bản bàn giao `f2c57e0` được kiểm tra ngày 24/11/2026. Kiểm trên iPhone thật vẫn để sau theo lựa chọn của người dùng.

## Thay đổi

| Màn hình | Nội dung | Vị trí |
| --- | --- | --- |
| Người dùng | Avatar chữ cái đầu, nhãn trạng thái và vai trò. Tìm kiếm có biểu tượng. Bộ lọc đang áp dụng có nhãn riêng và bỏ được từng điều kiện. | `src/components/admin/users.tsx` |
| Xác nhận thao tác | Hộp thoại “Khóa tài khoản” và “Đặt lại xác thực hai bước” trình bày ảnh hưởng trước khi xác nhận. Hủy hoặc Esc trả focus và xóa nội dung xác minh chưa gửi. | `src/components/admin/users.tsx` |
| Nhật ký và cấu hình | Nhật ký có bộ lọc và dòng thời gian. Cấu hình xác thực, khảo sát và kết quả chia thẻ theo nhóm thiết lập. | `src/components/admin/`, `src/components/survey-results/result-settings.tsx` |
| Chế độ tối | Công tắc ở trang chủ, trang tài khoản công khai và thanh điều hướng sau đăng nhập. Dùng bàn phím và giữ lựa chọn trên trình duyệt. Có bảng màu, vòng focus và quy tắc giảm chuyển động. | `src/app/globals.css`, `src/components/design/theme-toggle.tsx` |
| In báo cáo | “In báo cáo” trên trang báo cáo và kết quả. Bản in có tiêu đề, phạm vi lọc hoặc đợt và thời điểm in theo giờ Việt Nam. Bảng gọn lặp tiêu đề khi sang trang. Bảng nhiều cột in theo từng mục với nhãn nằm ngay trên giá trị. | `src/app/report-print.css`, `src/components/design/print-report.tsx` |
| Tài liệu | Chụp lại một ảnh cho mỗi vai trò trong hướng dẫn sử dụng. Thay ba ảnh ở slide minh họa luồng sinh viên, Thanh tra và Lãnh đạo trong bản PowerPoint mới. Bổ sung chương thiết kế, kịch bản nhiệm vụ và phiếu SUS. | [Hướng dẫn](HUONG_DAN_SU_DUNG.md) · [Thiết kế](UI_THIET_KE.md) · [Đánh giá](danh_gia/KICH_BAN_NHIEM_VU.md) |

Câu chữ bổ sung tập trung vào nhãn hành động, điều kiện đang lọc và hậu quả của thao tác. [Thuật ngữ giao diện](UI_MICROCOPY.md)

## So sánh trước và sau

| Màn hình | Trước | Sau |
| --- | --- | --- |
| Người dùng | [Danh sách 390 px](ui/truoc/admin--quan-tri-nguoi-dung--390.jpg) | [Sáng 360 px](ui/sau/UI-5/nguoi-dung-360-light.jpg) · [Tối 1440 px](ui/sau/UI-5/nguoi-dung-1440-dark.jpg) |
| Xác nhận khóa | [Trang chi tiết tài khoản](ui/truoc/admin--quan-tri-nguoi-dung-id--390.jpg) | [Hộp thoại 360 px](ui/sau/UI-5/khoa-tai-khoan-360-light.jpg) |
| Nhật ký | [Nhật ký 390 px](ui/truoc/admin--quan-tri-nhat-ky--390.jpg) | [Dòng thời gian 1440 px](ui/sau/UI-5/nhat-ky-1440-dark.jpg) |
| Cấu hình | [Cấu hình ngưỡng 390 px](ui/truoc/admin--quan-tri-cau-hinh-khao-sat--390.jpg) | [Cấu hình ngưỡng 360 px](ui/sau/UI-5/nguong-khao-sat-360-dark.jpg) |
| Trang chủ | [Trang chủ 1440 px](ui/truoc/cong_khai--trang-chu--1440.jpg) | [Chế độ tối 1440 px](ui/sau/UI-5/home-dark-1440.jpg) |

Ảnh trước giữ trong Git tại `ui-0-xong`. Thư mục `docs/ui` giữ ảnh P0 và ảnh được dẫn trong báo cáo. Ảnh hướng dẫn dùng dữ liệu demo với mục lục và mã băm từng tệp. [Danh mục hướng dẫn](assets/tuan-14/huong-dan-ui/screenshots.json)

## Kiểm thử

Kết quả `npm run check` trên bản bàn giao:

```text
Test Files  97 passed (97)
     Tests  2243 passed | 1 skipped (2244)
  Duration  7.48s
9 passed (1.2m)
```

Ca bỏ qua cần quyền tạo symlink trên Windows.

Lượt rà theo vai trò trên bản production `ee95bb6` có **137 tổ hợp màn hình–vai trò**, **411 lượt ảnh và axe** ở 360, 768 và 1440 px. Có 0 lỗi axe nghiêm trọng hoặc tới hạn, 0 tràn ngang và mỗi màn đo được có một H1. Phần quản trị và các trạng thái cần dữ liệu riêng có các lượt bổ sung. Tổng hợp đủ **58/58 mẫu route**, gồm 55 màn có ảnh, hai chuyển hướng và 404 chủ đích của style guide trên production. Một ảnh đại diện được giữ cho mỗi mẫu có giao diện. [Danh mục route, bản nguồn và ảnh](ui/sau/UI-5/tuyen.json)

Tám lượt quản trị trên tài khoản demo qua axe. Đã kiểm gỡ từng chip, trở về focus sau khi hủy và xóa trường xác minh khi đóng hộp thoại. Mười hai lượt chế độ sáng và tối dùng 320, 360 và 1440 px. Nút chuyển chế độ có vùng chạm 44×44, dùng được Enter và Space, và ghi nhớ lựa chọn sau khi tải lại. [Quản trị](ui/sau/UI-5/admin-qa.json) · [Chế độ màu](ui/sau/UI-5/theme-qa.json)

Bộ Playwright dùng MySQL hồi quy riêng trên HTTPS loopback. Các ca bổ sung kiểm đường dẫn kiến nghị, phản hồi đã chuyển Thanh tra, tạo tài khoản, thiết lập và đăng nhập với xác thực hai bước, và màn nhập mã hiện tại cho tài khoản giả dùng chu kỳ 30 giây khi mở trang chuyển sang 60 giây. Ảnh xác thực chụp trước khi tạo QR hoặc khi ô mã còn trống. Lượt PDF A4 kiểm ngày in theo giờ Việt Nam, bố cục bảng và biểu đồ, ẩn thanh điều hướng và giữ thông báo khóa trên kết quả dưới ngưỡng.

Đã kết xuất và rà ba bản in A4, gồm báo cáo ba trang, kết quả đợt bốn trang và kết quả lớp dưới ngưỡng một trang. Bảng rộng in theo từng mục và nhóm kết quả lớp ngắn được giữ trên cùng trang khi có thể. Màu chữ và nền đổi đồng thời khi chuyển chế độ để giữ tương phản trong lúc chuyển. [Ảnh rà trang in A4](ui/sau/UI-5/in-a4-trang-2.jpg)

Kiểm thử tự động dùng Chromium trên Windows. Firefox và WebKit bị chặn bởi chính sách chạy trình duyệt kiểm thử đã ghi ở UI-2. Các lượt này dùng ít nhất một trạng thái và quyền đại diện cho mỗi mẫu, với iPhone thật và SUS chờ nhóm.

## Hiệu năng

| Lighthouse mobile tại trang chủ | Ba lượt | Mục tiêu |
| --- | --- | ---: |
| Hiệu năng | 100 / 100 / 100 | ≥ 90 |
| Trợ năng | 100 / 100 / 100 | ≥ 95 |
| LCP | 760,74 / 762,31 / 758,37 ms | < 2.500 ms |
| CLS | 0 / 0 / 0 | < 0,1 |

Cả 56 route có mốc so sánh ở `v1.0` đạt giới hạn tăng JavaScript 10%. Mức tăng cao nhất là **7,874% thô** và **9,075% gzip**, cùng ở trang chi tiết kết quả. Style guide trả HTTP 404 trên bản bàn giao. [Lighthouse](ui/sau/UI-5/lighthouse-f2c57e0-summary.json) · [So sánh JavaScript](ui/sau/UI-5/bundle-compare-f2c57e0.json)

## Tự rà giao diện

R1–R10 theo thứ tự là thứ bậc, khoảng cách, tương phản, nhất quán, trạng thái, tương tác, responsive, hình ảnh, câu chữ và tốc độ cảm nhận. Điểm dựa trên ảnh và phép thử năm giây, chờ người dùng xác nhận.

| Màn hình | R1 | R2 | R3 | R4 | R5 | R6 | R7 | R8 | R9 | R10 | Quan sát sau 5 giây |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Người dùng | 5 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | Thấy tên, vai trò, trạng thái và bộ lọc. |
| Hộp thoại | 5 | 4 | 4 | 4 | 4 | 5 | 4 | 4 | 4 | 4 | Đọc được tác động và nút hủy trước thao tác. |
| Nhật ký | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | Tìm được lúc thực hiện và loại sự kiện. |
| Cấu hình | 5 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | Đọc được từng nhóm thiết lập và giá trị hiện tại. |
| Trang chủ tối | 5 | 4 | 4 | 4 | 4 | 5 | 4 | 4 | 4 | 4 | Thấy lối đăng nhập và nút chuyển chế độ. |

## Đánh giá của nhóm

Hồ sơ nhiệm vụ, phiếu SUS và công cụ tính đã chuẩn bị. Chưa thu thập SUS hoặc số liệu thực hành của người dùng. Tệp CSV mẫu chỉ có đầu cột. Các điểm 0, 50, 100 dùng để kiểm logic trên dữ liệu thử cho trung bình 50 và độ lệch chuẩn mẫu 50. [Phiếu SUS](danh_gia/PHIEU_SUS.md)
