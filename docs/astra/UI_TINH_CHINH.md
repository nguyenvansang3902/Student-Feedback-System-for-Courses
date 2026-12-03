# ASTRA-3U · Thí điểm giao diện

Ngày 03/12/2026. Mốc trước sửa `0847b93`. Ba trang được chọn theo mục 7A. Ảnh dùng dữ liệu giả. Cùng tài khoản, dữ liệu, chế độ sáng và ba độ rộng 360, 768, 1280 px ở hai lần đo.

## Chấm hiện trạng trước sửa

Điểm tự đánh giá từ 1 đến 5. Các cột lần lượt là phân cấp (PC), khoảng cách (KC), dễ đọc (Đ), thành phần (TP), mật độ (MĐ), trạng thái (TT), biểu tượng (BT) và câu chữ (CC). Điểm 3 đánh dấu vấn đề quan sát được. Điểm trạng thái kết hợp quan sát trang và đối chiếu cách hiển thị tải, lỗi, rỗng trong mã.

| Màn hình | PC | KC | Đ | TP | MĐ | TT | BT | CC | Nhận xét |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|
| Sinh viên · Khảo sát của tôi | 3 | 4 | 4 | 4 | 3 | 4 | 4 | 4 | Ở 360 px, bộ lọc chiếm hai hàng điều khiển. Mã lớp đứng trước tên môn, tên môn phải xuống dòng cạnh biểu tượng lặp trên mỗi thẻ. |
| ĐBCL · Đợt khảo sát | 3 | 4 | 4 | 4 | 3 | 4 | 4 | 3 | Bộ lọc chiếm ba hàng điều khiển ở 360 px. Mã kỳ đứng trước tên đợt. Nhãn múi giờ lặp hai lần trên mỗi thẻ. |
| Lãnh đạo · Tổng quan tài khoản | 3 | 4 | 4 | 4 | 4 | 4 | 4 | 3 | Bốn thẻ cùng trọng số. Nhãn “Theo dõi đợt khảo sát” chưa thể hiện nhiệm vụ phê duyệt. |
| Giảng viên · Tổng quan | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | Hàng đợi và số việc giải trình xuất hiện ngay trong thẻ. |
| Trưởng bộ môn, Trưởng khoa · Tổng quan | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | Nhãn phạm vi nằm dưới tiêu đề, các thẻ dẫn đến kết quả và giải trình. |
| Đào tạo, Khảo thí · Tổng quan | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | Nhãn tác vụ phân biệt xác nhận dữ liệu và xem kết quả gộp. |
| Thanh tra · Tổng quan | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | Có số hồ sơ được giao và số quá hạn. |
| Quản trị viên · Quản lý người dùng | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | Nút tạo tài khoản tách khỏi bộ lọc và có trạng thái tải danh sách. |

[Ảnh hiện trạng của 10 vai trò](anh/3u/truoc/). Ba trang thí điểm và sáu màn tổng quan đối chiếu dùng bản production qua HTTPS. Màn quản trị dùng tài khoản quản trị tổng hợp trong bộ E2E riêng.

## Ba thay đổi đề xuất

- **U-01 · Sinh viên.** Đặt tên môn ở đầu thẻ và thu bộ lọc thành một hàng khi đủ chỗ. Dành chiều ngang trên điện thoại cho tên môn.
- **U-02 · Quản lý.** Gom bộ lọc trạng thái và nút lọc trên điện thoại. Ưu tiên tên đợt và đưa ghi chú múi giờ lên đầu trang.
- **U-03 · Lãnh đạo.** Đưa lối vào danh sách đợt cần xem xét lên đầu trang, dùng nhãn chỉ rõ việc phê duyệt. Dùng liên kết đã được cấp quyền và kiểu nút hiện có.


## Đối chiếu sau sửa

[Xem hai ảnh cạnh nhau và chọn chiều rộng](so-sanh-giao-dien.html) · [Số đo của 18 lượt trang](anh/3u/ket-qua.json).

| Trang | Thay đổi quan sát được | Tự chấm lại tiêu chí dưới 4 |
|---|---|---|
| Khảo sát của tôi | Trong ảnh 360 × 800 px, tên môn nằm ngay đầu thẻ. Nút “Xem xác nhận” của nhiệm vụ đầu tiên đã lọt vào màn hình đầu. | PC 4, MĐ 4 |
| Đợt khảo sát | Hai trường và nút lọc chiếm hai hàng ở 360 px. Tên đợt đứng trước mã kỳ. Múi giờ xuất hiện một lần ở đầu trang. | PC 4, MĐ 4, CC 4 |
| Tổng quan tài khoản | Lãnh đạo thấy nút “Xem đợt khảo sát để phê duyệt” ngay dưới tiêu đề. Ba thẻ còn lại dẫn tới báo cáo, kết quả và phản hồi. | PC 4, CC 4 |

Các điểm còn lại giữ mức khảo sát ban đầu. Đây là đánh giá trên Chromium với dữ liệu giả. G-UI chờ ý kiến người dùng về cách trình bày.

### Kiểm tra kỹ thuật

| Trang | JS trước (byte) | JS sau (byte) | Chênh lệch | Vi phạm axe trước → sau |
|---|---:|---:|---:|---|
| Sinh viên | 622.960 | 622.959 | −1 | 0 → 0 |
| Quản lý | 616.700 | 616.728 | +28 | 0 → 0 |
| Tổng quan | 598.573 | 598.573 | 0 | 0 → 0 |

Đo các tệp JavaScript tĩnh có trong thẻ script của trang tải trực tiếp sau đăng nhập. Cộng kích thước tệp production trên đĩa, mỗi URL tính một lần. Cả ba chiều rộng cho cùng số byte trên từng trang. Axe quét các quy tắc A/AA thuộc WCAG 2, 2.1 và 2.2 trong các trạng thái đã chụp. Độ tràn ngang toàn trang bằng 0 px ở cả 18 lượt.

Bàn phím ở 360 px đã đi qua ba thao tác trên bản production HTTPS: lọc nhiệm vụ đã nộp và thấy “Xem xác nhận”, lọc tên đợt không khớp rồi xóa bộ lọc để lấy lại danh sách, mở danh sách đợt từ nút phê duyệt của lãnh đạo.

Hai bản production đều build thành công. `npm run check` đạt 2.284 ca, 1 ca bỏ qua trên Windows. `npm run test:e2e` đạt 9/9 ca trong 6,4 phút. Đã mở trang so sánh và kiểm tra đủ 9 cặp ảnh.

### Đối chiếu thành phần và quyền

| Phần giao diện | Thành phần hay quy tắc sử dụng |
|---|---|
| Bộ lọc | Ô nhập và nút phụ có sẵn. Nhãn đọc bằng trình đọc màn hình là “Lọc danh sách”. |
| Tiêu đề và hành động chính | PageHeader, buttonClass và liên kết trong danh sách việc được cấp cho lãnh đạo. Nút mở danh sách đợt, thao tác phê duyệt vẫn thực hiện ở chi tiết đợt. |
| Trạng thái và nội dung khảo sát | SurveyStatus, CampaignStatus, trạng thái tải và rỗng hiện có. Thứ tự thông tin thay đổi trên danh sách nhiệm vụ của sinh viên. Phiếu trả lời ẩn danh giữ nguyên. |

### Phiếu duyệt G-UI

1. Ở 360 px, đối chiếu vị trí tên môn và hạn nộp trên thẻ đầu tiên.
2. Trên danh sách đợt, đối chiếu số hàng của bộ lọc và vị trí tên đợt.
3. Trên tổng quan lãnh đạo, xem nút phê duyệt có đủ nổi bật và đúng ý nghĩa mở danh sách hay không.
4. Quyết định của nhóm: chờ duyệt hướng thí điểm hoặc nêu trang muốn điều chỉnh.
