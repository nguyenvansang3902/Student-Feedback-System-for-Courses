# Thiết kế giao diện hệ thống khảo sát và phản hồi

## Nguyên tắc thiết kế

Hệ thống phục vụ mười vai trò trong cùng một ứng dụng. Trang đăng nhập dùng nhãn chung “Tài khoản hoặc email”. Sau đăng nhập, trang tổng quan đưa việc cần làm và liên kết đúng phạm vi lên đầu. Các màn sinh viên ưu tiên chiều rộng 360 px. Thẻ khảo sát đặt môn, giảng viên theo phân công hiện tại, thời hạn và trạng thái cùng nhau. Phiếu dài có thanh tiến độ và liên kết đến câu còn thiếu; thứ tự câu và thao tác gửi một lần theo quy trình nghiệp vụ hiện có.

Đối với người quản lý, thẻ số liệu và biểu đồ hỗ trợ đọc nhanh. Bảng thay thế cho phép xem giá trị cụ thể bằng bàn phím. Khi kết quả dưới ngưỡng công bố, giao diện chỉ trình bày lý do khóa. Đối với Phòng Thanh tra, dải cố định và bảng màu dịu giúp nhận biết tài liệu mật. Nội dung hồ sơ nằm trong màn chi tiết có kiểm tra quyền. [Báo cáo UI-3](UI_BAO_CAO_UI_3.md) · [Báo cáo UI-4](UI_BAO_CAO_UI_4.md)

## Hệ thống thiết kế

Bảng màu sáng lấy teal làm màu chính và hổ phách cho mục cần chú ý. Chế độ tối dùng nền xanh đêm, thẻ màu chàm và điểm nhấn hổ phách. Bảng giữ nền đặc để chữ và số dễ đọc khi các vì sao chuyển động phía sau. Mỗi trạng thái có nhãn chữ hoặc biểu tượng kèm chữ. Biểu tượng nhận diện mẫu B dùng bong bóng với ba cột. Minh họa hình học và bộ icon Lucide được phân phối cùng ứng dụng. Be Vietnam Pro được tự lưu trữ, với các độ đậm 400, 500, 600 và 700. [Nguồn và giấy phép](THIRD_PARTY.md)

Các thành phần `AppShell`, `PageHeader`, `Card`, `StatusBadge`, `RoleBadge`, `Avatar`, `Alert`, `EmptyState` và `Skeleton` dùng chung quy tắc khoảng cách, đường viền, màu và focus. Màu được khai báo tại `src/app/globals.css`. Mười trang tổng quan, không gian lớp học phần và các trang thí điểm dùng OrbitHeader. AppShell chọn cảnh theo vai trò đang hiển thị. Các ảnh WebP được phân phối cùng ứng dụng. Các lớp báo cáo có bố cục in riêng với tiêu đề, phạm vi áp dụng và thời điểm in theo giờ Việt Nam.

| Màu hoặc thành phần đo | Chế độ | Tỷ lệ | Mục tiêu |
| --- | --- | ---: | ---: |
| Viền thấp nhất của ô nhập, ô chọn và nút lựa chọn đã đo ở 360 px | Sáng | 3,76:1 | 3:1 |
| Chữ phụ thấp nhất trong mẫu phiếu và theo dõi phản hồi | Sáng | 7,17:1 | 4,5:1 |
| Chữ chính trên nền trang | Tối | 17,69:1 | 4,5:1 |
| Chữ phụ trên nền phụ | Tối | 7,82:1 | 4,5:1 |
| Chữ trên nút chính khi rê chuột | Tối | 6,04:1 | 4,5:1 |
| Viền ô nhập trên nền thẻ | Tối | 5,39:1 | 3:1 |
| Vòng focus trên nền thẻ | Tối | 9,87:1 | 3:1 |

Tỷ lệ sáng lấy từ màu tính toán trong các mẫu UI-3. Tỷ lệ tối tính theo màu của ASTRA-3U. Trong bảng báo cáo, chữ trên hàng xen kẽ đạt 12,11:1 và chữ tiêu đề cột đạt 10,90:1. Kiểm thử token đo thêm 66 cặp màu trên hai bảng màu. [Đo sáng ở 360 px](ui/sau/UI-3/control-contrast.json) · [Báo cáo UI-5](UI_BAO_CAO_UI_5.md)

## Khả năng tiếp cận và hiệu năng

Thiết kế lấy WCAG 2.2 AA làm mục tiêu. Điều khiển có tên hiển thị, thứ tự bàn phím và vòng focus. Thanh dính được kiểm để không che câu đang focus. Phiếu Likert và công tắc chế độ màu dùng vùng chạm 44 px. Hệ thống dùng màu, chữ và hình dạng cùng nhau để thể hiện trạng thái. Chuyển tiếp dùng thời lượng ngắn và tắt với cài đặt giảm chuyển động. [WCAG 2.2 của W3C](https://www.w3.org/TR/WCAG22/)

Lượt kiểm dùng Chromium và Edge ở các kích thước đại diện. Axe đo các vi phạm có thể xác định tự động. Lighthouse đo bản production mobile ở trang công khai. JavaScript được đo từ các tệp cần tải đầu tiên của từng route và đối chiếu với `v1.0`. Mẫu, số đo và các trạng thái còn thiếu fixture được ghi kèm từng lượt. [Kiểm toán UI-0](UI_KIEM_TOAN.md) · [Kiểm thử và hiệu năng UI-5](UI_BAO_CAO_UI_5.md)

## So sánh trước và sau

| Màn hình | Trước nâng cấp | Sau nâng cấp | Điểm dễ nhận ra |
| --- | --- | --- | --- |
| Trang chủ | [UI-0](ui/truoc/cong_khai--trang-chu--1440.jpg) | [UI-2](ui/sau/UI-2/home-1440.jpg) | Hai hành động chính nằm cạnh minh họa. |
| Phiếu khảo sát | [UI-0](ui/truoc/sinh_vien--khao-sat-taskId--dang-nhan-bai--390.jpg) | [UI-3](ui/sau/UI-3/survey-360.jpg) | Thấy tiến độ, lựa chọn đang chọn và nút gửi khi cuộn. |
| Kết quả | [UI-0](ui/truoc/giang_vien--ket-qua-campaignId-lop-sectionId--390.jpg) | [UI-4](ui/sau/UI-4/ket-qua-likert-360.jpg) | Mức điểm có phân bố phần trăm và bảng thay thế. |
| Xác nhận dữ liệu | [UI-0](ui/truoc/phong_dao_tao--dot-khao-sat-id--390.jpg) | [UI-4](ui/sau/UI-4/readiness-checklist-360.jpg) | RS-01 đến RS-06 có nhãn kết quả ngay trong danh sách. |
| Quản trị người dùng | [UI-0](ui/truoc/admin--quan-tri-nguoi-dung--390.jpg) | [UI-5 · sáng](ui/sau/UI-5/nguoi-dung-360-light.jpg) · [UI-5 · tối](ui/sau/UI-5/nguoi-dung-1440-dark.jpg) | Phân biệt được vai trò, tình trạng và lựa chọn lọc. |

Mỗi báo cáo giai đoạn ghi điểm tự rà về thứ bậc, khoảng cách, tương phản, tính nhất quán, trạng thái, phản hồi tương tác, responsive, hình ảnh, câu chữ và tốc độ cảm nhận. Điểm nghiệm thu cuối do người dùng xác nhận. [UI-2](UI_BAO_CAO_UI_2.md) · [UI-3](UI_BAO_CAO_UI_3.md) · [UI-4](UI_BAO_CAO_UI_4.md) · [UI-5](UI_BAO_CAO_UI_5.md)

## Đánh giá với người dùng

Nhóm có tám nhiệm vụ quan sát, năm nhiệm vụ Sinh viên và ba nhiệm vụ Phòng Đào tạo. Mỗi người thực hiện bằng dữ liệu demo rồi điền mười phát biểu của thang SUS. Công cụ tính điểm nhận CSV có mã người tham gia. Điểm SUS, thời gian, lỗi và ghi chú thực tế **chưa thu thập**. Số liệu chạy thử của công cụ chỉ dùng để kiểm công thức. [Kịch bản nhiệm vụ](danh_gia/KICH_BAN_NHIEM_VU.md) · [Phiếu SUS](danh_gia/PHIEU_SUS.md) · [Brooke, 1996](https://doi.org/10.1201/9781498710411-35)

## Giới hạn

Lượt đo tự động phản ánh các trạng thái và thiết bị giả lập được lấy mẫu. Kiểm trên iPhone thật cùng đánh giá SUS nằm trong phần nghiệm thu của nhóm. Các báo cáo hiện có chỉ dùng số liệu đọc được theo phạm vi vai trò. Chuỗi xu hướng qua các đợt cần dữ liệu có cùng phạm vi và tiêu chí để diễn giải.
